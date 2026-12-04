import Seo from "../components/Seo";
import PageHeader from "../components/PageHeader";
import { SITE } from "../site";
import "./Legal.css";

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms & Conditions | KALM Group"
        description="Terms and conditions governing use of the KALM Group website and the submission of commodity, fuel and partnership enquiries."
        path="/terms"
      />

      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        intro="The terms that apply to your use of this website and any enquiry you submit."
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="legal">
            <h2>1. About these terms</h2>
            <p>
              These terms and conditions govern your use of the website operated
              by {SITE.name} (registration number {SITE.registrationNumber}) and
              the submission of enquiries through it. By using this website, you
              agree to these terms.
            </p>

            <h2>2. Use of the website</h2>
            <ul>
              <li>You agree to use this website lawfully and not to misuse it.</li>
              <li>
                You must not attempt to gain unauthorised access to the website or
                its underlying systems.
              </li>
              <li>
                The content of this website is provided for general information
                about our minerals and metals trading and energy and petroleum supply activities.
              </li>
            </ul>

            <h2>3. Enquiry submissions</h2>
            <p>
              When you submit an enquiry, you confirm that the information you
              provide is accurate to the best of your knowledge. You are
              responsible for the content of your submission.
            </p>

            <h2>4. Quotations, offers and commodity enquiries</h2>
            <p>
              Any quotation, indication or response provided by {SITE.name} is
              subject to product type and specification, volume, delivery
              location, prevailing pricing, product availability and agreed
              commercial terms. Submitting an enquiry or quotation request does
              not constitute an accepted order, an offer to buy or sell, or a
              guarantee of supply.
            </p>
            <p>
              Commodity opportunities are subject to product verification,
              independent assay where applicable, due diligence on all
              counterparties, regulatory requirements and a written contract.
              Information on this website about commodities is general market
              information and does not indicate that any product, volume or
              grade is available from {SITE.name}. No binding supply obligation arises unless and
              until a separate written agreement is concluded.
            </p>

            <h2>5. Pricing and guarantees</h2>
            <p>
              This website does not publish KALM prices, discounts, minimum order
              quantities, delivery guarantees, credit terms or delivery times. Any
              such details are confirmed only through direct commercial
              engagement.
            </p>
            <p>
              The Fuel Prices page shows diesel wholesale list prices and regulated
              petrol pump prices published by the Department of Mineral and
              Petroleum Resources. They are provided
              for general reference only, are not a quotation or an offer by{" "}
              {SITE.name}, and may change or be out of date. Your price will
              depend on volume, delivery location, availability and agreed
              terms.
            </p>

            <p>
              The market strip shows indicative reference figures: European
              Central Bank daily reference exchange rates, World Bank monthly
              average commodity prices in US dollars, and official fuel prices.
              They are updated once a day, are not live dealing prices, and are
              not an offer to buy or sell any product.
            </p>

            <h2>6. Intellectual property</h2>
            <p>
              The content, design and trademarks on this website, including the
              {` ${SITE.shortName} `} name and logo, are owned by or licensed to
              {` ${SITE.name}`} and may not be used without permission. Third-party
              marks, including those of partners, remain the property of their
              respective owners and are used with permission within the agreed
              scope.
            </p>

            <h2>7. Disclaimers</h2>
            <p>
              This website is provided on an "as is" basis. While we take care to
              keep information accurate, we make no warranties that the website
              will be error-free or uninterrupted. To the extent permitted by
              law, {SITE.name} is not liable for any loss arising from reliance on
              website content.
            </p>

            <h2>8. Links to third parties</h2>
            <p>
              This website may reference third parties. We are not responsible for
              the content or practices of any third-party websites or materials.
            </p>

            <h2>9. Governing law</h2>
            <p>
              These terms are governed by the laws of the Republic of South
              Africa, and any dispute arising from them is subject to the
              jurisdiction of the South African courts.
            </p>

            <h2>10. Contact</h2>
            <p>
              Questions about these terms can be directed to {SITE.name} at{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>

            <p className="legal__updated">
              {SITE.name}, registration number {SITE.registrationNumber}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
