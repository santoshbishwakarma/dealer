# DealerCraft 2.0 • Academy edition
**Engineering preview for isolated evaluation. Do not open paid enrollment.** See READINESS.md for coverage and outstanding work. The existing standalone simulator remains available in DealerCraft.html. Opening that file does not run the hosted academy. ORIGINAL.md documents the standalone edition.

## Start locally
Use Python 3.12 and a fresh virtual environment. Run commands from this directory. In a POSIX shell use the following commands.

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
export DEV=1
export SECRET_KEY="$(python -c 'import secrets;print(secrets.token_urlsafe(64))')"
export MFA_KEY="$(python -c 'import secrets;print(secrets.token_urlsafe(48))')"
python manage.py migrate
python manage.py runserver localhost:8000
```

Open [localhost](http://localhost:8000/), choose Start free, register with your own address and follow the verification URL printed in the terminal. In development email goes to the console. Save both keys securely outside source control and reuse them between sessions. Generating fresh keys invalidates signed data and locks out existing MFA authenticators. Without PGHOST, DEV uses local.sqlite3 for individual evaluation. Use PostgreSQL 16 for real locking and concurrent users. Never publish DEV mode.

For initial administration stop the local server, run `python manage.py bootstrap_admin your-verified-email@example.org` with your own already confirmed address, then restart it. Production requires TOTP enrollment and a new sign-in with MFA. Use /admin/ for privileged operations, /operations/ for superuser revenue summaries. Individual and staff roles are separate. Assign Django staff only narrowly scoped model permissions. Organization users never need staff privileges.

## Walkthrough
1. Open My account, set your display name and time zone. Public ranking is off by default. Try Learn → Math sprint. On-screen keypad, Backspace, Delete and Enter are supported. Complete all ten answers before submitting. Timed sets expire on the server.
2. Open Tables for the original simulator. Five starts per UTC day cover the five tables, graded table calls and Hold’em. Math and review drills are uncapped by plan. The original local progress screen is device-specific. Home displays the server's summaries. Use Learn for graded points. A daily cap of 100 XP per skill applies and implausibly fast sets earn zero.
3. In a private test instance, a superuser can set trial days on a plan. Default trials are off. Enable a trial on the Global monthly plan to test premium without a payment. The trial button appears for new subscribers. The default Asia mapping is an editable starter list. A superuser verifies billing country independently in Profiles. A change of profile name clears identity approval. Use the identity flag only after a documented manual review.
4. For a team use a separate owner account. Register in Team. A superuser must configure a genuine enterprise offer before enabling one. Choose 100, 200 or a custom seat count. Trial days allow evaluation without a charge. A seat is allocated on verified invitation acceptance, not dispatch. Use one email column with header email in UTF-8 CSV. In development, copy the invitation from the console and open it in a different browser signed in under that address. Add a department, assign the instructor and publish a program. Owner is a non-training seat. Other roles consume one each. Deactivate a member to reassign the seat.
5. Eligible exams require premium and an approved name. The seeded Dealer foundations exam is for workflow evaluation only. Review all questions, reference material and local house rules before use. An approved pass generates a QR PDF and PNGs. Verify by scanning or visiting the credential link. A superuser can revoke in Certificates. Share only with the learner's permission.

## Implementation map
* academy/settings.py and urls.py define configuration and all HTTP routes. Django templates and same-origin POST forms use session cookies, CSRF tokens and server checks. The JSON endpoints are /api/practice/ and /api/offline/.
* dist contains the original simulator with conditional hooks. templates/floor.html and static/bridge.js bind starts and finishes to the account. The original standalone artifact is unchanged. pack.py builds only the offline edition. Never deploy dist as the academy.
* core/models.py and core/migrations hold the schema. Django User, allauth EmailAddress, Authenticator and UserSession back Profile. Organization links owner, Member, Department, Invitation, Program and Assignment. A partial unique index limits each account to one active membership. Message, Audit, Practice, Completion, Exam and Attempt carry organization scope. Personal work uses null scope. Lesson IDs 1–9 correspond to the original school. Keep these stable. Grade keys stay in Attempt.items on the server. Certificate has one attempt. Profile and certificate identifiers are UUIDs.
* core/access.py, guard.py, limits.py and mfa.py handle access, security headers, rate buckets and encrypted TOTP. training.py and table.py generate and grade questions. Rank is aggregated from attempts, badges and levels are derived. credentials.py generates documents on demand from the stored record. team.py mediates staff access. views.py handles dashboards and support. admin.py registers management tools. billing.py links Plan → Subscription → Invoice with Event replay protection.
* static/ui.js and templates/sw.js implement the shared interface and public-only offline fallback. A signed-in tab queues offline multiplication answers by account and request UUID. Reconnect and return to Home to sync. The server recalculates them as unverified practice. No offline grades, certificates or billing state.
* AUDIT.md records the starting point. OPERATIONS.md explains provisioning, provider setup and recovery. READINESS.md records acceptance evidence and limitations.

## Reproduce checks
Use isolated test data, never the production connection. The PostgreSQL test role must be able to create the temporary test database. The browser test creates fresh SQLite data. Node 24 was used for legacy checks.

```sh
python -m pip install -r requirements-test.txt
python -m playwright install chromium
python manage.py check
python manage.py makemigrations --check
python manage.py test -v 2
node test.js && node session-test.js && node update-test.js
python browser_test.py
```

Set CHROME to an existing Chromium executable to skip the browser download. browser_test.py uses sandbox-disabled Chromium in a disposable local test environment and writes two temporary screenshots. Run in isolation. The benchmark command measures only local sequential views and creates a test session.
