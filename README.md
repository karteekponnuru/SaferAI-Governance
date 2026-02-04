# SaferAI Governance Portal

Lightweight internal web app for Amazon SWAT governance workflows. Built with Next.js (App Router) + TypeScript and a file-backed JSON datastore for local development.

## Run
1. Install deps: `npm install`
2. Start dev server: `npm run dev`
3. Visit: `http://localhost:3000`

### Repository Provider
Use `REPO_PROVIDER` to select storage:
- `local` (default) uses `data/db.json`
- `dynamo` uses the DynamoDB skeleton in `src/lib/repo.dynamo.ts`

See `.env.example` for a starting point.

### Verification Mode
Use `VERIFICATION_MODE` to control verification behavior:
- `stub` (default) uses the local string checks
- `saferai` placeholder for future re-run
- `bedrock` placeholder for future reasoning step

## Seed Data
Seed or reset local data with:

```bash
curl -X POST http://localhost:3000/api/requests/seed
```

The data file lives at `data/db.json`.

## Role Simulation (Mock Auth)
Role is inferred from the `x-user-role` header when provided.

Examples:

```bash
curl -H "x-user-role: SWAT" http://localhost:3000/api/requests
curl -H "x-user-role: DEV" -H "x-user-email: dev@amazon.com" \
  -X POST http://localhost:3000/api/requests/REQ-1001/submissions \
  -H "Content-Type: application/json" \
  -d '{"updatedPromptText":"Added FIX-PROMPT-003"}'
```

Defaults (local dev):
- `/swat/*` and SWAT decision API default to SWAT
- `/verify/*` and verification APIs default to DEV

## Tech Notes
- Inline styling only (no Tailwind).
- S3 artifacts are stored as URIs only; no prompt/code stored in DB except local dev submission text.

## AWS Integration TODOs
- DynamoDB: implement `Repository` interface in `src/lib/repo.ts` to swap out the file-backed store.
- DynamoDB skeleton: `src/lib/repo.dynamo.ts` shows the method stubs and mapping points.
- Notifications: placeholder for SES/Slack in API handlers where status changes are persisted.
- Bedrock verification: replace `runStubVerification` in `src/lib/verification.ts` with real model checks.
- API Gateway/Lambda: Next.js route handlers can be migrated to Lambda with minimal refactors.

## Project Structure
- UI pages: `src/app/*`
- API routes: `src/app/api/*`
- Shared types: `src/lib/types.ts`
- Local datastore: `data/db.json`
