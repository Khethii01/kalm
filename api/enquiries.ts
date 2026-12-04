/**
 * Vercel serverless function — POST /api/enquiries
 *
 * Receives a form submission from the website and emails it to KALM Group via
 * Resend (https://resend.com). No standalone server is required on Vercel;
 * this file is detected and deployed automatically.
 *
 * Environment variables (set these in the Vercel dashboard, Project → Settings
 * → Environment Variables — never commit them):
 *   RESEND_API_KEY    (required)  Your Resend API key, e.g. re_xxx
 *   ENQUIRY_TO        (optional)  Recipient. Defaults to info@kalmafrica.co.za
 *   ENQUIRY_FROM      (optional)  Verified sender on your domain.
 *                                 Defaults to "KALM Group <enquiries@kalmafrica.co.za>"
 *
 * Spam protection (no third-party service):
 *   - a hidden "honeypot" field that people never see or fill in
 *   - a minimum time between the form loading and being submitted
 *   - a per-IP rate limit (best effort: each serverless instance keeps its own)
 * Suspected spam receives a normal-looking response but is not emailed, so bots
 * get no signal to adapt to.
 *
 * If RESEND_API_KEY is not set, the function still accepts the submission and
 * returns a reference, but logs that email was not sent — it never pretends an
 * email was delivered.
 */

export const config = { runtime: "nodejs" };

type EnquiryType = "quote" | "general" | "supplier" | "commodity" | "partnership";
const VALID_TYPES = new Set<EnquiryType>([
  "quote",
  "general",
  "supplier",
  "commodity",
  "partnership",
]);

const TO = process.env.ENQUIRY_TO || "info@kalmafrica.co.za";
const FROM = process.env.ENQUIRY_FROM || "KALM Group <enquiries@kalmafrica.co.za>";

const SUBJECTS: Record<EnquiryType, string> = {
  quote: "New fuel quote request",
  supplier: "New supplier onboarding enquiry",
  general: "New general enquiry",
  commodity: "New commodity enquiry",
  partnership: "New strategic partnership enquiry",
};

/** Fields that must be present (non-empty) for each enquiry type. */
const REQUIRED: Record<EnquiryType, string[]> = {
  quote: ["email"],
  supplier: ["email"],
  general: ["name", "email", "message"],
  commodity: ["companyName", "contactName", "email", "country", "pathway", "commodity"],
  partnership: ["companyName", "contactName", "email", "country", "message"],
};

/** Meta fields used for spam checks; never included in the email. */
const META_FIELDS = new Set(["type", "submittedAt", "_hp", "_elapsedMs"]);

/** Human-friendly labels for the known form fields. */
const LABELS: Record<string, string> = {
  pathway: "Enquiry type",
  companyName: "Company name",
  contactName: "Contact person",
  jobTitle: "Job title",
  email: "Email",
  phone: "Telephone",
  country: "Country",
  commodity: "Commodity",
  monthlyVolume: "Monthly volume",
  specifications: "Product specifications",
  deliveryLocation: "Delivery / loading location",
  partnershipType: "Partnership type",
  organisationType: "Organisation type",
  additionalInfo: "Additional commercial information",
  industry: "Industry",
  fuelType: "Product required",
  volume: "Estimated volume (litres)",
  frequencyType: "Once-off or recurring",
  supplyFrequency: "Supply frequency",
  deliveryTown: "Delivery town",
  province: "Province",
  deliveryAddress: "Delivery site / address",
  timeframe: "Delivery timeframe",
  comments: "Additional comments",
  onboarding: "Requires supplier onboarding",
  existingRfq: "Existing RFQ / tender",
  creditTerms: "Discuss credit terms",
  organisation: "Organisation",
  message: "Message",
  name: "Name",
  company: "Company",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500; // humans take longer than this to complete a form
const RATE_LIMIT = { max: 6, windowMs: 10 * 60 * 1000 };
const MAX_FIELDS = 40;

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > RATE_LIMIT.max;
}

function reference(): string {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `KALM-${stamp}-${rand}`;
}

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function clean(v: unknown): string {
  return String(v ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, 3000);
}

function subjectFor(type: EnquiryType, data: Record<string, string>): string {
  if (type === "commodity") {
    const parts = [data.pathway, data.commodity].filter(Boolean).join(" · ");
    return parts ? `${SUBJECTS.commodity}: ${parts}` : SUBJECTS.commodity;
  }
  if (type === "partnership" && data.partnershipType) {
    return `${SUBJECTS.partnership}: ${data.partnershipType}`;
  }
  return SUBJECTS[type];
}

function buildEmail(
  type: EnquiryType,
  ref: string,
  data: Record<string, string>
): { subject: string; html: string; text: string } {
  const rows = Object.entries(data)
    .filter(([k]) => !META_FIELDS.has(k))
    .filter(([, v]) => v !== "");

  const heading = subjectFor(type, data);
  const subject = `${heading} — ${ref}`;

  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;color:#56636e;font:600 13px sans-serif;white-space:nowrap;vertical-align:top;border-bottom:1px solid #eef1f3">${esc(
          LABELS[k] || k
        )}</td><td style="padding:8px 12px;font:14px sans-serif;color:#1f2a33;border-bottom:1px solid #eef1f3">${esc(
          v
        ).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("");

  const html = `<div style="max-width:640px;margin:auto;font-family:sans-serif">
    <div style="background:#0b1117;color:#fff;padding:20px 24px;border-radius:6px 6px 0 0">
      <div style="font:600 18px sans-serif">${esc(heading)}</div>
      <div style="font:13px sans-serif;color:#9aa8b4;margin-top:4px">Reference ${esc(ref)}</div>
    </div>
    <table style="width:100%;border-collapse:collapse;border:1px solid #e4e8ec;border-top:0">
      ${htmlRows}
    </table>
    <p style="font:12px sans-serif;color:#8998a7;margin-top:16px">
      Submitted via kalmafrica.co.za on ${esc(data.submittedAt || new Date().toISOString())}.
      Reply to this email to respond to the sender.
    </p>
  </div>`;

  const text =
    `${heading} — ${ref}\n\n` + rows.map(([k, v]) => `${LABELS[k] || k}: ${v}`).join("\n");

  return { subject, html, text };
}

async function sendEmail(
  args: { subject: string; html: string; text: string; idempotencyKey: string },
  replyTo?: string
): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[enquiries] RESEND_API_KEY not set — email not sent.");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // Prevents a duplicate email if the same enquiry is retried.
        "Idempotency-Key": args.idempotencyKey,
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        subject: args.subject,
        html: args.html,
        text: args.text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error("[enquiries] Resend error:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[enquiries] Resend request failed:", err);
    return false;
  }
}

// Minimal request/response typing so we don't need @vercel/node as a dep.
type Req = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  on?: (event: string, cb: (chunk?: unknown) => void) => void;
};
type Res = {
  status: (code: number) => Res;
  setHeader: (k: string, v: string) => void;
  json: (body: unknown) => void;
  end: () => void;
};

async function readBody(req: Req): Promise<Record<string, unknown>> {
  // Vercel usually parses JSON into req.body; fall back to reading the stream.
  if (req.body && typeof req.body === "object") {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    if (!req.on) return resolve({});
    req.on("data", (c) => chunks.push(c as Buffer));
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        resolve({});
      }
    });
  });
}

function clientIp(req: Req): string {
  const fwd = req.headers?.["x-forwarded-for"];
  const first = (Array.isArray(fwd) ? fwd[0] : fwd || "").split(",")[0].trim();
  return first || req.socket?.remoteAddress || "unknown";
}

export default async function handler(req: Req, res: Res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  // Health check: GET /api/enquiries reports whether email is configured,
  // without ever revealing the key. Handy to confirm the integration is live.
  if (req.method === "GET") {
    res.status(200).json({
      ok: true,
      service: "kalm-enquiry-api",
      emailConfigured: Boolean(process.env.RESEND_API_KEY),
      deliversTo: TO,
      sendsFrom: FROM,
      types: [...VALID_TYPES],
    });
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed." });
    return;
  }

  if (rateLimited(clientIp(req))) {
    res.status(429).json({
      ok: false,
      error: "Too many enquiries from this connection. Please wait a few minutes or email us directly.",
    });
    return;
  }

  const raw = await readBody(req);
  const type = String(raw.type || "") as EnquiryType;
  if (!VALID_TYPES.has(type)) {
    res.status(400).json({ ok: false, error: "Invalid enquiry type." });
    return;
  }

  const entries = Object.entries(raw);
  if (entries.length > MAX_FIELDS) {
    res.status(400).json({ ok: false, error: "Too many fields." });
    return;
  }

  // Sanitise all fields.
  const data: Record<string, string> = {};
  for (const [k, v] of entries) {
    if (k === "type") continue;
    data[clean(k).slice(0, 60)] = clean(v);
  }

  // Validate required fields and email format.
  const missing = REQUIRED[type].filter((f) => !data[f]);
  if (missing.length) {
    res.status(400).json({ ok: false, error: "Required fields are missing.", fields: missing });
    return;
  }
  if (!EMAIL_RE.test(data.email)) {
    res.status(400).json({ ok: false, error: "Please provide a valid email address.", fields: ["email"] });
    return;
  }

  const ref = reference();

  // Spam checks. Only applied when the client sent the meta fields, so older
  // cached versions of the site keep working.
  const honeypotFilled = Boolean(data._hp);
  const elapsed = Number(data._elapsedMs);
  const tooFast = data._elapsedMs !== undefined && Number.isFinite(elapsed) && elapsed < MIN_FILL_MS;
  if (honeypotFilled || tooFast) {
    console.warn(`[enquiries] suspected spam dropped (${honeypotFilled ? "honeypot" : "too fast"})`);
    res.status(201).json({ ok: true, reference: ref, emailed: false });
    return;
  }

  const email = buildEmail(type, ref, data);
  const emailed = await sendEmail({ ...email, idempotencyKey: ref }, data.email || undefined);

  // The submission is always accepted. Email delivery is best-effort; if it
  // fails, the reference is still returned and the failure is logged so it can
  // be investigated. (The submitter is not told an email was sent.)
  res.status(201).json({ ok: true, reference: ref, emailed });
}
