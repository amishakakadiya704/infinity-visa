import mongoose from "mongoose";

// Lists of allowed values. Keep these in sync with client/src/config.js.
export const VISA_TYPES = [
  "Study Visa",
  "Work Visa",
  "Tourist/Visitor Visa",
  "Permanent Residency",
  "Business Visa",
  "Family/Dependent Visa",
];

export const STATUSES = ["new", "contacted", "closed"];

// A schema describes the shape of one document in the "enquiries" collection.
const enquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, trim: true, lowercase: true, maxlength: 254 },
    country: { type: String, trim: true, maxlength: 60 },
    preferredTime: { type: String, trim: true, maxlength: 60 },
    visaType: { type: String, required: true, enum: VISA_TYPES },
    message: { type: String, trim: true, maxlength: 2000 },
    status: { type: String, enum: STATUSES, default: "new" },
  },
  // timestamps adds createdAt and updatedAt fields automatically
  { timestamps: true }
);

export default mongoose.model("Enquiry", enquirySchema);
