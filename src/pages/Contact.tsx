import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import Icon from "../components/Icon";
import { TextField, TextArea } from "../components/fields";
import { submitEnquiry, type SubmitResult } from "../lib/enquiries";
import { useSpamGuard } from "../lib/useSpamGuard";
import { ENQUIRY_PATHS } from "../enquiryPaths";
import { SITE } from "../site";
import { breadcrumbLd } from "../seo";
import "../components/Form.css";
import "./Home.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const spam = useSpamGuard();

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Your name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return false;
    }
    return true;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    if (submitting || !validate()) return;
    setSubmitting(true);
    try {
      const res = await submitEnquiry("general", { ...form, ...spam.meta() });
      if (res.ok) setResult(res);
      else setSubmitError(res.message);
    } catch {
      setSubmitError(`Something went wrong. Please try again or email us at ${SITE.email}.`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Seo
        title="Contact KALM Group | Commodity & Energy Enquiries"
        description="Contact KALM Group (Pty) Ltd about commodity trading, mineral supply, commodity purchasing, bulk fuel or strategic partnerships. Email info@kalmafrica.co.za."
        path="/contact"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      <PageHeader
        eyebrow="Contact"
        title="Talk to KALM Group."
        intro="Use one of the dedicated enquiry routes below for the fastest response, or send us a general message."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      {/* Enquiry routes */}
      <section className="section section--alt section--tight" aria-labelledby="routes-title">
        <div className="container">
          <h2 id="routes-title" className="visually-hidden">
            Enquiry routes
          </h2>
          <div className="paths" style={{ marginTop: 0 }}>
            {ENQUIRY_PATHS.map((p) => (
              <Link key={p.id} to={p.to} className="paths__item">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="card__link">{p.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{ display: "grid", gap: "var(--space-8)", gridTemplateColumns: "1fr" }}
            className="contact-grid"
          >
            {/* Details */}
            <div>
              <span className="eyebrow">Company details</span>
              <h2 style={{ marginBottom: "var(--space-6)" }}>{SITE.name}</h2>
              <ul className="ruled">
                <li style={{ display: "flex", gap: "var(--space-4)" }}>
                  <span style={{ color: "var(--slate)" }}>
                    <Icon name="mail" size={20} />
                  </span>
                  <span>
                    <strong>Email</strong>
                    <br />
                    <a href={`mailto:${SITE.email}`} style={{ textDecoration: "underline" }}>
                      {SITE.email}
                    </a>
                  </span>
                </li>
                <li style={{ display: "flex", gap: "var(--space-4)" }}>
                  <span style={{ color: "var(--slate)" }}>
                    <Icon name="shield" size={20} />
                  </span>
                  <span>
                    <strong>Registration number</strong>
                    <br />
                    {SITE.registrationNumber}
                  </span>
                </li>
                <li style={{ display: "flex", gap: "var(--space-4)" }}>
                  <span style={{ color: "var(--slate)" }}>
                    <Icon name="building" size={20} />
                  </span>
                  <span>
                    <strong>Country of registration</strong>
                    <br />
                    {SITE.location}
                  </span>
                </li>
              </ul>
              <p className="note" style={{ marginTop: "var(--space-6)" }}>
                Procurement teams registering KALM as a supplier can use{" "}
                <Link to="/supplier-enquiries">supplier onboarding</Link>.
              </p>
            </div>

            {/* Form */}
            <div>
              {result ? (
                <div className="form-success" role="status" aria-live="polite">
                  <span className="form-success__icon">
                    <Icon name="check" size={30} />
                  </span>
                  <h3>Message received</h3>
                  <p style={{ marginTop: "var(--space-3)", color: "var(--text-muted)" }}>
                    {result.channel === "api"
                      ? "Thank you for contacting KALM Group. We will respond by email."
                      : result.message}
                  </p>
                  {result.reference && (
                    <p style={{ marginTop: "var(--space-3)" }}>
                      Reference: <strong style={{ color: "var(--ink)" }}>{result.reference}</strong>
                    </p>
                  )}
                </div>
              ) : (
                <form className="form" onSubmit={onSubmit} noValidate>
                  {spam.field}
                  {submitError && (
                    <div className="form__banner form__banner--error" role="alert">
                      {submitError}
                    </div>
                  )}
                  <fieldset className="form__section">
                    <legend className="form__section-title">General enquiry</legend>
                    <p className="form__section-hint">
                      For anything that does not fit an enquiry route above.
                    </p>
                    <div className="form__grid form__grid--2">
                      <TextField
                        id="name"
                        label="Your name"
                        required
                        value={form.name}
                        onChange={set("name")}
                        error={errors.name}
                        autoComplete="name"
                      />
                      <TextField
                        id="company"
                        label="Company"
                        optional
                        value={form.company}
                        onChange={set("company")}
                        autoComplete="organization"
                      />
                      <TextField
                        id="email"
                        label="Email"
                        type="email"
                        required
                        value={form.email}
                        onChange={set("email")}
                        error={errors.email}
                        autoComplete="email"
                        inputMode="email"
                      />
                      <TextField
                        id="phone"
                        label="Telephone number"
                        type="tel"
                        optional
                        value={form.phone}
                        onChange={set("phone")}
                        autoComplete="tel"
                        inputMode="tel"
                      />
                    </div>
                    <div style={{ marginTop: "var(--space-4)" }}>
                      <TextArea
                        id="message"
                        label="Message"
                        required
                        value={form.message}
                        onChange={set("message")}
                        error={errors.message}
                      />
                    </div>
                  </fieldset>
                  <button
                    type="submit"
                    className="btn btn--primary btn--lg btn--block"
                    disabled={submitting}
                    aria-busy={submitting}
                  >
                    {submitting ? "Sending…" : "Send message"}
                  </button>
                  <p className="form__footnote">
                    Your details are used only to respond to your enquiry. See our{" "}
                    <Link to="/privacy-policy">Privacy Policy</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
