// ===== EDIT YOUR BUSINESS DETAILS HERE =====
// Everything shown in the Contact section and footer comes from this file.
// Replace the [placeholders] with your real details.

export const BUSINESS = {
  name: "N.V VISA International",
  tagline: "Visa and immigration enquiries",
  phone: "+91 70463 54192", // shown on the page
  phoneLink: "+917046354192", // digits only for click-to-call (leave "" to disable)
  whatsapp: "917046354192", // country code + number, digits only (leave "" to hide the button)
  // First message that appears in WhatsApp (each line break here is a line break in the chat).
  whatsappMessage: `Hello N.V VISA International,

I would like to enquire about your visa services. Kindly guide me on the process, required documents, and fees.

Thank you.`,
  email: "nvvisainternational@gmail.com",
  address: "402, Krunesh Business Center 2 (KBC-2), Yogi Chowk, Nana Varachha, Surat",
  // Optional: paste your exact Google Maps share link here. If left "", a search link is made from the address.
  mapsLink: "https://www.google.com/maps/search/?api=1&query=6V7J%2BQMQ%2C%20Yogi%20Chowk%20Ground%2C%20Chikuwadi%2C%20Nana%20Varachha%2C%20Surat%2C%20Gujarat%20395011",
  hours: "11:00 AM - 7:00 PM",
};

// Visa types. Keep this list in sync with VISA_TYPES in server/models/Enquiry.js.
export const VISA_TYPES = [
  "Study Visa",
  "Work Visa",
  "Tourist/Visitor Visa",
  "Permanent Residency",
  "Business Visa",
  "Family/Dependent Visa",
];

// Preferred call times shown in the enquiry form (office hours are 11 AM - 7 PM).
export const CALL_TIMES = [
  "Morning (11 AM - 2 PM)",
  "Afternoon (2 PM - 5 PM)",
  "Evening (5 PM - 7 PM)",
  "Any time",
];

// Destination countries shown in the enquiry dropdown. Add or remove as you like.
export const COUNTRIES = [
  "Australia",
  "Canada",
  "Germany",
  "Ireland",
  "New Zealand",
  "Singapore",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Other / Not sure",
];
