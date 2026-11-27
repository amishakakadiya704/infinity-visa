import crypto from "crypto";

// Checks the "x-admin-password" request header against ADMIN_PASSWORD from .env.
export default function adminAuth(req, res, next) {
  const expected = process.env.ADMIN_PASSWORD || "";
  const given = req.get("x-admin-password") || "";

  // Hash both values so they have the same length, then compare in constant time.
  // This stops attackers from guessing the password by measuring response times.
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();

  if (!expected || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: "Wrong admin password." });
  }
  next();
}
