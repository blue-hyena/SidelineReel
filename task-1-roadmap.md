# Task 1. The roadmap call

Documentation is the backbone that lets projects scale: decisions, ownership, scope and testable behaviour must remain understandable as the team grows. This is a living decision record, updated through lean discovery, delivery and measurement.

## Decision

Build **correct-player assurance for clips, personal reels and their thumbnails** first. Pilot a coach review-and-correction gate before expanding automatic publication. Preserve the core promise: the right child's moments reach the right family. In parallel, run a concrete Ridgeline renewal/partner-streaming discovery track; do not promise native livestreaming within six weeks without feasibility evidence.

## Evidence: all five materials

- **M1, Carla's email:** highlights contributed to renewals, according to Carla; the board wants live access for grandparents and scouts. Six weeks is the renewal/signup deadline, not an engineering estimate. Clarify the actual decision date, audiences, required games, willingness to pay and acceptable alternatives.
- **M2, research:** 58% of 210 respondents across 40 clubs request more editing controls. Yet only 6% of parents opened the editor in 90 days, and fewer than 10% of openers finished. Under matching unique-parent definitions, completion is below 0.6% of parents. This can indicate usability/discoverability friction or stated-versus-observed demand; it does not prove editing is unwanted. Inspect the funnel and interview abandoners before adding controls. The Share button is used in 90% of auto-recaps, supporting the existing automatic-delivery/sharing workflow; this is not 90% of parents.
- **M3, support:** incorrect-player assignments are reported by three named clubs across soccer, lacrosse and baseball, including 14/4 and 1/11 confusions. This corroborates a core-value defect, not its population incidence or technical cause. OCR, roster mapping, stale metadata and thumbnail generation need investigation. Missing camera-roll watermarks and an unclear soccer-ball icon are separate, lower-priority issues.
- **M4, Sales:** Ridgeline represents $180,000 per season and is the highest-risk renewal this quarter. This is material exposure, not guaranteed lost revenue or annual recurring revenue. We lack total revenue concentration, contractual commitments and incremental retention probability.
- **M5, dashboard:** 92% is shared/opened, excluding roughly 30% never opened. If cohorts, periods and reel definitions match, shared/generated is approximately 0.92 x 0.70 = **64.4%**, not 92%. The 90-day auto-recap Share measure in M2 is a different unit/window and must not be combined with M5. Late notifications and wrong-child thumbnails are reported explanations to validate, not quantified causal contributions.

## Ranked roadmap

1. **Correct-player assurance — NOW.** Validate roster/clip/thumbnail consistency; let authorised coaches confirm, correct or withhold clips; protect publication and sharing. Cross-club evidence, direct harm to the core promise and potential disclosure consequences outweigh unproven feature breadth. Effort/dependencies require engineering sizing.
2. **Timely family delivery — NEXT.** Instrument generation-to-notification-to-open and test recipient-local delivery windows/preferences. Address the unopened population after identity accuracy; do not send faster incorrect reels. Analytics measurement repair starts now as enabling work.
3. **Reliable branded export — NEXT, bounded fix.** Reproduce and correct the missing watermark on device-save paths. Verify exports and regressions; do not inflate this into a new sharing suite. Scheduling depends on engineering effort and any existing contractual obligation.
4. **Editor activation — DISCOVER, then decide.** Observe first-use and abandonment, test a smaller usability fix, and compare successful edits against the opportunity cost. Do not build expanded trimming/music controls next; more controls may compound the existing unfinished flow, and music adds rights/licensing questions.
5. **Native livestreaming — GATED LATER.** One large account validates an urgent account need, not broad paid demand or technical readiness. Partner/workaround discovery starts immediately alongside the core roadmap. Native investment can move up if demand, economics, safety and feasibility pass the gate.
6. **Multisport icon refresh — LATER.** One low-urgency confusion report; a small reversible improvement may be batched with normal maintenance if it does not displace the priorities above.

## Ridgeline: accommodation with a clear boundary

Proposed plan: PM + Sales meet Carla within two business days; Engineering and the account owner assess a restricted-audience third-party streaming pilot, existing equipment and a post-game alternative. Return a written option/decision brief within five business days, targeting an agreed milestone before the board's decision. These are proposed discovery targets, not an unverified delivery promise.

Prefer existing capability over rebuilding it. Evaluate three levels: (1) a supported provider-hosted stream linked from the team's workflow, (2) an embedded/API integration if available and permitted, and (3) native streaming only if the first two leave a validated strategic gap. A linked provider pilot can test demand without creating SidelineReel's own broadcast infrastructure. No provider API, partnership, authentication compatibility or embedded-player entitlement has yet been verified.

Offer a tested partner-supported path if suitable, retain SidelineReel for trusted highlights/recaps, and agree responsibilities, support, access and commercial terms before a pilot. Assess vendor outage/fallback, export/access revocation, added data recipients and dependence as well as build cost. If no option meets the requirements, communicate that early with alternatives and escalate the commercial trade-off; do not hide it in an aspirational roadmap.

Native-streaming gate: demand across additional paying clubs; camera/network and ingest compatibility; authentication/audience rights; reliability, support and moderation readiness; concurrent-viewer load; expected delivery cost and sustainable pricing. Compare build/buy/partner and costs against probability-weighted renewal benefit. Today these inputs are unknown.

## Market and architecture: evidence boundaries

Aspen's current participation page estimates 29.4 million US youth ages 6-17 in organised sports or lessons in 2024. This indicates a sizeable adjacent audience, not SidelineReel's paying-club TAM or willingness to buy streaming. Calculate serviceable demand bottom-up: eligible clubs x validated adoption x incremental seasonal price; avoid inventing those inputs.

GameChanger already offers youth-sports livestreaming and camera-supported workflows. This supports category readiness and evaluating an existing provider, not a claim of integration compatibility. SidelineReel currently records/uploads footage and generates highlights; that alone does not prove real-time encoding, ingest, fan-out delivery or live access controls exist. Engineering must inspect the architecture and run a bounded spike.

## US privacy and product boundaries

Have privacy counsel confirm audience/age/data flows, state coverage, club/guardian permissions and provider terms. COPPA applicability is contextual: children's footage alone does not automatically trigger it when adults upload to a general-audience service. The FTC says child-directed services and information collected from children require a different analysis. Covered operators must apply the amended rule, including relevant consent, disclosure, security and retention requirements; most amendments required compliance by April 22, 2026.

Product safeguards: role- and team-scoped access, approved processing purposes, limited retention, revocable app-managed access, auditability and no face-recognition expansion. Biometrics can introduce additional state-law obligations; jersey matching is not automatically biometric identification. No public scouting stream or face-geometry matching is included in the proposed MVP. These safeguards are requirements to validate, not a declaration that the current app is legally noncompliant.

## Lean delivery and success measures

Sprint 0: reproduce the three club cases, audit a stratified sample across sports/jersey pairs, verify event definitions, baseline error/review/open rates and estimate capacity. Sprint 1: pilot a small authorised-coach review/correction flow behind a club flag. Review evidence with coaches each cycle; expand only if accuracy improves without unacceptable delay. Sprint lengths and release dates require team sizing.

Track audited wrong-player assignments per sampled published clip; wrong-child thumbnail rate; coach review time; pending/withheld coverage; and seven-day opens/shares per all eligible generated personal-reel IDs, including held/unopened IDs. Keep auto-recap metrics separate. Do not substitute a higher conditional share rate for better family outcomes.

## Core flow for the prototype

1. Coach sees the game's pending clips and roster context.
2. Coach inspects a clip, confirms/corrects the player, or withholds an uncertain clip.
3. Coach sees a consistent reel/thumbnail preview and publishes only when the identity gate passes.

Demonstrate a blocked publish, a correction such as 14/4, a safe withholding path and the resulting preview. Synthetic data and simulated processing must be labelled. This diagram specifies the flow; the working prototype is a separate Task 3 deliverable.

## References

- Product context: https://ajaia.ai/
- Market proxy: https://projectplay.org/youth-sports/facts/participation-rates/
- Existing streaming option: https://www.gc.com/app-features/live-streaming
- FTC applicability guidance: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
- COPPA amended rule: https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm
- Illinois biometric definitions: https://www.ilga.gov/documents/legislation/publicacts/103/PDF/103-0769.pdf

External sources provide context; Materials 1-5 remain the evidence for this product decision. A ranking can change when a stated assumption is disproven.
