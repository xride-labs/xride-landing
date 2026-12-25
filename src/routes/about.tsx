import { Link, createFileRoute } from "@tanstack/react-router";
import PageHeader from "../components/PageHeader";
import { Row } from "../components/Rows";
import { EMAIL, REVVIE_DOWNLOAD_URL, REVVIE_URL, mailto } from "../content";
import { useSeo } from "../lib/seo";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  useSeo("/about");
  return (
    <>
      <PageHeader
        title="Built because we ride."
        dek="XRide Labs is a rider-first technology company building software for the motorcycling community."
      />
      <div className="shell section-follow">
        <Row title="How it started">
          <p>
            We started with a simple frustration: coordinating group rides was harder than it
            should be. Plans lived in chat groups, routes lived in someone&apos;s head, and
            somebody always ended up waiting at the wrong fuel stop. From that friction, XRide Labs
            was born.
          </p>
        </Row>

        <Row title="What we are for">
          <p>
            To build the operating system for riders: tools that make riding together more
            organised, more connected and more memorable. We believe every kilometre ridden
            together is better than one ridden alone.
          </p>
        </Row>

        <Row title="Revvie, our first product">
          <p>
            <strong>Revvie</strong> (first announced as Zoomies) is the first product under the
            XRide Labs umbrella. With it, riders can:
          </p>
          <ul>
            <li>Track and log rides with GPS routes and stats.</li>
            <li>Form and run clubs, with roles for captains and members.</li>
            <li>Coordinate group rides with live location and ride chat.</li>
            <li>Ride safer with fall detection, SOS alerts and trusted-contact sharing.</li>
            <li>Host events with ticket tiers and QR check-in.</li>
            <li>Split fuel, food and tolls across the group.</li>
            <li>Buy and sell gear in a marketplace where you can see who you are dealing with.</li>
          </ul>
          <p>
            See it at <a href={REVVIE_URL}>revvie.xride-labs.in</a>.
          </p>
        </Row>

        <Row title="Where we are">
          <p>
            Revvie is in beta. The Android app is available from{" "}
            <a href={REVVIE_DOWNLOAD_URL}>the Revvie download page</a>; Play Store and App Store
            releases are on the way.
          </p>
          <p>
            We are a small, focused team, and everything we build is shaped by the riders using
            it. If you have feedback, we genuinely want to hear it.
          </p>
        </Row>

        <Row title="Get in touch">
          <p>
            We are always open to conversations with riders, investors and collaborators who
            believe in what we are building. Write to <a href={mailto()}>{EMAIL}</a> or use the{" "}
            <Link to="/contact">contact page</Link>.
          </p>
        </Row>

        <Row title="Registered business">
          <p>XRide Labs is a registered business operating out of India.</p>
          <dl className="grid grid-cols-[6rem_1fr] gap-y-2">
            <dt className="text-ink-faint">Email</dt>
            <dd>
              <a href={mailto()}>{EMAIL}</a>
            </dd>
            <dt className="text-ink-faint">Website</dt>
            <dd>
              <a href="https://www.xride-labs.in">xride-labs.in</a>
            </dd>
          </dl>
        </Row>
      </div>
    </>
  );
}
