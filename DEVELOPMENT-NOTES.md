#### **[CREATE]** `DEVELOPMENT-NOTES.md`

```markdown
# Development Notes

## Step 1 — Project Setup & Architecture Decisions

- **TypeScript Configuration (`tsconfig.json`):** Enabled `"strict": true` so all variables, function parameters, and data models must be explicitly typed, eliminating silent `undefined` runtime bugs.
- **Separating `app.ts` and `server.ts`:** `app.ts` defines Express routes and middleware without opening a network port. `server.ts` starts the HTTP listener. This allows Supertest to test `app` directly in automated tests without port conflicts.
- **Environment Configuration (`src/config/env.ts`):** Centralizes `process.env` lookups with type conversion (`PORT` as `number`) and startup validation so missing secrets fail immediately at boot instead of mid-request.
```

## Step 2 — Core Error Handling, Response Format & Logger

- **`AppError` (`src/utils/AppError.ts`):** Extends JavaScript's `Error` class to attach an HTTP `statusCode` (`400`, `401`, `403`, `404`) to operational errors.
- **`asyncHandler` (`src/utils/asyncHandler.ts`):** Wraps async controllers in a `try/catch` block and passes any error to `next(error)` so Express never crashes on rejected promises.
- **`sendSuccess` (`src/utils/response.ts`):** Standardizes all successful responses to `{ success: true, message, data?, meta? }`.
- **`notFoundHandler` & `errorHandler` (`src/middleware/errorHandler.ts`):** Catches unknown routes (`404`), malformed JSON (`400`), and `AppError` instances centrally without exposing stack traces to clients.

## Step 3 — TypeScript Data Models & In-Memory Store

- **Strict Entity Models (`src/types/models.types.ts`):** Defined interfaces for `User`, `Category`, `Ticket`, `Comment`, and `TicketHistory` with union types for `UserRole`, `TicketStatus`, and `TicketPriority` to prevent invalid state strings at compile time.
- **`SafeUser` Utility Type (`Omit<User, "password">`):** Separates internal user records from API response objects so passwords are never exposed.
- **In-Memory Store (`src/data/store.ts`):** Stores live entity arrays cloned from immutable seed templates, alongside `toSafeUser()` and `resetStore()` helpers so services remain decoupled from storage and can later migrate cleanly to MongoDB.
