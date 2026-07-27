# Vercel deployment setup

## Required environment variables

Add these in Vercel Project Settings > Environment Variables for Production, Preview, and Development:

- `MONGODB_URI` — MongoDB Atlas connection string
- `MONGODB_DB_NAME` — `gps_attendance` (optional; this is the default)
- `JWT_SECRET` — a long random secret

## MongoDB Atlas network access

For a quick deployment, allow network access from `0.0.0.0/0` and use a strong database username/password. For stricter production security, use an appropriate private/network configuration.

## Deploy

1. Upload this folder to GitHub. The repository root must contain `package.json`, `server.js`, and `vercel.json`.
2. Import the repository into Vercel.
3. Do not set a Build Command or Output Directory.
4. Add the environment variables above.
5. Deploy.
6. Open `/health`; it should show `ok: true` and `databaseConfigured: true`.
7. Open `/admin.html`.

The bundled database is imported automatically into MongoDB the first time the app receives a database request. Initial admin credentials in the supplied data are preserved. Change the admin password immediately after login.
