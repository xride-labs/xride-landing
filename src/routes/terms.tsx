import { Link, createFileRoute } from "@tanstack/react-router";
import LegalLayout from "../components/LegalLayout";
import { EMAIL, mailto } from "../content";
import { useSeo } from "../lib/seo";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

function TermsPage() {
  useSeo("/terms");
  return (
    <LegalLayout
      title="Terms & Conditions"
      lastUpdated="January 1, 2025"
      lastUpdatedIso="2025-01-01"
      intro={
        <p>
          Welcome to <strong>Zoomies</strong>, a product of <strong>XRide Labs</strong>. By
          accessing or using our application, website, or any related services, you agree to be
          bound by these Terms &amp; Conditions. Please read them carefully before using our
          platform.
        </p>
      }
      sections={[
        {
          title: "1. Acceptance of Terms",
          body: (
            <p>
              By creating an account or using Zoomies, you confirm that you are at least 18 years
              old (or have parental/guardian consent), have read and understood these Terms, and
              agree to comply with all applicable laws and regulations.
            </p>
          ),
        },
        {
          title: "2. Description of Service",
          body: (
            <p>
              Zoomies is a rider-focused platform that allows users to track rides, discover rider
              communities, coordinate group rides, manage club memberships, buy and sell motorcycle
              gear, and earn reputation on the road. Features may evolve as the platform grows.
            </p>
          ),
        },
        {
          title: "3. User Accounts",
          body: (
            <ul>
              <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
              <li>You are responsible for all activity that occurs under your account.</li>
              <li>You must provide accurate and complete information when creating your account.</li>
              <li>XRide Labs reserves the right to suspend or terminate accounts that violate these Terms.</li>
            </ul>
          ),
        },
        {
          title: "4. User Conduct",
          body: (
            <>
              <p>You agree not to:</p>
              <ul>
                <li>Use the platform for any unlawful purpose or in violation of any regulations.</li>
                <li>Post content that is harmful, abusive, discriminatory, or harasses other users.</li>
                <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity.</li>
                <li>Attempt to gain unauthorised access to any part of the platform or its infrastructure.</li>
                <li>Use the platform to promote or facilitate dangerous or reckless riding.</li>
              </ul>
            </>
          ),
        },
        {
          title: "5. Content Ownership",
          body: (
            <>
              <p>
                You retain ownership of content you post on Zoomies. By posting, you grant XRide
                Labs a non-exclusive, worldwide, royalty-free licence to display, distribute, and
                promote your content within the platform and in our marketing materials.
              </p>
              <p>
                XRide Labs owns all intellectual property related to the platform, including the
                name, logo, design, and codebase.
              </p>
            </>
          ),
        },
        {
          title: "6. Paid Features & Subscriptions",
          body: (
            <p>
              Zoomies may offer premium features, subscriptions, or in-app purchases. All payments
              are handled through our authorised payment processors. Pricing and billing details
              will be clearly displayed before any charge is made. Refer to our{" "}
              <Link to="/refund">Refund Policy</Link> for cancellation and refund details.
            </p>
          ),
        },
        {
          title: "7. Disclaimers & Limitation of Liability",
          body: (
            <>
              <p>
                Zoomies and XRide Labs are not liable for any accidents, injuries, or damages that
                occur during or as a result of rides organised through the platform. Riding a
                motorcycle carries inherent risks; users are solely responsible for their safety and
                the safety of others.
              </p>
              <p>The platform is provided “as is” without warranties of any kind, express or implied.</p>
            </>
          ),
        },
        {
          title: "8. Changes to These Terms",
          body: (
            <p>
              We may update these Terms at any time. Changes will be posted on this page with an
              updated date. Continued use of the platform after changes are posted constitutes
              acceptance of the revised Terms.
            </p>
          ),
        },
        {
          title: "9. Contact",
          body: (
            <p>
              For questions about these Terms, contact us at <a href={mailto()}>{EMAIL}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
