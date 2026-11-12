# CyberQuest

CyberQuest is an owner-only, offline-first Security+ study app. The hosted access policy controls online entry. The service worker caches the shell, question data and lab modules in a browser profile after the first authenticated load. Study records stay in local browser storage. The site has no analytics, external assets, server-side progress store, or sync endpoint.

## Open the private app

[Launch CyberQuest](https://cyberquest-sy0-701.convivialheath.chatgpt.site) and sign in with the ChatGPT account that owns the deployment. On the first online launch, wait for **Offline ready**. On iPhone, use Safari’s Share menu to add it to the Home Screen, then open it online from the new icon and wait for **Offline ready** there.

This private repository holds the CyberQuest SY0-701 source code and tests. The hosted app is released separately. Keep progress exports and personal study files outside the repository.

## Run and verify locally

From the repository root, run `py -m http.server 8080 --directory dist` on Windows or `python3 -m http.server 8080 --directory dist` on macOS/Linux. Open [http://localhost:8080](http://localhost:8080). Localhost allows service worker registration. To verify offline, wait for **Offline ready**, stop the server, and reload. Start it again to make code changes. For an app update, increment the shell cache key in `dist/sw.js` and keep the full dependency list in sync.

With Node.js installed, run `node --test checks/*.test.mjs` to verify scoring, backup migration, lab validation, and cache behavior.

## Expand SY0-701 coverage

- Use the official objective document linked from the in-app Progress screen. Make a subtopic matrix with objective ID, brief, questions, lab checks and review status. Map each new question to the smallest relevant subtopic.
- Keep published IDs stable for wording fixes that preserve what an item measures. Assign a new ID when testing a materially different concept. Add explanations and distractors grounded in likely learner mistakes. Add unseen exam questions to a separate pool before interpreting results as independent attempts.
- Keep diagnostic IDs distinct from practice and exams. Use a new diagnostic version if the item set changes meaningfully. Add deterministic lab scenarios, each with at least one permitted and one rejected outcome where applicable.
- Test domain quotas, question IDs, scoring, offline caching and saved-progress compatibility before deploying. Current coverage reaches every numbered objective, with uneven depth across the individual bullets. Current exams use raw scores, the practice bank and no integrated performance-based items.

## Migrate a future exam

1. Use the released official objective blueprint to create a new catalog keyed by exam code. Keep the current SY0-701 catalog and version metadata available alongside it.
2. Namespace progress by exam code before enabling an exam selector. Import legacy v0.3 Academy backups into the SY0-701 namespace using matching question IDs. Preserve v3 histories, assessments and lab records under SY0-701.
3. Build a reviewed old-to-new objective crosswalk. Re-tag a question only after checking the new objective and updating its rationale where needed. Preserve historical outcomes with their source exam and content release. Use a fresh diagnostic to measure the new exam's objectives.
4. Explicitly migrate the stored schema and backup envelope if either changes. Preserve compatible item histories and archived scores, and retire in-progress assessments when their question definitions or scoring rules change. Keep fixture backups for previous versions in verification.
5. Add the new blueprint's domain weights, exam settings and separate content. Update the cache and run both catalogs through the same test suite before deployment.

## Earlier progress

The import flow accepts the v0.3 Academy's v2 JSON export. It carries forward matching question histories. The previous simulation scores, assessment summaries and original campaign progress use different formats and remain in the original backup. Keep a copy if you need those records.
