import { useRef, useState } from "react";

/**
 * Lightweight spam protection for enquiry forms, with no third-party service.
 *
 *  - A honeypot field, hidden from people and assistive technology, that bots
 *    tend to fill in.
 *  - The time between the form rendering and being submitted.
 *
 * The server (api/enquiries.ts) silently drops submissions that fail either
 * check. Spread `meta()` into the payload when submitting.
 */
export function useSpamGuard() {
  const startedAt = useRef(Date.now());
  const [hp, setHp] = useState("");

  const field = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "-10000px",
        top: "auto",
        width: 1,
        height: 1,
        overflow: "hidden",
      }}
    >
      <label htmlFor="company_website">Leave this field empty</label>
      <input
        id="company_website"
        name="company_website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={hp}
        onChange={(e) => setHp(e.target.value)}
      />
    </div>
  );

  const meta = () => ({
    _hp: hp,
    _elapsedMs: String(Date.now() - startedAt.current),
  });

  return { field, meta };
}
