# Campus Lost & Found Portal

A responsive, database-driven full-stack application built for the Sai University Web Technology and Internet Programming individual project.

## Features
- User registration, login, JWT-protected routes and logout
- Lost/found item CRUD with category, location, date and optional image URL
- Keyword, category, location and listing-type filters
- Claim submission, review, approval and rejection
- User dashboard for personal listings and claims
- Admin statistics and listing management APIs
- 10 seed records; responsive HTML/CSS/JavaScript interface
- Custom feature: campus-location filtering and dashboard statistics

## Stack
HTML5, CSS3, JavaScript ES6+, Node.js, Express, MongoDB/Mongoose, JWT, bcrypt, Postman.

## Run locally
1. Install Node.js 18+ and MongoDB, or create a MongoDB Atlas database.
2. Copy `.env.example` to `.env`; set `MONGODB_URI` and a strong unique `JWT_SECRET`.
3. Run `npm install`.
4. Run `npm run seed` to create a demo user, optional admin and 10 sample records.
5. Run `npm run dev` (or `npm start`).
6. Open `http://localhost:5000`.

Demo student after seeding: `demo.student@campus.edu` / `StudentDemo123!`. Change/remove demo credentials before public deployment. Admin credentials are created from `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`.

## API summary
- `POST /api/auth/register`, `/login`, `/logout`; `GET /api/auth/me`
- `GET /api/items`, `GET /api/items/:id`, `POST /api/items`, `PATCH /api/items/:id`, `DELETE /api/items/:id`
- `POST /api/claims`, `GET /api/claims/mine`, `GET /api/claims/received`, `PATCH /api/claims/:id/review`
- `GET /api/admin/stats`, `GET /api/admin/items`, `DELETE /api/admin/items/:id`

Protected routes require `Authorization: Bearer <token>`. Listing edits/deletes are restricted to the owner or admin; claim review is restricted to the listing owner or admin.

## Deploy (Render + MongoDB Atlas)
- Push this folder to your own GitHub repository.
- Create a MongoDB Atlas database and allow network access only as appropriate for your deployment.
- Create a Render Web Service connected to the repository. Build command: `npm install`; start command: `npm start`.
- Add `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` as environment variables.
- Deploy, open `/api/health`, then seed using Render Shell (`npm run seed`) if available.
- Update `CLIENT_URL` to the deployed origin and redeploy if needed.

## Postman
Import `postman/Campus_Lost_and_Found.postman_collection.json`. Set collection variables `baseUrl` (default `http://localhost:5000`), `token`, `itemId`, and `claimId`. Run tests in sequence; register/login requests save a token and create-item saves `itemId`.

## Security / limitations
Passwords are hashed with bcrypt; JWT protects authenticated routes; role/ownership checks, Helmet, rate limiting, request size limits and server-side validation are included. Image upload is represented by an optional image URL; binary upload/storage, email notifications and institutional SSO are not implemented. Use HTTPS and strong environment secrets in production.

## Academic integrity
This starter implementation is provided as development assistance. Review every file, run and test the application, personalise the design and implementation, capture your own screenshots, and disclose AI assistance as required by your course. Be prepared to explain and modify the code during the individual viva.
