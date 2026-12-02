# SidelineReel — Correct-player assurance

Product roadmap, specification and working prototype for the [AJAIA](https://ajaia.ai/) Product Manager assessment, prepared by Corally Into.

SidelineReel turns youth-sports game footage into each child's personal highlights and an automatic weekly team recap. This assessment prioritises the trust behind that promise: **the right child's moments must reach the right family**. Documentation connects the product decision to engineering requirements, test cases and a working demonstration.

## Start here

| Deliverable | Open |
| --- | --- |
| Working interactive prototype — Task 3 | [Launch the live demo](https://blue-hyena.github.io/SidelineReel/) |
| Roadmap and specification diagrams — Tasks 1 and 2 | [Open the diagram file](https://drive.google.com/file/d/1y27F8al8MLjLb2TUCm7I3C2BJRCdv5VV/view?usp=sharing) |
| Detailed roadmap and evidence — Task 1 | [Read the decision record](task-1-roadmap.md) |
| Detailed requirements and acceptance criteria — Task 2 | [Read the specification](task-2-spec.md) |
| Source, tests and runnable HTML | [Browse the repository](https://github.com/blue-hyena/SidelineReel) |

The diagram file contains **Task 1 — Roadmap** and **Task 2 — Spec** tabs. The diagram explains the decision and flow; the live app is the separate working Task 3 deliverable. This repository also includes readable Markdown copies of the detailed roadmap and specification.

## Task 1 — The roadmap call

### Decision and evidence

Build **correct-player assurance** first, beginning with a limited coach-review pilot. Incorrect player assignments are reported at three clubs across soccer, lacrosse and baseball, including jersey-number confusion such as 14/4 and 1/11. These examples corroborate a core-value problem; they do not establish its population frequency or prove its technical cause.

The roadmap considers all five supplied materials:

| Material | Signal | Product implication |
| --- | --- | --- |
| M1 — Ridgeline client email | Existing highlights matter to the client; its board wants livestreaming before signups in six weeks. | Clarify the underlying audience need and decision date; separate a commercial deadline from an engineering estimate. |
| M2 — Research and usage | 58% of 210 survey respondents request editing controls, but only 6% of parents opened the editor and fewer than 10% of those completed an edit. | Investigate discoverability and completion friction before expanding controls. Low completion does not prove editing is unwanted. |
| M3 — Support tickets | Cross-club wrong-player clips, plus watermark and icon issues. | Prioritise identity correctness ahead of less consequential improvements; investigate the root cause. |
| M4 — Sales escalation | Ridgeline is a $180,000-per-season account with a threatened renewal. | Provide a concrete client plan in parallel; this is material exposure, not certain lost revenue or proof of broad demand. |
| M5 — Product dashboard | 92% shared/opened excludes roughly 30% of generated reels that are never opened. | Measure the full funnel and validate notification/thumbnail explanations. |

If the dashboard figures use the same cohort, period and reel definitions, 92% × 70% implies approximately **64.4% shared/generated**, rather than 92%. This is a conditional calculation to validate, not a new confirmed baseline. M2's auto-recap Share-button metric uses a different unit/window and must remain separate.

### Ranked roadmap

1. **Correct-player assurance:** coach review, correction or withholding; consistent assignments and thumbnails; publication checks.
2. **Timely family delivery:** repair funnel measurement now, then test notification timing/preferences without accelerating delivery of incorrect reels.
3. **Reliable branded export:** reproduce and fix missing camera-roll watermarks as a bounded change, subject to effort and obligations.
4. **Editor activation:** investigate abandonment and test a smaller usability improvement before adding trimming/music controls.
5. **Native livestreaming:** defer the native build pending broader demand, viable economics, architecture and access/privacy readiness. Start partner discovery immediately in parallel.
6. **Multisport icon:** a small, reversible improvement that should not displace the priorities above.

### Ridgeline: accommodate the outcome with a practical boundary

Do not promise native streaming within six weeks without feasibility evidence. Propose a PM/Sales discovery session within two business days and an options brief within five business days, aligned with the board's actual decision date. These are proposed discovery targets, not existing delivery commitments.

Evaluate a provider-hosted stream linked from the team workflow first, an embedded/API integration second if supported and permitted, and native development only if a validated strategic gap remains. Check cameras, network conditions, audience controls, permissions, vendor terms, cost, support and outage fallback. No third-party integration or partnership is claimed to exist.

Youth-sports participation and existing streaming products indicate an adjacent audience and established category, not SidelineReel's paying-club market size or a confirmed willingness to pay. The detailed roadmap links the external sources and distinguishes market context from the supplied product evidence.

## Task 2 — The spec

### Outcome, scope and human ownership

The proposed feature lets an authorised coach inspect a suggested identity, correct it to an eligible rostered player, or withhold the clip when identity cannot be established. The intended outcome is fewer wrong-player deliveries, with sustainable review effort and acceptable delivery time.

The initial production pilot covers selected clubs/games, review decisions, verified-only derivatives and publication checks. All newly generated pilot clips enter review initially; this is a bounded learning approach, not a permanent requirement for manual review of every clip at scale. Parent reports and containment are part of the production specification but are not implemented in this demo.

Native livestreaming, facial recognition, model training, advanced editing/music, icon changes and notification-window optimisation are outside this feature's scope. The model suggests; the coach makes the identity decision. Privacy and engineering owners must validate the real data flows, applicable requirements and technical dependencies before a pilot.

### Core rules and testable behaviour

- Use team/game-scoped immutable player IDs and roster versions; jersey numbers are evidence rather than global identity keys.
- Start every new pilot clip as **pending**. A coach can **verify/correct** it or **withhold** it with a reason.
- A correction updates which player's personal reel includes the clip. The preview thumbnail comes from an included verified clip.
- Withheld clips stay out of personal-reel previews and thumbnails. Production must apply the same rule to recap, export and sharing derivatives.
- Require current review decisions, at least one verified clip and passing access/policy checks before publication. Resolve pending clips or explicitly withhold them.
- Reject stale roster decisions and invalid or ambiguous target players. Retrying the same logical action must not duplicate its effects.
- Retain the selected player after a failed save so the coach can retry.

The [full specification](task-2-spec.md) includes AC1–AC10 covering authorisation, identity, safe defaults, derivative invalidation, publication, retry, concurrency, atomicity, containment, audit and accessibility. Those production acceptance criteria are broader than this prototype's implementation.

### Two principal failure modes

| Failure | What would detect it | Response |
| --- | --- | --- |
| A verified clip or cached thumbnail still identifies the wrong child. | Jersey regression cases, roster/derivative tests, sampled post-publication audits and parent reports. | Quarantine affected content, halt affected automated distribution and require fresh review; investigate exposure. |
| Review backlogs prevent timely delivery to families. | Pending age, review time, publication latency and held/generated coverage. | Route to an authorised backup reviewer or omit unresolved clips with clear status; never bypass identity checks to clear the queue. |

Measure accuracy, review burden, delivery coverage and full-funnel outcomes together. Pilot targets require baselines and team agreement; the demo does not demonstrate a measured reduction in real-world errors.

## Task 3 — Working prototype

### Three-step flow

1. **Review queue:** see three synthetic highlights, their proposed players and pending/verified/withheld counts.
2. **Resolve identity:** inspect an illustrated source frame, select a rostered player and confirm/correct, or withhold with a reason.
3. **Preview and publish:** inspect only current verified personal reels, check the publication gate and simulate publication.

The app uses **fictional players and synthetic illustrated frames only**. The play control animates an illustration; it does not analyse or play real game footage. Publishing prepares a simulated result and sends no notifications. No account, API key, paid service or real child data is required.

### Two-minute walkthrough

1. Start with **Preview publication**. Three unresolved clips block publishing.
2. Return to the queue and review **08:24**. The suggestion is Avery #14, but the illustrated source shows #4. Select **#4 — Morgan M.** and save the correction.
3. Review **17:10**. Correct Quinn #1 to **#11 — Jordan J.**.
4. Review **26:42**. The jersey is obscured. Choose **Cannot verify? Withhold clip**, select **Jersey / identity is unclear**, then withhold it.
5. Open the preview. Only Morgan and Jordan have reels, their thumbnails use the verified clips, and the uncertain clip is excluded.
6. Choose **Publish verified reels**. The confirmation explicitly states that no real messages were sent.
7. Use **Reset demo** to restore the three original examples.

### Failure scenarios to try

Expand **Demo checks & failure scenarios**:

- **Fail next save:** the next save fails before changing saved state. The choice remains available for retry.
- **Simulate roster change:** increments the roster version and invalidates current verified assignments. A review already open against the old version must reload before saving.
- **Block sharing policy:** disables publication even after the clips are resolved. Restore the policy to continue.
- Withholding without a reason fails validation.
- Withholding all three clips leaves no verified reel to publish.
- Revisit a reviewed clip to change its assignment; this invalidates the previous simulated publication.

Decisions and the demo review record persist in local browser storage when available. Reset affects this demo only. If storage is unavailable, the app retains changes for the current session.

### Run locally or offline

The [live demo](https://blue-hyena.github.io/SidelineReel/) is the quickest way to review the prototype. Alternatively, download the repository ZIP, extract it and open **index.html** in a modern browser. The HTML is self-contained, with no external asset dependencies or package installation.

Optional local server, from the repository directory:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/`. The app itself does not require the server.

### Implementation and validation

| File | Purpose |
| --- | --- |
| `index.html` | Standalone app with inline styles, synthetic SVG frames, interaction code and embedded domain rules. |
| `review-core.cjs` | Shared review-state, assignment, preview and publication rules. |
| `review-core.test.cjs` | Fifteen automated domain tests. |
| `build.mjs` | Re-embeds the shared core into the HTML after core changes. |
| `task-1-roadmap.md` | Detailed evidence, ranked roadmap, client plan and research references. |
| `task-2-spec.md` | Detailed production scope, state rules, AC1–AC10, failure detection and rollout boundaries. |

To change the domain rules, edit `review-core.cjs`, run the tests, then regenerate the embedded version:

```sh
node --test review-core.test.cjs
node build.mjs
```

The 15 tests cover initial publication blocking; 14/4 and 1/11 corrections; withholding exclusion and required reasons; all-withheld behaviour; simulated role/team restrictions; invalid/cross-team targets; duplicate same-team jersey ambiguity; stale versions; idempotent action retries; successful publication; roster invalidation; policy blocking; and changes after publication.

Browser verification covered the main correction/withholding/publication flow, failed-save recovery, missing-reason errors, policy blocking, stale roster rejection, verified-only previews, hosted interaction and horizontal fit at desktop/mobile widths. These checks validate the demonstrated flow, not the entire production specification or real model accuracy.

### Prototype and production boundaries

| Demonstrated here | Still required for production |
| --- | --- |
| Illustrated frames and preloaded suggestions | Actual protected video playback/processing and validated identification quality |
| Simulated coach actor and team checks | Server-enforced authentication and authorisation |
| Browser-local decisions and review record | Durable storage, multi-user concurrency and tamper-resistant audit records |
| Local verified-only previews | Consistent rebuild/invalidation across real reels, recap, thumbnails, exports and caches |
| Version and policy simulations | Real roster/policy integration and applicable rights/consent validation |
| Simulated publish result | Atomic publication, protected sharing, notification jobs and retry controls |
| Review/correct/withhold flow | Parent report/quarantine, revocation, support handling and monitoring |

Browser-side checks are not production security or proof of legal compliance. A coach can still make a mistake; review quality requires independent evaluation. US privacy applicability depends on audience, ages, collection and processing flows, jurisdiction and vendor arrangements; the detailed roadmap treats these as requirements to validate rather than declaring current compliance or noncompliance.

## Assessment context

This prototype supports the roadmap decision instead of treating feature breadth as success. The intended value is dependable family highlights, supported by a small pilot, testable rules, measured outcomes and a concrete commercial response to Ridgeline. AI assisted analysis, documentation, implementation and testing; the final product trade-offs remain the candidate's responsibility.
