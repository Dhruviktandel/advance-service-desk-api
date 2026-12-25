#### **[CREATE]** `DEVELOPMENT-NOTES.md`

```markdown
# Development Notes

## Step 1 — Project Setup & Architecture Decisions

- **TypeScript Configuration (`tsconfig.json`):** Enabled `"strict": true` so all variables, function parameters, and data models must be explicitly typed, eliminating silent `undefined` runtime bugs.
- **Separating `app.ts` and `server.ts`:** `app.ts` defines Express routes and middleware without opening a network port. `server.ts` starts the HTTP listener. This allows Supertest to test `app` directly in automated tests without port conflicts.
- **Environment Configuration (`src/config/env.ts`):** Centralizes `process.env` lookups with type conversion (`PORT` as `number`) and startup validation so missing secrets fail immediately at boot instead of mid-request.
```
