# N.V VISA International – Enquiry Website

A simple enquiry website for a visa and immigration consultancy.

- **Frontend:** React + Vite, plain CSS (`client/`)
- **Backend:** Node.js + Express (`server/`)
- **Database:** MongoDB Atlas with Mongoose

## Features

- One-page public website: sticky header, hero, services, enquiry form, contact section, footer
- Enquiry form with validation, thank-you message and clear error messages
- Admin page at `/admin`: log in with a password, change enquiry status, delete enquiries
- Spam protection: hidden honeypot field + max 5 enquiries per IP every 10 minutes
- Request body size limited to 10 KB
- Failed admin logins limited to 10 per IP every 15 minutes

## Project structure

```
nv-visa-international/
├── package.json            ← root "dev" script runs server + client together
├── client/                 ← React website (port 5174)
│   ├── vite.config.js      ← proxies /api to http://localhost:5000
│   └── src/
│       ├── config.js       ← ★ EDIT YOUR BUSINESS DETAILS HERE
│       ├── App.jsx         ← chooses home page or /admin page
│       ├── styles.css      ← all styles (colours at the top)
│       ├── pages/HomePage.jsx
│       ├── pages/AdminPage.jsx
│       └── components/EnquiryForm.jsx
└── server/                 ← Express API (port 5000)
    ├── .env.example        ← copy to .env and fill in
    ├── index.js            ← starts the server, connects to MongoDB
    ├── models/Enquiry.js   ← database schema
    ├── routes/enquiries.js ← API routes + validation + rate limits
    └── middleware/adminAuth.js ← checks the admin password header
```

## How to run it (step by step)

**You need:** Node.js 18 or newer, and a free MongoDB Atlas account.

1. **Get a MongoDB connection string**
   - Log in to https://cloud.mongodb.com and create a free cluster.
   - *Database Access* → add a database user with a password.
   - *Network Access* → add your current IP address.
   - *Connect* → *Drivers* → copy the connection string.

2. **Create your `.env` file**
   - Copy `server/.env.example` to `server/.env`.
   - Paste your connection string into `MONGODB_URI` (replace `<username>` / `<password>`, and put a database name such as `nv-visa` before the `?`).
   - Set `ADMIN_PASSWORD` to a long password only you know.

3. **Install everything** (from the project folder):
   ```
   npm run install-all
   ```

4. **Start the app:**
   ```
   npm run dev
   ```
   You should see `Connected to MongoDB` and `API running on http://localhost:5000`.

5. **Open the website:** http://localhost:5174
   **Open the admin page:** http://localhost:5174/admin (use your `ADMIN_PASSWORD`)

6. **Add your business details:** edit `client/src/config.js` and replace the `[placeholders]`. The page updates automatically.

Press `Ctrl + C` in the terminal to stop.

## API

| Method | URL                   | Who    | What it does |
|--------|-----------------------|--------|--------------|
| POST   | `/api/enquiries`      | Public | Save a new enquiry |
| GET    | `/api/enquiries`      | Admin  | List enquiries (newest first) |
| PATCH  | `/api/enquiries/:id`  | Admin  | Change status: `new`, `contacted`, `closed` |
| DELETE | `/api/enquiries/:id`  | Admin  | Delete an enquiry |

Admin requests must send the header `x-admin-password: <your ADMIN_PASSWORD>`.

## Troubleshooting

- **"Missing MONGODB_URI or ADMIN_PASSWORD"** – you have not created `server/.env` yet (step 2).
- **"Could not connect to MongoDB"** – check the username/password in the URI, and that your IP is allowed in Atlas *Network Access*.
- **Port 5000 already in use** – another program (on Windows sometimes PostgreSQL or AirPlay on Mac) uses port 5000. Change `PORT=5001` in `server/.env` **and** change the proxy in `client/vite.config.js` to `http://localhost:5001`. On Windows two programs can sometimes share a port without an error, so if the form says "Something went wrong" or the admin page cannot load, try this.
- **Port 5174 already in use** – Vite will pick the next free port; check the terminal for the actual URL.
- **"Too many enquiries"** – the rate limit works! Wait 10 minutes or restart the server (the counter is kept in memory).

## Good to know (for later)

- The admin password is a single shared password. That is fine for learning and a small office, but for a real business consider proper user accounts.
- The rate-limit counters live in server memory, so they reset when the server restarts.
- `app.set("trust proxy", 1)` in `server/index.js` assumes you deploy behind one proxy (most hosting platforms). If the server is exposed directly to the internet, remove that line so visitors cannot fake their IP to skip the rate limit.
- Always use **HTTPS** in production, because the admin password is sent in a header.
- Keep the visa type list in `client/src/config.js` and `server/models/Enquiry.js` the same.
