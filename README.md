# SidelineReel — Right-player review

Working prototype for the [AJAIA](https://ajaia.ai/) Product Manager assessment. The core flow gives a coach a way to review an AI suggestion, correct the player or withhold the clip, then inspect verified personal reels before simulated publication.

## Run

Open `index.html` directly in a modern browser. It is self-contained: no installation, account, API key, server, network access or paid service is needed. Download the repository ZIP and extract it first if viewing source on GitHub.

The app uses fictional players and synthetic illustrated frames. “Play synthetic clip” animates the illustration; this prototype does not process or play real game footage. Publishing is simulated and sends no messages. Decisions persist in this browser's local storage. **Reset demo** restores the initial three examples.

## Two-minute demo

1. Open **Preview publication** first: three unresolved clips block publishing.
2. Review **08:24**. The suggestion is Avery #14; the source illustration shows #4. Select **#4 Morgan M.** and save the correction.
3. Review **17:10**. Correct Quinn #1 to **#11 Jordan J.**.
4. Review **26:42**. The jersey is obscured. Choose **Cannot verify? Withhold clip**, select a reason, then withhold it.
5. Preview: only Morgan and Jordan have reels. Their thumbnails come from their verified clips; the uncertain clip is excluded. **Publish verified reels** shows a simulated success.

## Failure demonstrations

Expand **Demo checks & failure scenarios**:

- **Fail next save**: the next save fails without changing the saved decision; the selection remains available for retry.
- **Simulate roster change**: increments the roster version and invalidates existing verified assignments. If a review screen was already open, saving requires reloading the current roster.
- **Block sharing policy**: disables publication even after every clip is resolved. Restore it to continue.
- Withholding without a reason fails validation. Withholding every clip leaves no verified reel to publish.
- Revisit a clip to change an earlier decision; publication is invalidated until the current state is checked again.

## Validation

Run the 15 domain tests with Node.js:

```sh
node --test review-core.test.cjs
```

They cover number mix-ups, withheld-clip exclusion, required reasons, simulated role/team restrictions, invalid and duplicate jersey mappings, stale roster decisions, idempotent retry, publication readiness, policy blocking and changing a published assignment.

Browser walkthrough also checked correction and save retry, required withholding reasons, verified-only previews, blocked publication, successful simulated publication, roster invalidation and mobile horizontal fit.

## Files

- `index.html`: standalone working app, including the embedded review logic.
- `review-core.cjs`: review and publication rules, shared by the tests and embedded app.
- `review-core.test.cjs`: automated tests.
- `build.mjs`: re-embeds the core into the HTML after changes (`node build.mjs`).

## Product boundary

This demonstrates the top roadmap item: correct-player assurance before family distribution. It is a coach-review pilot, not a claim that every clip should always require manual review at scale. Review burden, correction quality and reel delivery delay must be measured before expanding it.

Production video analysis, server authentication/authorisation, genuine consent/audience enforcement, protected media delivery, durable audit storage, derivative regeneration, notification scheduling, monitoring and third-party livestreaming are outside this prototype. The browser-side actor and policy checks are simulations, not security or legal controls. The synthetic examples demonstrate interaction and decision rules; they do not establish model accuracy or production readiness.

[Roadmap and specification boards](https://drive.google.com/file/d/1y27F8al8MLjLb2TUCm7I3C2BJRCdv5VV/view?usp=sharing)
