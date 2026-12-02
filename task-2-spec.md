# Task 2. The spec

## Feature and intended outcome

**Correct-player assurance: coach review, correction and safe publication.** As an authorised coach, I can verify which rostered child a clip belongs to, correct it or withhold it, so the correct child's clips and thumbnail reach the authorised family.

Reduce wrong-player publication and wrong-child thumbnails without creating unsustainable coach work or hiding reduced delivery coverage. Baselines are unknown. Proposed pilot targets: zero known wrong-player cases in the reviewed release set; all published clips pass the gate; median review time at most five minutes per team/game. The time target is a hypothesis to validate, and zero observed errors is not proof of zero population risk.

## In scope

- Feature-flagged pilot on selected clubs/games, with all newly generated pilot clips entering a review queue. Do not assume model confidence scores exist.
- Authorised coach sees clip playback/keyframes, proposed player and the game-specific roster. Confirm, correct to an eligible player, or withhold with a reason.
- Revalidate affected personal reels, thumbnails and relevant weekly recap derivatives after changes. Preserve existing distribution permissions and require approved processing/sharing policy checks.
- Gate new publication, notifications and app-managed sharing of affected derivatives; record decisions and version changes. Parent-reported wrong-player content is quarantined for authorised review.
- Targeted regression cases for 14/4, 1/11 and swapped digits across soccer, lacrosse and baseball.

## Out of scope

Native livestreaming; public scouting access; face recognition; training a new identification model; advanced editing/music; app-icon redesign; watermark fixes; notification-window optimisation; replacing authentication or building a new consent platform. Reuse existing services only after validating their suitability. A full historical backfill is separate; a reported published error still requires containment.

## Roles and human decisions

Coach: review/correct/withhold only within their authorised team/game. Parent: view/report content already permitted for their household, without browsing or choosing unrelated children's identities. Support: triage reports and route review; no identity override by default. PM + Engineering: agree pilot scope and release evidence. Privacy owner: approve applicable data-processing, rights and access requirements before pilot.

The model proposes; a coach verifies identity in this initial pilot. Ambiguous footage is withheld, never forced to a guessed child. Reassess review coverage only after audited evidence supports a safer automated policy.

## Data and state rules

Use immutable player_id with club_id, team_id, game_id and roster_version; jersey text is evidence, not a global identity key. Retain meaningful jersey distinctions; reject missing/duplicate mappings and flag ambiguous normalisation rather than silently merging values.

Clip states: pending -> verified or withheld. A relevant roster/mapping change returns affected verified clips to pending. Reels move draft -> ready -> published only when every included clip is verified against the current version and permissions/policy checks pass. Withheld clips are excluded from derivatives. With zero verified clips, show a no-reel result and send no reel notification.

Production must enforce these rules server-side; a browser-only prototype demonstrates behaviour, not backend security or live video analysis.

## Testable acceptance criteria

- **AC1 — Authorisation:** given a parent, unauthorised coach or another team's ID, review/mutation requests return a denial and reveal no other roster/video. An authorised coach can access only their permitted game.
- **AC2 — Identity:** given 14/4, 1/11, 12/21 or duplicate jerseys in another team, selecting a child resolves the scoped player_id. Missing/ambiguous same-team mappings block confirmation with an actionable error.
- **AC3 — Safe default:** every new pilot clip begins pending; pending/withheld clips cannot enter a published reel, thumbnail, recap or share asset. An uncertain clip can be withheld without selecting a player.
- **AC4 — Correct:** changing a clip's player invalidates affected old derivatives and returns them to draft/rebuild. The updated preview shows only clips assigned to its selected child, with a thumbnail from a verified included clip.
- **AC5 — Publish:** publishing is disabled until all included clips are verified and current access/policy checks pass. With unresolved clips, the coach must resolve or explicitly withhold them. Zero verified clips produces no empty reel or notification.
- **AC6 — Retry:** a failed save retains the local choice and shows retry. Retrying the same action does not duplicate the correction, reel or notification. Show success only after confirmed persistence.
- **AC7 — Concurrency:** if another review or roster update changes the version, reject stale save/publish, reload current context and require re-review. Never overwrite a newer decision silently.
- **AC8 — Atomicity:** a publish/rebuild failure leaves the affected version unpublished and sends no success notification. Production publication uses an idempotent job/outbox or equivalent validated mechanism.
- **AC9 — Containment:** a permitted parent report quarantines the reported clip and invalidates affected app-managed derivatives/links pending review. Previously downloaded/external copies cannot be guaranteed recalled; Support assesses and communicates residual exposure.
- **AC10 — Audit and accessibility:** each successful action records actor, time, opaque entity IDs, before/after state, reason and version. Controls support keyboard use, visible focus, labelled inputs and errors that do not rely only on colour. Analytics contain no raw footage or child names.

## Failure 1: verified content still belongs to the wrong child

Cause: a convincing suggestion biases the coach, or a stale roster/cached thumbnail survives a correction. Catch with the named jersey regression fixtures, roster-version/cache-invalidation tests, sampled post-publication audits and parent reports. Monitor mismatches by club/sport/jersey pattern. On a confirmed wrong-player event, quarantine affected content, stop that pilot's automated distribution, investigate and require fresh review; escalate potential unauthorised exposure. A review gate reduces risk but does not establish identity infallibly.

## Failure 2: review backlog prevents families receiving reels

Cause: too many clips, unclear ownership or coach unavailability. Catch using pending age, review time, publish latency and held/generated coverage, plus seven-day opens over all eligible generated reel IDs. Alert the responsible coach/support owner before the planned send window. Offer an authorised backup reviewer or omit unresolved clips with clear status; never bypass identity checks to clear the queue. Pause expansion if the proposed review-time target or agreed delivery guardrails fail.

## Measurement and release plan

Instrument clip_reviewed, identity_changed, clip_withheld, identity_reported, reel_published, reel_opened and reel_shared with stable opaque IDs and versions. Count each personal reel once across revisions; include held/unopened generated reels in coverage/open/share denominators. Report weekly auto-recaps separately. Audit event definitions before comparing against the conditional 92% figure.

Before pilot: Engineering confirms source footage/keyframes, roster IDs/versioning, review permissions, derivative rebuild/cache invalidation, sharing revocation and event availability; privacy owner confirms applicable rights/policy. Use a short technical spike where capability is unknown. Do not claim the current architecture already supports these functions.

Definition of ready: named owner, validated scope, agreed fields/states, sized dependencies and test fixtures. Definition of done: AC1-AC10 pass, cross-sport regression coverage, audited pilot outcomes, workload/delivery review, support runbook and rollback/containment exercise. Start small, inspect with coaches each iteration, and expand behind a feature flag only after evidence review.

Feature rollback disables new pilot enrolment and returns to a safe hold/review path; it must not restore known-wrong content or bypass review to preserve volume. Product targets, staffing and dates are agreed with the team rather than presented as existing commitments.

## Prototype demonstration boundary

Three steps: review queue -> inspect/confirm/correct/withhold -> consistent preview and gated publish. Use fictional players and synthetic clip frames. Demonstrate blocked publication, correction, withholding, reset and final publication; disclose simulated processing. Production authentication, notifications, revocation, concurrency and persistence require separate engineering implementation and tests.
