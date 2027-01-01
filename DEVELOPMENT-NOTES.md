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
- Result: TypeScript check succeeded. Logout records the token ID in `RevokedToken`; the client should also remove its local token.

### Step 6 — Add and mount authentication routes, including token revocation on logout — Complete

- Added `src/routes/auth.routes.ts` and mounted it in `src/app.ts` at `/api/auth`.
- Routes: `POST /register`, `POST /login`, and authenticated `POST /logout`.
- Logout stores the current JWT ID in `RevokedToken`; the client should also delete its local token.

### Step 7 — Check the authentication endpoints and record results — Complete

- Postman checks passed for registration, duplicate email, invalid registration input, login, incorrect password, and logout with a Bearer token.
- Each login creates a new token ID. Login does not delete earlier revoked-token records.

## Database command record

- `npx prisma format` — formatted the schema.
- `npx prisma validate` — schema validation succeeded.
- `npx prisma generate` — Prisma Client 6.19.3 generated successfully.
- `npm run typecheck` — succeeded for the authentication changes.
- `npx prisma db push` — added the `RevokedToken` collection and unique token ID index; Prisma Client regenerated successfully.
- `npx prisma db seed` — seeded 3 users, 3 categories, 1 ticket, 1 comment, and 1 history record.

## Module 2: User Profile Management

### Requirements and endpoints

- `GET /api/users/me` — return the authenticated user's own profile.
- `PUT /api/users/me` — update the authenticated user's name and phone.
- `GET /api/users/:id` — return a user by ID; admin only.
- `PATCH /api/users/:id/role` — update a user's role; admin only.
- Users must not access another user's private profile. The `/me` endpoints use the ID from the verified JWT.
- The current User model has `name`, `phone`, `email`, and `role`. No extra profile fields will be invented unless the requirements specify them.

### Planned steps

1. **Validation — Complete.** Added `src/validators/user.validation.ts` for profile updates, role updates, and MongoDB user IDs.
2. **Service — Complete.** Added `src/services/user.service.ts` with Prisma operations for own-profile and admin user actions; responses omit `passwordHash`.
3. **Controller — Complete.** Added `src/controllers/user.controller.ts` with handlers for the four profile endpoints and central error handling.
4. **Admin authorization — Complete.** Added `src/middleware/authorize.ts` with `requireAdmin`; it returns `401` without an authenticated user and `403` for non-admin users. Typecheck passed.
5. **Routes — Complete.** Added `src/routes/user.routes.ts`; `/me` routes require authentication, while user-by-ID and role-update routes also require admin authorization. `/me` routes are registered before `/:id`. Typecheck passed.
6. **Mount routes — Complete.** Mounted the user router at `/api/users` in `src/app.ts`. Typecheck passed.
7. **Verify and record** — run typecheck and Postman checks for own-profile access, updates, admin access, invalid data, missing users, and forbidden customer requests; then record results here.

TypeScript checks passed throughout Module 2. All Postman checks passed for own-profile access, profile updates, admin access, invalid data, missing users, and forbidden customer requests. Module 2 is complete.

## Module 3: Ticket Management

### Requirements and access rules

- Implement `POST /api/tickets`, `GET /api/tickets`, `GET /api/tickets/:id`, `PUT /api/tickets/:id`, and `DELETE /api/tickets/:id`.
- Support status and priority filters, subject search, and pagination.
- Customers can create tickets and can list, view, update, or delete only tickets they created.
- Admins can list all tickets and view, update, or delete any ticket. Ticket creation is customer-only.
- Agents use the separate assigned-ticket and status/history endpoints in Module 6.
- The customer ID comes from the authenticated request. The referenced category must exist.

### Steps completed

1. **Validation — Complete.** Added `src/validators/ticket.validation.ts`.
2. **Service — Complete.** Added `src/services/ticket.service.ts` with customer ownership and admin access rules.
3. **Controller — Complete.** Added `src/controllers/ticket.controller.ts` for CRUD and pagination responses.
4. **Authorization — Complete.** Customers are limited to their own tickets; admins can access all; agent access is reserved for Module 6.
5. **Routes — Complete.** Added authenticated routes in `src/routes/ticket.routes.ts`.
6. **Mount routes — Complete.** Mounted routes at `/api/tickets` in `src/app.ts`.
7. **Verify — Complete.** Typecheck and Postman checks passed for CRUD, access rules, filters, search, pagination, invalid data, and missing tickets.

Module 3 is complete. Agent assigned-ticket access and status history actions remain for Module 6.

## Module 4: Ticket Category Management

### Requirements and access rules

- Implement `POST /api/categories`, `GET /api/categories`, `GET /api/categories/:id`, `PUT /api/categories/:id`, and `DELETE /api/categories/:id`.
- Any authenticated user can list categories and view one category by ID.
- Only admins can create, update, or delete categories.
- Category names are required and must be unique.
- A category with tickets cannot be deleted.

### Steps completed

1. **Validation — Complete.** Added `src/validators/category.validation.ts` for category names and MongoDB category IDs.
2. **Service — Complete.** Added `src/services/category.service.ts` for create, list, get by ID, update, and delete operations. It checks duplicate names, missing categories, and categories that still have tickets.
3. **Controller — Complete.** Added `src/controllers/category.controller.ts` with request validation and success responses.
4. **Routes — Complete.** Added `src/routes/category.routes.ts`; read routes require authentication, and write routes require admin access.
5. **Mount routes — Complete.** Mounted category routes at `/api/categories` in `src/app.ts`.
6. **Verify — Complete.** Typecheck and Postman checks passed for category listing, get by ID, create, update, delete, access control, duplicate names, invalid IDs, missing categories, and deleting a category with tickets.

Module 4 is complete.

## Module 5: Ticket Comments & Communication

### Requirements and access rules

- Implement `POST /api/tickets/:id/comments`, `GET /api/tickets/:id/comments`, `PUT /api/comments/:id`, and `DELETE /api/comments/:id`.
- Customers can comment on their own tickets, agents on assigned tickets, and admins on any ticket.
- Agents and admins can add internal comments. Customers cannot add or receive them.
- Users can update or delete only their own comments, and only while they can still access the ticket.
- The user ID comes from the authenticated request.
- `requireAdmin` is not used; ticket and comment ownership checks are in the service.

### Steps completed

1. **Validation — Complete.** Added `src/validators/comment.validation.ts`.
2. **Service — Complete.** Added `src/services/comment.service.ts` with ticket access, internal comment, and ownership rules.
3. **Controller — Complete.** Added `src/controllers/comment.controller.ts`.
4. **Ticket routes — Complete.** Added authenticated comment create and list routes in `src/routes/ticket.routes.ts`.
5. **Comment routes — Complete.** Added `src/routes/comment.routes.ts` for update and delete.
6. **Mount routes — Complete.** Mounted comment routes at `/api/comments` in `src/app.ts`.
7. **Verify — Complete.** Postman checks below passed.

### Postman checks

- Add, list, update, and delete a comment successfully.
- Customer sending `isInternal: true` returns `403`.
- Customer comment list contains no internal comments.
- Empty message or invalid ID returns `400`.
- Updating or deleting another user's public comment returns `403`.
- Another customer or an unassigned agent gets `404`.
- Request without a token returns `401`.

Agent access checks use a user whose role is `agent` and a ticket assigned to that user.

## Module 6: Agent Tickets and Status History

### Requirements and access rules

- `PATCH /api/tickets/:id/assign` assigns a valid agent to a ticket; admin only.
- `PATCH /api/tickets/:id/status` lets an agent change the status of an assigned ticket or an admin change the status of any ticket. Customers cannot use this action.
- `GET /api/agents/me/tickets` lists tickets assigned to the authenticated agent.
- `GET /api/tickets/:id/history` returns history to the ticket's customer, an agent assigned to it, or an admin.
- Record each status change in `TicketHistory` with the ticket, the user who made the change, and the status change details supported by the schema.
- Use the authenticated user's ID when recording status changes.

### Steps completed

1. **Review existing ticket/history structure — Complete.** Prisma already had agent assignment and status history fields; no schema change was needed.
2. **Validation — Complete.** Updated `src/validators/ticket.validation.ts` for assignment input and allowed status values.
3. **Service — Complete.** Updated `src/services/ticket.service.ts` for agent assignment, assigned-ticket listing, role-based status updates, and history reads.
4. **Controller — Complete.** Updated `src/controllers/ticket.controller.ts` for assignment, assigned-ticket listing, status changes, and history.
5. **Routes — Complete.** Updated `src/routes/ticket.routes.ts` for assignment, status, and history. Added `src/routes/agent.routes.ts` for `/me/tickets` and mounted it in `src/app.ts` at `/api/agents`.
6. **Verify — Complete.** Typecheck and Postman checks passed for assignment, assigned-ticket listing, agent/admin status access, customer denial, and history access.

### Files in this module

- **Update 6 existing files:** `DEVELOPMENT-NOTES.md`, `src/validators/ticket.validation.ts`, `src/services/ticket.service.ts`, `src/controllers/ticket.controller.ts`, `src/routes/ticket.routes.ts`, and `src/app.ts`.
- **Create 1 file:** `src/routes/agent.routes.ts`.

### Postman checks

- Admin assigned a ticket to a user with the `agent` role.
- The agent's assigned-ticket list returned the assigned ticket.
- The assigned agent and an admin could change ticket status; the status change appeared in ticket history.
- A non-admin could not assign a ticket, an unassigned agent could not change its status, and a customer could not change status.
- Ticket history access followed ticket ownership and assignment rules.

## Current stage

Modules 1, 2, 3, 4, 5, and 6 are complete.
