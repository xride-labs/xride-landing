import { createFileRoute } from "@tanstack/react-router";
import LegalLayout from "../components/LegalLayout";
import { EMAIL, mailto } from "../content";
import { useSeo } from "../lib/seo";

export const Route = createFileRoute("/refund")({
  component: RefundPage,
});

function RefundPage() {
  useSeo("/refund");
  return (
    <LegalLayout
      title="Refund Policy"
      lastUpdated="January 1, 2025"
      lastUpdatedIso="2025-01-01"
      intro={
        <p>
          This Refund Policy applies to all paid features, subscriptions, and purchases made on the{" "}
          <strong>Zoomies</strong> platform operated by <strong>XRide Labs</strong>. We want you to
          be satisfied with your purchase and will handle refund requests fairly and transparently.
        </p>
      }
      sections={[
        {
          title: "1. Subscriptions",
          body: (
            <>
              <p>Zoomies may offer monthly or annual subscription plans for premium features.</p>
              <ul>
                <li>You may cancel your subscription at any time from within the app or by contacting support.</li>
                <li>Cancellation takes effect at the end of the current billing period. You will not be charged again but will retain access until the period ends.</li>
                <li>Refunds for unused subscription time are not automatically issued unless required by applicable law.</li>
                <li>If you cancel within 7 days of your initial subscription purchase and have not significantly used the premium features, you are eligible for a full refund.</li>
              </ul>
            </>
          ),
        },
        {
          title: "2. In-App Purchases",
          body: (
            <>
              <p>
                One-time purchases (such as premium theme packs or boosts) are generally
                non-refundable once redeemed or consumed. Exceptions may be made in the following
                situations:
              </p>
              <ul>
                <li>The purchase resulted in a technical error that prevented delivery.</li>
                <li>Duplicate charges occurred due to a payment processing error.</li>
                <li>You were charged incorrectly due to a pricing error on our end.</li>
              </ul>
            </>
          ),
        },
        {
          title: "3. How to Request a Refund",
          body: (
            <>
              <p>To request a refund:</p>
              <ul>
                <li>
                  Email us at <a href={mailto("Refund Request")}>{EMAIL}</a> with the subject line
                  ‘Refund Request’.
                </li>
                <li>Include your registered email address and a description of the purchase.</li>
                <li>Include your reason for requesting a refund.</li>
                <li>Include the transaction reference or date of purchase if available.</li>
              </ul>
              <p>
                We will review your request and respond within <strong>5–7 business days</strong>.
                Approved refunds will be credited to the original payment method within 7–10
                business days, depending on your bank.
              </p>
            </>
          ),
        },
        {
          title: "4. Chargebacks",
          body: (
            <p>
              Please contact us before initiating a chargeback with your bank. We take chargebacks
              seriously and will work with you to resolve disputes directly. Unjustified chargebacks
              may result in account suspension.
            </p>
          ),
        },
        {
          title: "5. Free Trials",
          body: (
            <p>
              If Zoomies offers a free trial period, you will not be charged until the trial ends.
              You may cancel before the trial period ends to avoid any charge. No refund is required
              for a free trial period as no payment has been collected.
            </p>
          ),
        },
        {
          title: "6. Governing Law",
          body: (
            <p>
              Refunds are subject to applicable Indian consumer protection laws. For users in other
              jurisdictions, local consumer rights laws may apply in addition to this policy.
            </p>
          ),
        },
        {
          title: "7. Contact",
          body: (
            <p>
              For refund-related queries, contact us at <a href={mailto()}>{EMAIL}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
