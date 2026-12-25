import { createFileRoute } from "@tanstack/react-router";
import LegalLayout from "../components/LegalLayout";
import { EMAIL, mailto } from "../content";
import { useSeo } from "../lib/seo";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

const Email = () => <a href={mailto()}>{EMAIL}</a>;

function PrivacyPage() {
  useSeo("/privacy");
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="January 1, 2025"
      lastUpdatedIso="2025-01-01"
      intro={
        <p>
          XRide Labs (“<strong>we</strong>”, “<strong>our</strong>”, “<strong>us</strong>”)
          operates the Zoomies platform. This Privacy Policy explains how we collect, use, store,
          and protect your personal information when you use our app and website.
        </p>
      }
      sections={[
        {
          title: "1. Information We Collect",
          body: (
            <>
              <p>We may collect the following types of information:</p>
              <ul>
                <li>Account information: name, email address, phone number, and profile photo.</li>
                <li>Ride data: GPS coordinates, routes, distance, duration, and ride history.</li>
                <li>Device information: device type, operating system, and app version.</li>
                <li>Usage data: features used, pages visited, and interactions within the app.</li>
                <li>Payment information: processed securely by our payment provider; we do not store card details.</li>
                <li>Communications: messages sent via in-app chat or to our support team.</li>
              </ul>
            </>
          ),
        },
        {
          title: "2. How We Use Your Information",
          body: (
            <ul>
              <li>To provide, operate, and improve the Zoomies platform.</li>
              <li>To personalise your experience and show relevant content.</li>
              <li>To enable social features such as clubs, group rides, and friend groups.</li>
              <li>To process payments and manage subscriptions.</li>
              <li>To send service notifications, updates, and support responses.</li>
              <li>To ensure platform safety and prevent fraud or misuse.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          ),
        },
        {
          title: "3. Information Sharing",
          body: (
            <>
              <p>We do not sell your personal information. We may share data in the following circumstances:</p>
              <ul>
                <li>With other users, as part of social features you opted into (e.g., ride visibility, club membership).</li>
                <li>With service providers who process data on our behalf (e.g., cloud hosting, payment processors, analytics).</li>
                <li>When required by law, court order, or to protect the rights and safety of our users.</li>
                <li>In connection with a merger, acquisition, or sale of assets, with appropriate safeguards.</li>
              </ul>
            </>
          ),
        },
        {
          title: "4. Location Data",
          body: (
            <p>
              Zoomies may request access to your device’s location to enable ride tracking, live map
              features, and nearby discovery. Location data is collected only when you actively use
              these features, and you can revoke location permissions at any time through your
              device settings.
            </p>
          ),
        },
        {
          title: "5. Data Retention",
          body: (
            <p>
              We retain your personal data for as long as your account is active or as needed to
              provide services. You may request deletion of your account and associated data by
              contacting us at <Email />.
            </p>
          ),
        },
        {
          title: "6. Security",
          body: (
            <p>
              We implement industry-standard security measures including encryption in transit
              (HTTPS/TLS), hashed credentials, and access controls to protect your data. No system
              is 100% secure, and we encourage you to use a strong, unique password.
            </p>
          ),
        },
        {
          title: "7. Third-Party Services",
          body: (
            <p>
              Our platform may use third-party services such as Google Maps, Cloudinary (media
              storage), and analytics tools. These services have their own privacy policies and we
              encourage you to review them.
            </p>
          ),
        },
        {
          title: "8. Your Rights",
          body: (
            <>
              <p>Depending on your jurisdiction, you may have the right to:</p>
              <ul>
                <li>Access the personal data we hold about you.</li>
                <li>Request correction of inaccurate data.</li>
                <li>Request deletion of your data.</li>
                <li>Withdraw consent for processing where consent is the legal basis.</li>
                <li>Lodge a complaint with a relevant data protection authority.</li>
              </ul>
              <p>
                To exercise any of these rights, contact us at <Email />.
              </p>
            </>
          ),
        },
        {
          title: "9. Changes to This Policy",
          body: (
            <p>
              We may update this Privacy Policy from time to time. Updates will be posted here with
              a revised date. Your continued use of the platform constitutes acceptance of the
              updated policy.
            </p>
          ),
        },
      ]}
    />
  );
}
