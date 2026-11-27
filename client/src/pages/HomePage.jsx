import { BUSINESS } from "../config.js";
import EnquiryForm from "../components/EnquiryForm.jsx";

// Simple inline icons (24x24, drawn with lines) so no extra library is needed.
const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const ICONS = {
  study: <Icon><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" /><path d="M22 9v6" /></Icon>,
  work: <Icon><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2" /><path d="M3 13h18" /></Icon>,
  tourist: <Icon><path d="M21 3L3 10.5l7 2.5 2.5 7z" /><path d="M10 13l11-10" /></Icon>,
  pr: <Icon><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></Icon>,
  business: <Icon><path d="M3 21h18" /><path d="M5 21V8l7-4 7 4v13" /><path d="M9 12h2M13 12h2M9 16h2M13 16h2" /></Icon>,
  family: <Icon><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 14.2c2.8 0 5 2.2 5 5" /></Icon>,
  phone: <Icon><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></Icon>,
  mail: <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Icon>,
  pin: <Icon><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></Icon>,
  clock: <Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>,
  chat: <Icon><path d="M4 5h16v11H9l-5 4z" /></Icon>,
  check: <Icon><path d="M5 12.5l4.5 4.5L19 7.5" /></Icon>,
};

// Short descriptions for each service card (general info, no promises).
const SERVICES = [
  { icon: "study", title: "Study Visa", text: "Guidance on student visa requirements for studying abroad." },
  { icon: "work", title: "Work Visa", text: "Help understanding work permit options and paperwork." },
  { icon: "tourist", title: "Tourist/Visitor Visa", text: "Support with visitor visa applications for travel and family visits." },
  { icon: "pr", title: "Permanent Residency", text: "Information on permanent residency pathways." },
  { icon: "business", title: "Business Visa", text: "Assistance with visas for business trips and meetings." },
  { icon: "family", title: "Family/Dependent Visa", text: "Guidance for spouses, children and dependants joining family abroad." },
];

const STEPS = [
  { n: "1", title: "Send your enquiry", text: "Fill in the short form with your destination and visa type." },
  { n: "2", title: "We contact you", text: "Our team calls or emails you to understand your situation." },
  { n: "3", title: "Get guidance", text: "We explain the requirements and the documents you will need." },
];

const WHY = [
  "Clear, honest information",
  "Friendly, personal support",
  "Help with documents and paperwork",
  "Quick response to every enquiry",
];

export default function HomePage() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="logo">
            <span className="logo-mark">IV</span>
            <span>{BUSINESS.name}</span>
          </a>
          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#contact">Contact</a>
            <a href="#enquiry" className="nav-cta">Enquire Now</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="hero-shape hero-shape-1" aria-hidden="true" />
          <div className="hero-shape hero-shape-2" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-text">
              <span className="eyebrow">Visa &amp; Immigration Consultancy</span>
              <h1>Your journey abroad <span className="highlight">starts here</span></h1>
              <p>{BUSINESS.tagline}. Tell us where you want to go and our team will guide you through every step.</p>
              <div className="hero-actions">
                <a href="#enquiry" className="btn btn-light">Make an Enquiry</a>
                <a href="#services" className="btn btn-ghost">Our Services</a>
              </div>
              <ul className="hero-points">
                {WHY.slice(0, 3).map((w) => (
                  <li key={w}><span className="tick">{ICONS.check}</span>{w}</li>
                ))}
              </ul>
            </div>
            <div className="hero-card" aria-hidden="true">
              <div className="hero-card-title">Popular destinations</div>
              <div className="chips">
                {["Canada", "Australia", "United Kingdom", "United States", "Germany", "New Zealand", "Ireland", "UAE"].map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
              <a href="#enquiry" className="hero-card-link">Free enquiry →</a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section">
          <div className="container">
            <span className="eyebrow eyebrow-dark">What we do</span>
            <h2>Our Services</h2>
            <p className="section-sub">Whatever your plan, we can point you in the right direction.</p>
            <div className="grid">
              {SERVICES.map((s) => (
                <div key={s.title} className="card service-card">
                  <div className="icon-box">{ICONS[s.icon]}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="section section-alt">
          <div className="container">
            <span className="eyebrow eyebrow-dark">Simple process</span>
            <h2>How It Works</h2>
            <p className="section-sub">Three easy steps from enquiry to guidance.</p>
            <div className="steps">
              {STEPS.map((s) => (
                <div key={s.n} className="step">
                  <div className="step-num">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry form */}
        <section id="enquiry" className="section enquiry-section">
          <div className="container enquiry-layout">
            <div className="enquiry-intro">
              <span className="eyebrow">Free enquiry</span>
              <h2>Make an Enquiry</h2>
              <p>Fill in the form and our team will contact you. It only takes a minute.</p>
              <ul className="why-list">
                {WHY.map((w) => (
                  <li key={w}><span className="tick">{ICONS.check}</span>{w}</li>
                ))}
              </ul>
            </div>
            <div className="form-card">
              <EnquiryForm />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <span className="eyebrow eyebrow-dark">Get in touch</span>
            <h2>Contact Us</h2>
            <p className="section-sub">We would love to hear from you.</p>
            <div className="contact-grid">
              <div className="card contact-card">
                <div className="icon-box">{ICONS.phone}</div>
                <h3>Phone</h3>
                <p>{BUSINESS.phoneLink ? <a href={`tel:${BUSINESS.phoneLink}`}>{BUSINESS.phone}</a> : BUSINESS.phone}</p>
                {BUSINESS.whatsapp && (
                  <p><a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a></p>
                )}
              </div>
              <div className="card contact-card">
                <div className="icon-box">{ICONS.mail}</div>
                <h3>Email</h3>
                <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
              </div>
              <div className="card contact-card">
                <div className="icon-box">{ICONS.pin}</div>
                <h3>Address</h3>
                <p>{BUSINESS.address}</p>
                <p>
                  <a href={BUSINESS.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`} target="_blank" rel="noopener noreferrer">
                    View on Google Maps →
                  </a>
                </p>
              </div>
              <div className="card contact-card">
                <div className="icon-box">{ICONS.clock}</div>
                <h3>Office Hours</h3>
                <p>{BUSINESS.hours}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {BUSINESS.whatsapp && (
        <a
          className="whatsapp-float"
          href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(BUSINESS.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
            <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.55 4.19 1.6 6.01L4 28l7.12-1.87a12.02 12.02 0 0 0 4.92 1.05C22.68 27.18 28 21.78 28 15.14 28 8.5 22.68 3 16.04 3zm0 22.1c-1.8 0-3.56-.49-5.1-1.4l-.37-.22-4.22 1.11 1.13-4.12-.24-.38a9.97 9.97 0 0 1-1.53-5.3c0-5.5 4.48-9.97 9.98-9.97 5.5 0 9.96 4.47 9.96 9.97 0 5.5-4.46 9.31-9.61 10.31zm5.47-7.46c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
          </svg>
          <span>Chat on WhatsApp</span>
        </a>
      )}

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">{BUSINESS.name}</div>
            <p>{BUSINESS.tagline}</p>
          </div>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#enquiry">Enquiry</a>
            <a href="#contact">Contact</a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${BUSINESS.name} - visa and immigration enquiries: ${window.location.origin}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Share on WhatsApp
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>Submitting an enquiry does not guarantee visa approval.</p>
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
