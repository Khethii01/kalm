/**
 * Enquiry submission service.
 *
 * Submits enquiries to the backend API (api/enquiries.ts on Vercel). If the
 * API is unreachable, the submission is queued in localStorage and the caller
 * is told the enquiry was saved locally — we never pretend an email was sent
 * when no integration confirmed it. Validation and rate-limit errors from the
 * API are returned to the caller so they can be shown to the user.
 */

const API_BASE =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "/api";

export type EnquiryType = "quote" | "general" | "supplier" | "commodity" | "partnership";

export type SubmitResult = {
  ok: boolean;
  /** "api" = persisted server-side; "local" = queued in the browser. */
  channel: "api" | "local";
  reference?: string;
  message: string;
  /** Field names the server rejected, if any. */
  fields?: string[];
};

const QUEUE_KEY = "kalm.enquiry.queue";
const DEDUPE_KEY = "kalm.enquiry.hashes";

/** Stable hash of a payload for basic duplicate detection. */
async function hashPayload(obj: unknown): Promise<string> {
  const json = JSON.stringify(obj);
  if (globalThis.crypto?.subtle) {
    const data = new TextEncoder().encode(json);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Fallback non-crypto hash.
  let h = 0;
  for (let i = 0; i < json.length; i++) {
    h = (Math.imul(31, h) + json.charCodeAt(i)) | 0;
  }
  return String(h);
}

function readList(key: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function makeReference(): string {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `KALM-${stamp}-${rand}`;
}

export async function submitEnquiry(
  type: EnquiryType,
  payload: Record<string, unknown>
): Promise<SubmitResult> {
  const body = { type, submittedAt: new Date().toISOString(), ...payload };

  // --- Duplicate prevention (best effort, client-side). Meta fields such as
  // the spam-check timer are excluded so a resubmission is still recognised.
  const content = Object.fromEntries(
    Object.entries(payload).filter(([k]) => !k.startsWith("_"))
  );
  const hash = await hashPayload({ type, ...content });
  const recent = readList(DEDUPE_KEY);
  if (recent.includes(hash)) {
    return {
      ok: true,
      channel: "local",
      message:
        "It looks like this enquiry was already submitted. We have it on record, so there is no need to send it again.",
    };
  }

  // --- Try the API ---
  let res: Response | null = null;
  try {
    res = await fetch(`${API_BASE}/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    res = null; // network failure: fall through to the local queue
  }

  if (res) {
    const data = (await res.json().catch(() => ({}))) as {
      reference?: string;
      error?: string;
      fields?: string[];
    };

    if (res.ok) {
      try {
        localStorage.setItem(DEDUPE_KEY, JSON.stringify([...recent, hash].slice(-50)));
      } catch {
        /* ignore storage errors */
      }
      return {
        ok: true,
        channel: "api",
        reference: data.reference,
        message: "Your enquiry has been received.",
      };
    }

    // The API answered but rejected the submission: tell the user why.
    if (res.status === 400 || res.status === 429) {
      return {
        ok: false,
        channel: "api",
        message: data.error || "Please check the form and try again.",
        fields: data.fields,
      };
    }
  }

  // --- Fallback: queue locally ---
  const reference = makeReference();
  try {
    const queue = readList(QUEUE_KEY);
    localStorage.setItem(QUEUE_KEY, JSON.stringify([...queue, { reference, ...body }]));
    localStorage.setItem(DEDUPE_KEY, JSON.stringify([...recent, hash].slice(-50)));
  } catch {
    /* ignore storage errors */
  }

  return {
    ok: true,
    channel: "local",
    reference,
    message: `Your enquiry has been saved in your browser because the enquiry service is not currently reachable. Please also email it to ${"info@kalmafrica.co.za"} so we receive it.`,
  };
}
