# Development Notes

## Foundation

- TypeScript and Express project structure is in place.
- Shared request logging, response helpers, `AppError`, `asyncHandler`, and central error handling are in place.
- MongoDB Atlas connection through Prisma 6.19.3 was confirmed.
- The service desk schema has six models: `User`, `Category`, `Ticket`, `Comment`, `TicketHistory`, and `RevokedToken`.
- Main records use ObjectId references. Tickets support assignment and status history; comments include internal visibility.
- The old in-memory store and TypeScript entity types were removed.
- Seed data was added to Atlas: 3 users, 3 categories, 1 ticket, 1 comment, and 1 history record.

## Module 1: Authentication

### Step 1 — Install validation and JWT dependencies — Complete

- Added `zod` for request validation and `jsonwebtoken` with its TypeScript types for JWT handling.
- Commands run: `npm install zod jsonwebtoken` and `npm install -D @types/jsonwebtoken`.
- Result: the dependencies are listed in `package.json`.

### Step 2 — Define registration and login validation — Complete

- Added `src/validators/auth.validation.ts` with Zod schemas for registration and login.
- Registration checks name, email, and an 8-character minimum password. Login checks email and a non-empty password. Email is normalized to lowercase.
- The schemas infer `RegisterInput` and `LoginInput` TypeScript types for use by the controller.
- Command run: `npm run typecheck`.
- Result: TypeScript check succeeded.

### Step 3 — Build registration — Complete

- Added `src/services/auth.service.ts` to check duplicate email, hash the password with bcryptjs, create the customer with Prisma, and return a safe user.
- Added `src/controllers/auth.controller.ts` to validate the registration body and return a `201` response.
- Command run: `npm run typecheck`.
- Result: TypeScript check succeeded. Postman registration checks passed, including duplicate email and invalid input.

### Step 4 — Build login — Complete

- Added `loginUser()` in `src/services/auth.service.ts` to find the user, compare the bcrypt password hash, and sign a JWT with the configured secret, expiry, and unique token ID.
- Added the login handler in `src/controllers/auth.controller.ts` to validate input and return the JWT with a safe user.
- Command run: `npm run typecheck`.
- Result: TypeScript check succeeded. Postman login checks passed for valid credentials and an incorrect password.

### Step 5 — Add JWT verification and revocation middleware — Complete

- Added `src/types/express.d.ts` to type the optional authenticated user on Express requests.
- Added `src/middleware/auth.ts` to verify Bearer JWTs, check the token ID against `RevokedToken`, look up the current user, and attach the ID, role, and token ID to `req.user`.
- Missing, invalid, expired, revoked, and deleted-user tokens return `401`.
- Command run: `npm run typecheck`.
- Result: TypeScript check succeeded. Postman confirmed logout accepts a valid Bearer token. Logout tells the client to remove the token; it does not revoke the token server-side.

### Step 6 — Add and mount authentication routes, including token revocation on logout — Complete

- Added `src/routes/auth.routes.ts` and mounted it in `src/app.ts` at `/api/auth`.
- Routes: `POST /register`, `POST /login`, and authenticated `POST /logout`.
- Logout stores the current JWT ID in `RevokedToken`; the client should also delete its local token.

### Step 7 — Check the authentication endpoints and record results — Complete

- Postman checks passed for registration, duplicate email, invalid registration input, login, incorrect password, and logout with a Bearer token.
- Reusing a logged-out token returned `401`. A later login created a new token; it did not remove the earlier revoked-token record.

## Database command record

- `npx prisma format` — formatted the schema.
- `npx prisma validate` — schema validation succeeded.
- `npx prisma generate` — Prisma Client 6.19.3 generated successfully.
- `npm run typecheck` — succeeded for the authentication changes.
- `npx prisma db push` — added the `RevokedToken` collection and unique token ID index; Prisma Client regenerated successfully.
- `npx prisma db seed` — seeded 3 users, 3 categories, 1 ticket, 1 comment, and 1 history record.

## Current stage

Authentication module complete. User profile management is next.
