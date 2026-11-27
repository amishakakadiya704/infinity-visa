import { useState } from "react";
import { VISA_TYPES, COUNTRIES, CALL_TIMES } from "../config.js";

// Starting (empty) values for every field.
// "website" is the hidden honeypot field - real people leave it empty.
const EMPTY_FORM = {
  fullName: "",
  phone: "",
  email: "",
  country: "",
  visaType: "",
  preferredTime: "",
  message: "",
  website: "",
};

export default function EnquiryForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | success
  const [error, setError] = useState("");

  // One change handler for all inputs, using each input's "name".
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page
    setError("");
    setStatus("sending");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Could not send your enquiry. Please try again.");
      }
      setForm(EMPTY_FORM);
      setStatus("success");
    } catch (err) {
      // fetch itself throws a TypeError when the server cannot be reached
      setError(err instanceof TypeError ? "Cannot reach the server. Please check your connection and try again." : err.message);
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <div className="alert alert-success" role="status">
        <h3>Thank you!</h3>
        <p>Your enquiry has been received. Our team will contact you soon.</p>
        <button className="btn" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Full name *
        <input name="fullName" value={form.fullName} onChange={handleChange} required maxLength={100} autoComplete="name" />
      </label>

      <label>
        Phone *
        <input name="phone" type="tel" value={form.phone} onChange={handleChange} required maxLength={30} autoComplete="tel" />
      </label>

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} maxLength={254} autoComplete="email" />
      </label>

      <label>
        Destination country
        <select name="country" value={form.country} onChange={handleChange}>
          <option value="">Select a country</option>
          {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>

      <label>
        Visa type *
        <select name="visaType" value={form.visaType} onChange={handleChange} required>
          <option value="">Select a visa type</option>
          {VISA_TYPES.map((v) => <option key={v} value={v}>{v}</option>)}
        </select>
      </label>

      <label>
        Preferred call time
        <select name="preferredTime" value={form.preferredTime} onChange={handleChange}>
          <option value="">Select a time</option>
          {CALL_TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </label>

      <label>
        Message
        <textarea name="message" rows={4} value={form.message} onChange={handleChange} maxLength={2000} />
      </label>

      {/* Honeypot: hidden from people (and screen readers), but bots fill it in */}
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" value={form.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Submit Enquiry"}
      </button>

      <p className="note">Submitting an enquiry does not guarantee visa approval.</p>
    </form>
  );
}
