# Product

<!-- impeccable:product-schema 1 -->

_Written unattended on 2026-12-25 from the owner's brief, the previous site copy, and `revvie/web/PRODUCT.md`. Facts marked (inferred) were not confirmed by the owner in an interview._

## Platform

web

## Users

- Riders and the riding community in India who hear about Revvie and want to know who makes it.
- Prospective collaborators: investors, partners, brands, press, and engineers who land on the company site to judge whether XRide Labs is real, serious, and worth a conversation (inferred as the primary decision-makers on this site).
- Existing Revvie users looking for legal pages (privacy, terms, refund) and a contact route.

## Product Purpose

xride-labs.in is the company site for XRide Labs, the Indian company that builds Revvie. It explains what the company builds and why, points riders to Revvie, holds the legal pages the apps link to, and gives everyone one honest way to reach the team (hello@xride-labs.in). Success: a visitor understands in seconds that XRide Labs is a small rider-led product studio, what Revvie is, and how to get in touch.

## Positioning

Built by riders for riders: every product starts from a problem the team hit on a real ride (the founding frustration was coordinating group rides over WhatsApp). Not a generic app agency; a studio with one shipped product and a clear focus.

## Operating Context

- Revvie (https://revvie.xride-labs.in) is the first and main product: clubs, organised group rides, live ride tracking, SOS and safety features, events, expense splitting, a rider marketplace, an AI ride co-pilot.
- Revvie status on 2026-12-25: in beta. Android APK available from https://revvie.xride-labs.in/download; Play Store and App Store releases are on the way. No public store listings yet.
- Revvie was previously called Zoomies; zoomies.xride-labs.in no longer resolves. Do not mention Zoomies.
- XRide Shop (riding gear and apparel) appeared on the previous site as "coming soon". It has no launch date and no working signup (inferred: still an idea in development).
- Notes page: two real notes from 2025 (founder note January 2025, product announcement March 2025, the latter originally about Zoomies).

## Capabilities and Constraints

- Static SPA (Vite + React + TanStack Router) on Vercel; no backend. Forms must hand off to email (mailto) rather than pretend to submit.
- Optional Pinwren feedback widget loads only when `VITE_PINWREN_KEY` is set.
- Legal pages (privacy, terms, refund) carry legal content that must be preserved verbatim apart from typo fixes.

## Brand Commitments

- Name written "XRide Labs" (previous site used "Xride Labs"; the owner's brief uses XRide Labs).
- The company identity must be distinct from Revvie's (Revvie: dark graphite instrument cluster, racing red, Chakra Petch + Atkinson Hyperlegible Next).
- Contact: hello@xride-labs.in. Registered business operating out of India.

## Evidence on Hand

- No user counts, ride counts, customers, investors, press, testimonials, or partner logos exist. Never fabricate them.
- No verified social media accounts (previous links pointed to generic twitter.com/instagram.com). Do not link socials until real handles are provided.
- No product photography. Revvie brand assets live in the Revvie repo and belong to Revvie's identity.

## Product Principles

1. Honest about state: beta is beta, ideas are ideas, nothing invented.
2. Rider-first: the work comes from riding, and the site should read like it was written by people who ride.
3. Small and focused: one product shipped well beats a portfolio of promises.
4. Every control does something real.

## Accessibility & Inclusion

WCAG 2.1 AA: contrast, visible focus, full keyboard use, semantic headings, alt text, and prefers-reduced-motion honoured by every animation and smooth-scroll library.
