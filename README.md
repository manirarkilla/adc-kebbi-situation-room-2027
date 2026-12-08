# ADC Kebbi State Situation Room — 2027 General Elections

Election Monitoring, Live Collation, and Offline Polling Unit Submission Platform for **ADC Kebbi State (Official INEC Code `21`)**.

## Coverage
- **State:** Kebbi State (`21`)
- **LGAs:** 21 (`21/01` – `21/21`)
- **Wards:** 225 (`21/01/01` – `21/21/10`)
- **Polling Units:** 3,743 (`21/01/01/001` – `21/21/10/0XX`)
- **Constituencies:** 3 Senatorial Districts, 8 Federal Constituencies, and 24 State House of Assembly Constituencies
- **Accounts:** 3,993 role-scoped logins (`state.21`, Senatorial, LGA, Ward, and PU Agents) — passcode: `kebbi2027`

## Key Features
- Strict role-based dashboards (State, Senatorial District, LGA, Ward, and Polling Unit Agent)
- Constituency-scoped filtering for Governorship, Presidential, Senate, House of Reps, and State House of Assembly
- Online Polling Unit Result Entry with Form EC8A photo upload and arithmetic checks
- Structured **Offline Result Submission** portal for Polling Unit Agents (works without internet: saves to device Offline Outbox for later sync and generates one-tap 2G SMS returns)
- Coordinator **Offline & SMS Receiver** for syncing queued returns and decoding 2G SMS results
- Form EC8A Verification Queue with zoom/rotate inspection, Incident Reporting, and CSV Exports

## Running Locally
Double-click `run-localhost.bat` or open `standalone.html` directly in any browser.
