import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { TextField, TextArea, SelectField } from "./fields";
import { submitEnquiry, type SubmitResult } from "../lib/enquiries";
import { useSpamGuard } from "../lib/useSpamGuard";
import { COMMODITY_OPTIONS } from "../commodities";
import { SITE } from "../site";
import "./Form.css";

/** The enquiry pathways handled by this form. Bulk fuel uses /request-a-quote. */
export type Pathway = "supplier" | "buyer" | "trader" | "partnership";

export const PATHWAYS: Record<
  Pathway,
  { label: string; short: string; description: string }
> = {
  supplier: {
    label: "Mineral supplier",
    short: "I have product to sell",
    description:
      "Mines, producers, processors and established sellers with chrome, copper, manganese, coal or other mineral commodities to offer.",
  },
  buyer: {
    label: "Commodity buyer",
    short: "I want to buy product",
    description:
      "Smelters, refiners, manufacturers, industrial users and offtakers with a commodity requirement.",
  },
  trader: {
    label: "Commodity trading partner",
    short: "I want to trade with KALM",
    description:
      "Trading houses and intermediaries interested in co-operating on structured commodity transactions.",
  },
  partnership: {
    label: "Strategic partnership",
    short: "I want to explore a partnership",
    description:
      "Logistics, port, finance, technical and industrial partners interested in working with KALM.",
  },
};

const FORM_PATHWAYS: Pathway[] = ["supplier", "buyer", "trader", "partnership"];

const ORG_TYPES = [
  "Mining company or producer",
  "Processing or beneficiation plant",
  "Smelter or refiner",
  "Industrial or manufacturing company",
  "Commodity trading house",
  "Logistics, port or shipping company",
  "Financier or investor",
  "Other",
].map((v) => ({ value: v, label: v }));

const PARTNERSHIP_TYPES = [
  "Logistics, port and export services",
  "Trade or project finance",
  "Joint venture or co-investment",
  "Market access and distribution",
  "Energy and petroleum supply",
  "Technical, laboratory or inspection services",
  "Other",
].map((v) => ({ value: v, label: v }));

type FormState = {
  companyName: string;
  contactName: string;
  jobTitle: string;
  email: string;
  phone: string;
  country: string;
  commodity: string;
  monthlyVolume: string;
  specifications: string;
  deliveryLocation: string;
  organisationType: string;
  partnershipType: string;
  additionalInfo: string;
  message: string;
};

const EMPTY: FormState = {
  companyName: "",
  contactName: "",
  jobTitle: "",
  email: "",
  phone: "",
  country: "",
  commodity: "",
  monthlyVolume: "",
  specifications: "",
  deliveryLocation: "",
  organisationType: "",
  partnershipType: "",
  additionalInfo: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Wording that changes with the pathway. */
function copyFor(p: Pathway) {
  switch (p) {
    case "supplier":
      return {
        volumeLabel: "Available monthly volume",
        volumeHint: "For example: 5,000 tonnes per month",
        locationLabel: "Loading location",
        locationHint: "Mine, stockpile, plant or port",
        specsHint:
          "Grade and key parameters, and whether a recent independent assay is available.",
      };
    case "buyer":
      return {
        volumeLabel: "Required monthly volume",
        volumeHint: "For example: 10,000 tonnes per month",
        locationLabel: "Delivery location",
        locationHint: "Plant, port of discharge or delivery point",
        specsHint: "The grade and quality parameters your operation requires.",
      };
    default:
      return {
        volumeLabel: "Indicative monthly volume",
        volumeHint: "If known",
        locationLabel: "Loading or delivery location",
        locationHint: "If known",
        specsHint: "Grade and quality parameters, if known.",
      };
  }
}

export default function CommodityEnquiryForm({
  pathway,
  onPathwayChange,
  defaultCommodity = "",
}: {
  pathway: Pathway;
  /** When provided, the visitor can switch pathway inside the form. */
  onPathwayChange?: (p: Pathway) => void;
  defaultCommodity?: string;
}) {
  const [form, setForm] = useState<FormState>({ ...EMPTY, commodity: defaultCommodity });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState | "consent", string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const spam = useSpamGuard();

  const isPartnership = pathway === "partnership";
  const copy = copyFor(pathway);

  const set = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function validate(): boolean {
    const next: Partial<Record<keyof FormState | "consent", string>> = {};
    if (!form.companyName.trim()) next.companyName = "Company name is required.";
    if (!form.contactName.trim()) next.contactName = "Contact person is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!EMAIL_RE.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (!form.country.trim()) next.country = "Country is required.";

    if (isPartnership) {
      if (!form.partnershipType) next.partnershipType = "Please select a partnership type.";
      if (!form.message.trim()) next.message = "Please describe the partnership you have in mind.";
    } else {
      if (!form.commodity) next.commodity = "Please select a commodity.";
      if ((pathway === "supplier" || pathway === "buyer") && !form.monthlyVolume.trim()) {
        next.monthlyVolume = "Please give an indicative monthly volume.";
      }
    }
    if (!consent) next.consent = "Please confirm so that we can respond to your enquiry.";

    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      const el = document.getElementById(first === "consent" ? "consent" : first);
      el?.focus();
      el?.scrollIntoView({ block: "center" });
      return false;
    }
    return true;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    if (submitting || !validate()) return;

    // Only send the fields relevant to this pathway.
    const common = {
      pathway: PATHWAYS[pathway].label,
      companyName: form.companyName.trim(),
      contactName: form.contactName.trim(),
      jobTitle: form.jobTitle.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      country: form.country.trim(),
      organisationType: form.organisationType,
    };
    const payload = isPartnership
      ? { ...common, partnershipType: form.partnershipType, message: form.message.trim() }
      : {
          ...common,
          commodity: form.commodity,
          monthlyVolume: form.monthlyVolume.trim(),
          specifications: form.specifications.trim(),
          deliveryLocation: form.deliveryLocation.trim(),
          additionalInfo: form.additionalInfo.trim(),
        };

    setSubmitting(true);
    try {
      const res = await submitEnquiry(isPartnership ? "partnership" : "commodity", {
        ...payload,
        ...spam.meta(),
      });
      if (res.ok) {
        setResult(res);
      } else {
        setSubmitError(res.message);
      }
    } catch {
      setSubmitError(`Something went wrong. Please try again, or email us at ${SITE.email}.`);
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <span className="form-success__icon">
          <Icon name="check" size={30} />
        </span>
        <h3>Enquiry received</h3>
        <p style={{ marginTop: "var(--space-3)", color: "var(--text-muted)" }}>
          {result.channel === "api"
            ? "Thank you. Our team will review your enquiry and respond by email. Where relevant, we may ask for supporting documentation such as assay results or company registration details."
            : result.message}
        </p>
        {result.reference && (
          <p style={{ marginTop: "var(--space-4)" }}>
            Reference: <strong style={{ color: "var(--ink)" }}>{result.reference}</strong>
          </p>
        )}
        <p style={{ marginTop: "var(--space-5)", fontSize: "0.92rem" }}>
          <Link to="/our-approach" className="link-arrow">
            How we assess opportunities
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby="enquiry-form-note">
      {spam.field}

      {submitError && (
        <div className="form__banner form__banner--error" role="alert">
          {submitError}
        </div>
      )}

      {onPathwayChange && (
        <fieldset className="form__section">
          <legend className="form__section-title">Type of enquiry</legend>
          <p className="form__section-hint">Choose the option that best describes you.</p>
          <div className="choices">
            {FORM_PATHWAYS.map((p) => (
              <label key={p} className="choice">
                <input
                  type="radio"
                  name="pathway"
                  value={p}
                  checked={pathway === p}
                  onChange={() => onPathwayChange(p)}
                />
                {PATHWAYS[p].label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="form__section">
        <legend className="form__section-title">Company and contact</legend>
        <div className="form__grid form__grid--2">
          <TextField
            id="companyName"
            label="Company name"
            required
            value={form.companyName}
            onChange={set("companyName")}
            error={errors.companyName}
            autoComplete="organization"
          />
          <TextField
            id="contactName"
            label="Contact person"
            required
            value={form.contactName}
            onChange={set("contactName")}
            error={errors.contactName}
            autoComplete="name"
          />
          <TextField
            id="jobTitle"
            label="Job title"
            optional
            value={form.jobTitle}
            onChange={set("jobTitle")}
            autoComplete="organization-title"
          />
          <TextField
            id="email"
            label="Business email"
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
            label="Telephone"
            type="tel"
            optional
            value={form.phone}
            onChange={set("phone")}
            autoComplete="tel"
            inputMode="tel"
          />
          <TextField
            id="country"
            label="Country"
            required
            value={form.country}
            onChange={set("country")}
            error={errors.country}
            autoComplete="country-name"
          />
          <SelectField
            id="organisationType"
            label="Organisation type"
            optional
            full
            value={form.organisationType}
            onChange={set("organisationType")}
            options={ORG_TYPES}
          />
        </div>
      </fieldset>

      {isPartnership ? (
        <fieldset className="form__section">
          <legend className="form__section-title">Partnership</legend>
          <div className="form__grid">
            <SelectField
              id="partnershipType"
              label="Partnership type"
              required
              value={form.partnershipType}
              onChange={set("partnershipType")}
              error={errors.partnershipType}
              options={PARTNERSHIP_TYPES}
            />
            <TextArea
              id="message"
              label="Describe the opportunity"
              required
              rows={6}
              value={form.message}
              onChange={set("message")}
              error={errors.message}
              placeholder="What you do, what you are proposing and how it relates to KALM's activities."
            />
          </div>
        </fieldset>
      ) : (
        <fieldset className="form__section">
          <legend className="form__section-title">Commodity requirement</legend>
          <p className="form__section-hint">
            Indicative figures are fine at this stage. Everything is subject to
            verification and agreement.
          </p>
          <div className="form__grid form__grid--2">
            <SelectField
              id="commodity"
              label="Commodity"
              required
              value={form.commodity}
              onChange={set("commodity")}
              error={errors.commodity}
              options={COMMODITY_OPTIONS}
            />
            <TextField
              id="monthlyVolume"
              label={copy.volumeLabel}
              required={pathway === "supplier" || pathway === "buyer"}
              optional={pathway === "trader"}
              value={form.monthlyVolume}
              onChange={set("monthlyVolume")}
              error={errors.monthlyVolume}
              placeholder={copy.volumeHint}
            />
            <TextField
              id="deliveryLocation"
              label={copy.locationLabel}
              optional
              full
              value={form.deliveryLocation}
              onChange={set("deliveryLocation")}
              placeholder={copy.locationHint}
            />
            <TextArea
              id="specifications"
              label="Product specifications"
              optional
              value={form.specifications}
              onChange={set("specifications")}
              placeholder={copy.specsHint}
            />
            <TextArea
              id="additionalInfo"
              label="Additional commercial information"
              optional
              value={form.additionalInfo}
              onChange={set("additionalInfo")}
              placeholder="Delivery basis, contract period, timing, documentation available or anything else relevant."
            />
          </div>
        </fieldset>
      )}

      <div className="field">
        <label className="consent" htmlFor="consent">
          <input
            id="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              setErrors((er) => ({ ...er, consent: undefined }));
            }}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>
            I agree that KALM Group may use these details to respond to my
            enquiry, as described in the{" "}
            <Link to="/privacy-policy" style={{ textDecoration: "underline" }}>
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <span className="field__error" id="consent-error" role="alert">
            {errors.consent}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="btn btn--primary btn--lg btn--block"
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? "Sending…" : "Submit enquiry"}
      </button>
      <p className="form__footnote" id="enquiry-form-note">
        Please do not send confidential documents through this form. We will
        request supporting documentation directly where needed. You can also
        email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </form>
  );
}
