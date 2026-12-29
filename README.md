# Advanced Service Desk Management System API

A REST API built with Node.js, Express, and TypeScript. Data is stored in MongoDB through Prisma ORM 6.19.3.

## Tech stack

- Node.js, Express, and TypeScript
- MongoDB Atlas
- Prisma ORM 6.19.3
- dotenv and bcryptjs

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local `.env` file using `.env.example` as a guide. Set your Atlas connection string in `DATABASE_URL` and set a private `JWT_SECRET`. Never commit `.env`.

3. Sync the Prisma schema with MongoDB:

   ```bash
   npx prisma db push
   ```

4. Add development seed records:

   ```bash
   npx prisma db seed
   ```

   The seed creates example users with the development password `Password123!`. Do not use that password for a real account.

5. Start the server:

   ```bash
   npm run dev
   ```

The database and Prisma foundation are set up. The six service desk API modules are still to be implemented.
