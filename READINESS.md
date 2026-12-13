# DealerCraft 2.0 • Acceptance report
**Decision — isolated evaluation only. No public launch or real charges.** The archive contains a working hosted application and the original portable build. The entire commercial specification remains open. Evidence is local, with no production access, live customer data, transactions or external email delivery. See AUDIT.md, TESTS.txt, README.md and OPERATIONS.md.

## Status by capability
COMPLETED AND TESTED applies only to the stated scope. It does not establish certification, production safety or coverage of every edge case.

| Capability | Status | Evidence or remaining work |
|---|---|---|
| Upgraded source and original simulator | COMPLETED AND TESTED | Original portable HTML preserved, three Node suites passed and hosted Blackjack started and ended in Chromium. |
| Architecture, PostgreSQL schema and migrations | COMPLETED AND TESTED | Six app migrations on PostgreSQL 16.2, no pending model changes. Schema snapshot included. No legacy database existed. |
| Registration, confirmation, email login, reset | COMPLETED AND TESTED | Local mail backend used through confirmation and new password. |
| External SMTP delivery and sender verification | REQUIRES EXTERNAL CONFIGURATION | Confirm domain, SMTP sender and inbox delivery. |
| Google OAuth | REQUIRES EXTERNAL CONFIGURATION | Redirect, state and PKCE tested. Callback and identity linking require Google credentials. |
| Profiles, pictures, login history, session revocation, account settings | IMPLEMENTED BUT NOT FULLY TESTED | Account pages rendered. Review upload and session lifecycle on real devices. |
| MFA and admin authorization | COMPLETED AND TESTED | Staff redirect, encrypted secret, TOTP challenge and staff routes exercised. Recovery paths still need operator rehearsal. |
| Individual pricing and free limits | COMPLETED AND TESTED | Five shared table starts, math beyond quota, premium access, NP and US rates, 1/3/6/12-month prices and trial expiry tested. |
| Country verification and currencies | IMPLEMENTED BUT NOT FULLY TESTED | Manual country approval, starter country mapping, two-decimal currencies only. Billing address is a cross-check. |
| Automatic renewal, grace period, cancellation, expiry and invoice state | IMPLEMENTED BUT NOT FULLY TESTED | Local transitions, signature failure and replay checks passed. No real provider lifecycle. |
| International checkout, customer portal, coupon redemption, payment methods | REQUIRES EXTERNAL CONFIGURATION | Conditional Stripe adapter. Configure test catalog, approved legal entity, webhook, taxes and portal. |
| Merchant eligibility | BLOCKED WITH REASON | Entity country and underwriting unconfirmed. No Nepal merchant activation assumed. |
| Custom durations, annual discounts and enterprise prices | IMPLEMENTED BUT NOT FULLY TESTED | Whole-month offers and editable totals. Provider interval limits apply. No enterprise prices invented. |
| Automated plan swaps, seat expansion, refunds and disputes | NOT IMPLEMENTED | Operator reconciliation required. Do not enable portal price swapping. |
| B2B 100, 200 and custom seats | IMPLEMENTED BUT NOT FULLY TESTED | 100/200 definitions disabled pending quotes. Generic seat enforcement tested with small caps. No scale or live contract tests. |
| Verified invitation, reuse prevention, allocation and deactivation | COMPLETED AND TESTED | Two-account acceptance, token reuse rejection, full seats and release tested. |
| Registration, logos, departments, CSV invitations, reassignment | IMPLEMENTED BUT NOT FULLY TESTED | Basic registration tested. CSV delivery and re-enrollment need staged tests. |
| Team, student and instructor dashboards | IMPLEMENTED BUT NOT FULLY TESTED | Scoped roster, assignments, student lookup, completion, accuracy, hours, best scores and CSV/PDF outputs. No predictive readiness or comprehensive trend analysis. |
| Program builder, assignment and feedback | IMPLEMENTED BUT NOT FULLY TESTED | Program assigned successfully. Practice tasks and feedback are messages. Scheduled organization exams open academy-wide. |
| Free mathematics | COMPLETED AND TESTED | All 13 menu choices start. Numeric grading and a mobile ten-question set tested. Includes division, chip and payout drills. |
| Casino School, game rules and progressive lessons | IMPLEMENTED BUT NOT FULLY TESTED | Nine legacy lessons plus 21 new scenarios over four levels. Limited curriculum depth, no strict prerequisites. |
| Announcement training | IMPLEMENTED BUT NOT FULLY TESTED | Thirteen categories represented across games. Call completion checked. Examples and pronunciation cues need venue review. No per-game full matrix. |
| Speech, recording and instructor assessment | IMPLEMENTED BUT NOT FULLY TESTED | Browser speech and temporary local playback depend on device support. Instructor feedback is manual. No speech scoring or recording submissions. |
| Hold’em, Blackjack, Baccarat, Roulette, Poker and Dragon Tiger | COMPLETED AND TESTED | Graded sets for all six. Hold’em evaluates the best five-card category across streets. Legacy rules and placement suites pass. |
| Full Hold’em procedural and decision curriculum | NOT IMPLEMENTED | Recognition and classification practice only. No complete betting-round simulator. |
| Exam engine | COMPLETED AND TESTED | Eligibility, schedule gate, expiry, score rejection, grading, attempt caps and passing tested. Seven starter banks. |
| Instructor exams and advanced assessment integrity | IMPLEMENTED BUT NOT FULLY TESTED | Random order, restricted authoring and server deadlines. Small banks, no proctoring or collusion detection. Exam scoring is not professional validation. |
| Training certificates, verification, QR and downloads | COMPLETED AND TESTED | Issuance, public lookup, QR decoding to the expected URL, PDF, PNG, owner checks and revoked state tested. |
| Certificate revocation workflow, achievement designs and sharing | IMPLEMENTED BUT NOT FULLY TESTED | Admin reason and audit trail, three color variants, copy, social links and device sharing. Verify rendering for non-Latin names and external sharing. |
| Global and private rankings | IMPLEMENTED BUT NOT FULLY TESTED | Opt-in, account isolation and unassigned instructor restrictions tested. Top 100, skill, rolling 7/30-day windows, private filters. No rank photos or complete bot protection. |
| XP, streaks, badges and personal bests | IMPLEMENTED BUT NOT FULLY TESTED | Graded daily cap, single-finalization, practice streaks, derived level and starter milestones. Simulator XP remains separate. |
| Weekly/monthly challenge system, login streaks, badge collection | NOT IMPLEMENTED | Rolling rankings are available. Daily mode generates fresh mixed questions. |
| Super Admin and platform staff | IMPLEMENTED BUT NOT FULLY TESTED | Django admin, groups, content, accounts, suspensions, plans, audits and tickets. Enterprise directory mostly read-only. Review staff privileges before launch. |
| Revenue analytics | IMPLEMENTED BUT NOT FULLY TESTED | Regional and plan list-price MRR/ARR estimates, subscription and overdue counts. |
| Churn, funnel conversion and reconciled accounting | NOT IMPLEMENTED | No cohort tracking or complete financial ledger. |
| Messages, announcements and reminders | IMPLEMENTED BUT NOT FULLY TESTED | Scoped messages, billing notices and hourly opt-in email job. Reminder deduplication tested. No reliable delivery queue. |
| Mobile interface and keypad | COMPLETED AND TESTED | Chromium at four widths. Primary controls visible and no horizontal page overflow on checked routes. |
| PWA and offline drills | IMPLEMENTED BUT NOT FULLY TESTED | Browser offline fallback and authenticated reconnection passed. Only multiplication and a reference lesson are cached. Verify installation on physical devices. |
| Accessibility, themes and localization | IMPLEMENTED BUT NOT FULLY TESTED | Keyboard and labeled controls, academy light/dark and time zones. Original simulator dark. English only. No formal WCAG review. |
| Support, attachments, assignment, replies and internal notes | IMPLEMENTED BUT NOT FULLY TESTED | Ticket isolation and private notes checked. Image-only attachments. Single current reply, no threaded case history. |
| Policies, privacy export and deletion requests | IMPLEMENTED BUT NOT FULLY TESTED | Editable drafts, opt-in ranking and email, JSON learning export and review tickets. Export is not a full data-subject response. |
| Legal approval, automatic erasure, retention automation, consent platform | NOT IMPLEMENTED | No legal opinion or compliance claim. No third-party analytics installed. |
| Application security review and tenant isolation | IMPLEMENTED BUT NOT FULLY TESTED | Selected functional authorization, CSRF, rate, integrity, MFA and signature checks. See below. |
| Database row-level security, exhaustive testing and independent assessment | NOT IMPLEMENTED | Isolation is application-enforced. No independent penetration test, full dependency assessment or high-concurrency proof. |
| Automated tests, install and deployment instructions | COMPLETED AND TESTED | Node, Django/PostgreSQL and Chromium evidence included. Service templates have not been installed on a host. |
| Backup and recovery utilities | COMPLETED AND TESTED | Checksum-verified dump restored to a fresh database with 30 lessons and no real user data. |
| Production hosting, DNS, TLS, backup schedule, monitoring and off-site replication | REQUIRES EXTERNAL CONFIGURATION | Sample Caddy, systemd and cron files. No host access, alerts or live deployment. |
| Commercial launch | BLOCKED WITH REASON | Outstanding payment approval, privacy, content, security, operations, device and scale acceptance. |

## Security and reliability review
* Server routes derive the user and current organization from the session. Student lookup, assignments and exports use scoped querysets. Membership changes lock the organization. User locks serialize quota and grading mutations. Negative tests covered other users' attempts, another academy, unassigned students, reports and messages. Database policies and concurrent stress tests are still needed. One account has one active organization. Personal history and rankings use separate scope. A former context's data remains stored but may no longer appear on Home.
* ORM queries and escaped Django templates limit injection risk. Reviewed image uploads are bounded and re-encoded. CSRF middleware protects client changes. Stripe requires signed raw requests and provider retrieval. Session cookies are secure in production. TOTP uses a separate encryption key. Staff must present MFA in production. Two HSTS warnings remain intentionally open pending domain-wide approval. Add trusted client IP handling and shared throttling at the edge before scaling. Review privilege changes, invitation logs, active sessions and lost-factor recovery.
* The portable simulator and shipped JavaScript can run independently. Only hosted reservations, ranked attempts and official records enforce server policy. A start consumes quota even if abandoned. Legacy local history is capped and unverified. No imports of local scores. Local preferences, device history and short-lived offline queues can remain on shared devices. Treat offline submissions as practice only. Browser storage cannot establish identity or fair competition.
* Small question banks can be memorized. Replace example material before issuing real training credentials. A certificate link discloses the approved name, score and course. Its unguessable URL is a shareable bearer reference. Revocation changes the online record only. Establish consent, verification, correction and deletion processes before issuing.
* A per-account POST throttle and XP cap reduce abuse but cannot detect all automation. Photo validation, CSRF, billing, access control and quota tests are not an exhaustive security audit. Simulator rendering uses dynamic HTML. Review untrusted input boundaries, nested local settings and the static distribution before public deployment. Use separate staging and operator accounts.
* Results are from local sequential requests on a small test database. No throughput promise. Roster, ranking and export paths need pagination and load verification. Totals displayed in recent history are capped. Add durable queues, event reconciliation, identity review records, scoped backups and independent recovery testing before onboarding real organizations.

## Next verified checkpoint
Start with the supplied migrations and test suite. Prioritize merchant eligibility and sandbox reconciliation, then tenant defense in depth, concurrency and data lifecycle, then validated teaching content, internationalization and physical-device accessibility. Release only after the resulting acceptance gaps are closed.
