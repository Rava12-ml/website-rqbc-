# rqbc - server

This folder contains a minimal Express + MySQL server for CRUD and admin auth.

Quick start

1. Copy `.env.example` to `.env` and adjust values (DB credentials, JWT secret).

2. Install dependencies:

```powershell
cd "d:\ARCHIVE KULIAH (INFORMATIKA)\TEST\project\server"
npm install
```

3. Create database & tables: run the SQL in `schema.sql` (via MySQL client) or run it from a tool like MySQL Workbench.

4. Create admin user:

```powershell
node create-admin.js admin yourPasswordHere
```

5. Start server:

```powershell
npm run dev
# or
npm start
```

Server will be available on `http://localhost:4000` by default. Dev frontend (Vite) should proxy `/api` to this server (see `vite.config.ts`).
