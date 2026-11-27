import "dotenv/config"; // loads the values from .env into process.env
import dns from "dns";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import mongoose from "mongoose";
import enquiryRoutes from "./routes/enquiries.js";

const { PORT = 5000, MONGODB_URI, ADMIN_PASSWORD } = process.env;

// Stop early with a helpful message if .env is missing values.
if (!MONGODB_URI || !ADMIN_PASSWORD) {
  console.error("Missing MONGODB_URI or ADMIN_PASSWORD. Copy server/.env.example to server/.env and fill it in.");
  process.exit(1);
}

// Optional: on some PCs (VPN, local DNS stub) Node cannot look up mongodb+srv:// addresses.
// Setting DNS_SERVERS=8.8.8.8,1.1.1.1 in .env fixes "querySrv ECONNREFUSED".
if (process.env.DNS_SERVERS) dns.setServers(process.env.DNS_SERVERS.split(",").map((s) => s.trim()));

const app = express();

// Needed so the rate limiter sees the real visitor IP when behind one proxy
// (for example a hosting platform). Remove if the server is exposed directly.
app.set("trust proxy", 1);

// Parse JSON request bodies, but reject anything bigger than 10 KB.
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/enquiries", enquiryRoutes);

// Unknown API route
app.use("/api", (req, res) => res.status(404).json({ error: "Not found." }));

// In production, serve the built React site (client/dist) from this same server,
// so the whole website runs as one app on one link. Any other page (like /admin)
// gets index.html and React shows the right page.
const clientDist = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

// Error handler: catches any error passed to next(err) or thrown in a route.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: "Request is too large." });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON." });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server. Please try again." });
});

// Connect to MongoDB first, then start listening for requests.
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app
      .listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
      .on("error", (err) => {
        if (err.code === "EADDRINUSE") {
          console.error(`Port ${PORT} is already used by another program. Change PORT in server/.env (and the proxy in client/vite.config.js).`);
        } else {
          console.error(err);
        }
        process.exit(1);
      });
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });
