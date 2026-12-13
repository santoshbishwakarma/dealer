# Baseline and change plan
Source DealerCraft-2.0.zip, SHA256 a73bd57cd94e7ffcc8a40a254cb69e5fbdd02162498c7010f8143669dbd3558d. 33 files. Preserve the original ZIP and standalone HTML. No existing API, users, SQL store, build framework, package manager or deployment secrets to migrate. README describes the rules, assets and complete activity inventory. Blender props and bundled fonts are static resources. pack.py only builds the standalone edition.
 
## Review before implementation
index.html loads Engine → art → app → school → deal → play. app.js dispatches data-act events to the floor, setup, school, progress, rules, settings and profile dialogs. play.js grades in memory, including daily and review modes. deal.js manages placement, timers, pointer and keyboard state. school.js uses lesson indexes. Three CSS files supply mobile layouts. All three original Node suites passed. No blocking game failure reproduced in those tests.
 
* High for hosted use — a browser controls the clock, XP, answers, reset and saved history. Never use these for eligibility, rank, payments or credentials. Standalone code cannot enforce quotas.
* Shared-device privacy — dealercraft.v1 is origin-wide. Keep old saves intact, separate hosted accounts, avoid automatic import. Missing or malformed nested settings may break boot. Storage writes are synchronous and history is capped at 40, errors at 25. No cross-device reconciliation.
* Rendering uses HTML templates with interpolated local state. Do not feed those sinks network-supplied names or unrestricted JSON. Keep privileged pages isolated from generated game markup.
* Existing distribution embeds duplicate resources in the portable file. Serve separate compressed assets online. Session timers and full DOM replacement warrant low-end device testing.
* Missing functionality includes every hosted business workflow. None of this constitutes a live security assessment.
 
## Roadmap
1. Preserve portable artifact and test baseline. Add relational migrations, account lifecycle and policy checks.
2. Introduce signed billing events and locked usage accounting. Connect existing games without trusting local grading.
3. Build graded drills, call practice, Hold’em, timed assessments and revocable credentials.
4. Scope rosters, scores and communications by membership. Add operations, support and staff workflows.
5. Test independent accounts and browser breakpoints. Gate deployment on provider approval, identity, operations, privacy, curriculum and independent security review.
