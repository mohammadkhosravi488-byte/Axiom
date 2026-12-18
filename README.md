# Axiom ∴ — Your study, understood.

A working first version of the HSC tutoring platform described in the original conversation. The complete source and original master brief are included. A custom therefore mark, green study studio, dashboard and responsive subject workspaces give the product a consistent starting design.

## Run

Requires Node.js 24 or later for the local SQLite development adapter. The production Worker uses platform D1 and R2 bindings. No package installation is required to build or run this implementation.

```powershell
node scripts/dev.mjs
```

Open http://127.0.0.1:4173 in a browser. The local adapter uses an explicit local developer identity; this adapter is not included in the hosted Worker. Local notebook records are stored in ignored `.sites-runtime/axiom.sqlite`. Private uploads require hosted R2 and are not emulated by the local adapter.

```powershell
node --test test/core.test.mjs test/api.test.mjs
node scripts/build.mjs
```

The build produces `dist/server/index.js`, its hosting manifest and ordered D1 migrations under `dist/.openai/`. The Worker serves the authored frontend directly.

## Implemented

- Standard 1, Standard 2, Advanced, Extension 1 and Extension 2, plus Physics, Chemistry and English Advanced.
- A dashboard with real saved-attempt counts and study time. No invented grades, ratings, credentials or historical activity.
- A persistent notebook with pressure-aware ink, erasing, undo, colours, equation lines and prose. MathLive enhances equation entry when reachable; a text equation fallback remains available.
- Learn, Practise and timed Exam modes, gradual hints, task criteria, original models and recorded assistance use.
- Eighteen original tasks and deterministic calculated variants, labelled by source and review status.
- Guided final-value checks that do not fabricate reasoning marks.
- OpenAI Responses API integration for image-aware feedback and draft question generation, inactive until secure credential setup.
- Interactive complex-plane loci, roots, 3D vector projections, integration, motion, circular mechanics, light, equilibrium, titration and argument maps.
- Cohort-aware syllabus settings, official-source catalogue, THSC and NESA links, textbook title/edition preferences and bookmarks.
- Hosted private PDF, image and text uploads with per-user checks and a 12 MB limit.
- Private specialist profiles and context-rich support requests. Requests require an active server-side paid membership.
- Stripe Checkout and signed webhook handling prepared for configured billing. No provider is configured and no client-side toggle grants paid access.
- Attempt history, independent final-value check counts, exports and deletion controls.
- An O01–O25 requirement register, retaining VCE, GCSE, Life Skills and Numeracy in the roadmap.

## Connections and coverage still needed

Live AI awaits the user's secure API-key decision. API use is separate from a ChatGPT subscription. No secret is included in this source.

Billing credentials, product prices and specialist availability need configuration. Support requests are private records; external notifications and video calls are not connected.

Official resources open at the source. The app does not claim that all syllabuses, textbooks, THSC papers or exemplars have been licensed, imported and indexed. The topic map is a starter overview and the task bank is not complete syllabus coverage.

Original English models are explicitly unassessed, not certified Band 6 responses. Extension targets use E4. AI-generated tasks are unreviewed drafts. Calculated variants have computed numerical answers but are not all specialist-reviewed.

Handwriting recognition requires the connected vision model. The guided coach does not pretend to interpret ink. Defined diagram types are implemented; arbitrary question-to-diagram generation remains a coverage goal.

Fonts, KaTeX and MathLive use public CDNs, with system-font, formula-text and equation-text fallbacks. The standalone HTML preview contains the frontend source and works in device mode; cloud services remain disconnected.

## Verification

Twenty-four automated checks passed: nineteen checks of calculations, requirement coverage, syllabus changeovers, guided-feedback limits, paid gating, identity, revision conflicts, per-user file isolation and visuals; plus five static screen-render checks of the exported preview, all main views, notebook modes, exam help restrictions and assistance tracking. Authored JavaScript and the built Worker passed syntax checks. Static screen checks do not replace real browser or stylus testing.

Actual browser interaction, stylus hardware, hosted migrations, live OpenAI requests, live payments and hosted uploads have not been verified end to end. The browser route failed and loopback HTTP access timed out in the execution environment.

## Publication status

The private Site is registered as `appgprj_6b2594a203a0819195662d84ff412ca7`. Source synchronization failed because the environment could not resolve `git.chatgpt-team.site`. No successful deployment or live URL is claimed. `.openai/hosting.json` preserves the Site identity for a later authorized publication attempt. Source credentials were kept in session memory and are not included.

## Source layout

| Path | Purpose |
| --- | --- |
| `public/app.js` | Student screens, notebook and interactions |
| `public/visuals.mjs` | Structured maths and science diagrams |
| `public/styles.css` | Responsive design system |
| `src/content.mjs` | Subjects, tasks, references and requirement register |
| `src/learning.mjs` | Numerical checks and validation helpers |
| `src/worker.mjs` | Authenticated data, files, AI and support endpoints |
| `drizzle/` | Ordered database migrations |
| `scripts/` | Build, local preview and export |
| `test/` | Calculation and API checks |
| `docs/ai-tutoring-master-brief.md` | Preserved complete original brief |

## Design research

Mobbin was explicitly requested. Both searches returned the account's paid-plan restriction. No Mobbin screen was viewed or copied; this version uses an original design based on the brief: a green study studio, quiet navigation and generous working space.
