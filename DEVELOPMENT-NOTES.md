# Development Notes

## Completed foundation

- TypeScript and Express project structure is in place.
- Shared request logging, response helpers, `AppError`, `asyncHandler`, and central error handling are in place.
- MongoDB Atlas connection through Prisma 6.19.3 was confirmed.
- The current Prisma schema defines five collections: `User`, `Category`, `Ticket`, `Comment`, and `TicketHistory`.
- Main records use ObjectId references. Comments include internal visibility, tickets include optional agent assignment, and ticket history records status changes.
- The in-memory store and old TypeScript entity types were removed as part of the move to Prisma.
- `prisma/seed.ts` contains starter users, categories, a sample ticket, comment, and initial status history.
- `src/utils/user.utils.ts` removes `passwordHash` from safe user objects.

## Commands completed for the current schema

- `npx prisma format` — formatted `prisma/schema.prisma`.
- `npx prisma validate` — schema validation succeeded.
- `npx prisma generate` — regenerated Prisma Client.
- `npm run typecheck` — TypeScript check succeeded.

## Pending

- Pushed the current schema to Atlas with `npx prisma db push`.
- Ran the seed with `npx prisma db seed`; Atlas shows 3 users, 3 categories, 1 ticket, 1 comment, and 1 status history record.
- Build the six API modules: authentication, user profiles, tickets, categories, comments, and assignment/status history.

## Current stage

Database and Prisma foundation. No module routes or controllers have been implemented yet.
