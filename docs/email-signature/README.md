# KALM Group — email signature

A branded HTML email signature matching the KALM website (navy, with restrained
Puma red/green touches). Built with table layout + inline styles so it renders
correctly in Outlook, Gmail and Apple Mail.

## Files
- `kalm-email-signature.html` — the signature source (with `__PLACEHOLDER__` fields).

## Before you start: one requirement
The logo is referenced from a **public URL**:
`https://kalmafrica.co.za/logos/kalm-logo.jpg`

This means **your website must be live** at that address (deployed to Vercel with
the domain connected). Recipients' email apps download the logo from that URL. If
the site isn't live yet, the logo will show as a broken image to recipients —
so deploy the site first, then roll out the signature.

(If you ever move the logo, update that URL in the HTML.)

## Step 1 — Personalise it
Open `kalm-email-signature.html` in any text editor and replace, per person:
- `__NAME__` → e.g. `Thabo Mokoena`
- `__TITLE__` → e.g. `Sales Director`
- `__EMAIL__` → e.g. `thabo@kalmafrica.co.za` (appears in two places — replace both)
- `__PHONE__` → e.g. `+27 00 000 0000`

**No phone number?** Delete this whole block (the Tel row):
```
<tr>
  <td ...>Tel</td>
  <td ...>__PHONE__</td>
</tr>
```

Save a copy per person (e.g. `signature-thabo.html`).

## Step 2 — Install it

### Outlook on the web (outlook.office.com / GoDaddy webmail) — easiest
1. Open the personalised `.html` file in a web browser (double-click it).
2. Select the whole signature (Ctrl/Cmd+A) and copy (Ctrl/Cmd+C).
3. In Outlook web: **Settings (gear) → Mail → Compose and reply → Email signature.**
4. Click into the signature box and paste (Ctrl/Cmd+V).
5. Set it as default for new messages and replies. Save.

### New Outlook for Windows / Outlook for Mac
Same idea: open the file in a browser, copy, then **Settings → Mail →
Signatures → + New**, paste, and set as default.

### Classic Outlook for Windows (the robust method)
Pasting HTML can be fiddly here. The reliable way:
1. In Outlook: **File → Options → Mail → Signatures → New**, give it a name, click OK, then **Save** (creates an empty signature).
2. Close Outlook.
3. Open this folder in Explorer: paste `%APPDATA%\Microsoft\Signatures` into the address bar.
4. You'll see three files for your signature name (`.htm`, `.rtf`, `.txt`).
5. Replace the **`.htm`** file's contents with your personalised signature HTML (open both in an editor, copy/paste, save).
6. Reopen Outlook — the signature appears formatted.

### Gmail (if ever used)
Open the file in a browser, copy, then **Settings → See all settings → General →
Signature → Create new**, paste, and save. Gmail limits width; it still renders fine.

## Step 3 — Test before rolling out
Send a test email **to someone outside the company** (e.g. a personal Gmail) and
check on **both desktop and phone** that:
- the logo loads (not a broken-image icon),
- the layout holds,
- the links work (email + website).

## Rollout tip for a shared mailbox + aliases
Because your team shares one `info@` mailbox with aliases, each person who sends
"as" their alias should set a signature with **their own name/title and their
alias email**. If everyone just sends as `info@`, use one signature with a
generic name line (e.g. "KALM Group Team").

## Brand reference (for consistency)
- Navy `#172A3B` · Slate `#8998A7` · Charcoal text `#26323d`
- Puma accents: red `#e2231a`, green `#008542` (used sparingly only)
- Name in serif (Georgia — a safe email-friendly stand-in for the website's Fraunces)
- Body in Arial/Helvetica (safe email stand-in for Inter)

Note: emails can't use custom web fonts reliably, so the signature uses Georgia
and Arial — the closest universally-available matches to the website's Fraunces
and Inter. This is intentional, not a mistake.
