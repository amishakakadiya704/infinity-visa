import express from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import ExcelJS from "exceljs";
import Enquiry, { VISA_TYPES, STATUSES } from "../models/Enquiry.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Spam protection: at most 5 enquiries per IP address every 10 minutes.
const enquiryLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  message: { error: "Too many enquiries. Please try again in 10 minutes." },
});

// Slows down password guessing: 10 wrong passwords per IP per 15 minutes.
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true, // only failed logins count
  message: { error: "Too many failed attempts. Please wait 15 minutes." },
});

// Turns any value into a trimmed string ("" if it is missing or not text).
const clean = (value) => (typeof value === "string" ? value.trim() : "");

// Checks the form data and returns a list of error messages (empty = valid).
function validateEnquiry(data) {
  const errors = [];
  if (!data.fullName) errors.push("Full name is required.");
  else if (data.fullName.length > 100) errors.push("Full name is too long.");

  if (!data.phone) errors.push("Phone number is required.");
  else if (!/^[0-9+()\-\s]{6,30}$/.test(data.phone))
    errors.push("Please enter a valid phone number.");

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.push("Please enter a valid email address.");

  if (!VISA_TYPES.includes(data.visaType)) errors.push("Please choose a visa type.");
  if (data.country.length > 60) errors.push("Country name is too long.");
  if (data.preferredTime.length > 60) errors.push("Preferred call time is too long.");
  if (data.message.length > 2000) errors.push("Message must be under 2000 characters.");
  return errors;
}

// POST /api/enquiries  (public) - save a new enquiry
router.post("/", enquiryLimiter, async (req, res, next) => {
  try {
    const body = req.body || {};

    // Honeypot: real users never see the hidden "website" field, so only bots fill it.
    // We pretend it worked so the bot does not learn it was blocked.
    if (clean(body.website)) {
      return res.status(201).json({ message: "Thank you! We will contact you soon." });
    }

    // Only pick the fields we expect (ignore anything else that was sent).
    const data = {
      fullName: clean(body.fullName),
      phone: clean(body.phone),
      email: clean(body.email),
      country: clean(body.country),
      preferredTime: clean(body.preferredTime),
      visaType: clean(body.visaType),
      message: clean(body.message),
    };

    const errors = validateEnquiry(data);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(" ") });
    }

    await Enquiry.create(data);
    res.status(201).json({ message: "Thank you! We will contact you soon." });
  } catch (err) {
    next(err); // passes the error to the error handler in index.js
  }
});

// Everything below this line needs the admin password.
router.use(adminLimiter, adminAuth);

// GET /api/enquiries  (admin) - list all enquiries, newest first
router.get("/", async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(500);
    res.json(enquiries);
  } catch (err) {
    next(err);
  }
});

// GET /api/enquiries/export  (admin) - download all enquiries as an Excel (.xlsx) file
router.get("/export", async (req, res, next) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).lean();

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Enquiries");
    sheet.columns = [
      { header: "Date", key: "date", width: 20 },
      { header: "Name", key: "fullName", width: 24 },
      { header: "Phone", key: "phone", width: 18 },
      { header: "Email", key: "email", width: 28 },
      { header: "Destination country", key: "country", width: 22 },
      { header: "Visa type", key: "visaType", width: 22 },
      { header: "Preferred call time", key: "preferredTime", width: 24 },
      { header: "Message", key: "message", width: 50 },
      { header: "Status", key: "status", width: 12 },
    ];
    sheet.getRow(1).font = { bold: true };
    sheet.views = [{ state: "frozen", ySplit: 1 }];

    // A cell starting with = + - @ would be run as a formula by Excel, so we prefix a quote.
    const safe = (v) => (typeof v === "string" && /^[=+\-@]/.test(v) ? `'${v}` : v || "");
    for (const e of enquiries) {
      sheet.addRow({
        date: e.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        fullName: safe(e.fullName),
        phone: safe(e.phone),
        email: safe(e.email),
        country: safe(e.country),
        visaType: e.visaType,
        preferredTime: safe(e.preferredTime),
        message: safe(e.message),
        status: e.status,
      });
    }

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", 'attachment; filename="enquiries.xlsx"');
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    next(err);
  }
});

// PATCH /api/enquiries/:id  (admin) - change the status
router.patch("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid enquiry id." });
    }
    const status = clean(req.body?.status);
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${STATUSES.join(", ")}.` });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true } // return the updated document
    );
    if (!enquiry) return res.status(404).json({ error: "Enquiry not found." });
    res.json(enquiry);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/enquiries/:id  (admin) - remove an enquiry
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid enquiry id." });
    }
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ error: "Enquiry not found." });
    res.json({ message: "Enquiry deleted." });
  } catch (err) {
    next(err);
  }
});

export default router;
