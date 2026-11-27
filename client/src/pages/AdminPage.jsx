import { useEffect, useState } from "react";
import { BUSINESS } from "../config.js";

const STATUSES = ["new", "contacted", "closed"];

// The password is kept in sessionStorage, so it is forgotten when the tab is closed.
const STORAGE_KEY = "nv-admin-password";

export default function AdminPage() {
  const [password, setPassword] = useState(sessionStorage.getItem(STORAGE_KEY) || "");
  const [loggedIn, setLoggedIn] = useState(false);
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // Search by name or phone (ignores case, and spaces/dashes in phone numbers).
  const term = search.trim().toLowerCase();
  const digits = term.replace(/[^0-9]/g, "");
  const visible = enquiries.filter(
    (e) =>
      !term ||
      e.fullName.toLowerCase().includes(term) ||
      (digits && e.phone.replace(/[^0-9]/g, "").includes(digits))
  );

  // Downloads the Excel file. A normal link cannot send the password header, so we fetch it.
  async function downloadExcel() {
    setError("");
    try {
      const res = await fetch("/api/enquiries/export", { headers: { "x-admin-password": password } });
      if (!res.ok) throw new Error("Could not download the Excel file.");
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = "enquiries.xlsx";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message);
    }
  }

  // Small helper: calls the API with the admin password header and returns JSON.
  async function api(path, options = {}) {
    const res = await fetch(`/api/enquiries${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", "x-admin-password": password },
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      sessionStorage.removeItem(STORAGE_KEY);
      setLoggedIn(false);
    }
    if (!res.ok) throw new Error(data.error || "Request failed.");
    return data;
  }

  async function loadEnquiries() {
    setLoading(true);
    setError("");
    try {
      const data = await api("");
      setEnquiries(data);
      setLoggedIn(true);
      sessionStorage.setItem(STORAGE_KEY, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // If a password was saved earlier in this tab, try it automatically once.
  useEffect(() => {
    if (password) loadEnquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function changeStatus(id, status) {
    try {
      const updated = await api(`/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
      setEnquiries(enquiries.map((e) => (e._id === id ? updated : e)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteEnquiry(id) {
    if (!window.confirm("Delete this enquiry? This cannot be undone.")) return;
    try {
      await api(`/${id}`, { method: "DELETE" });
      setEnquiries(enquiries.filter((e) => e._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setPassword("");
    setEnquiries([]);
    setLoggedIn(false);
  }

  // ----- Login screen -----
  if (!loggedIn) {
    return (
      <div className="admin-login">
        <form
          className="form card"
          onSubmit={(e) => {
            e.preventDefault();
            loadEnquiries();
          }}
        >
          <h2>{BUSINESS.name} – Admin</h2>
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
          </label>
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          <button className="btn" disabled={loading}>{loading ? "Checking..." : "Log in"}</button>
          <a href="/" className="muted">← Back to website</a>
        </form>
      </div>
    );
  }

  // ----- Enquiries table -----
  return (
    <div className="container admin">
      <div className="admin-bar">
        <h2>Enquiries ({visible.length}{visible.length !== enquiries.length ? ` of ${enquiries.length}` : ""})</h2>
        <div>
          <input
            type="search"
            className="admin-search"
            placeholder="Search name or phone"
            value={search}
            onChange={(ev) => setSearch(ev.target.value)}
          />{" "}
          <button className="btn btn-small" onClick={downloadExcel} disabled={enquiries.length === 0}>Download Excel</button>{" "}
          <button className="btn btn-small" onClick={loadEnquiries} disabled={loading}>Refresh</button>{" "}
          <button className="btn btn-small btn-outline" onClick={logout}>Log out</button>
        </div>
      </div>

      {error && <div className="alert alert-error" role="alert">{error}</div>}

      {visible.length === 0 ? (
        <p className="muted">{enquiries.length === 0 ? "No enquiries yet." : "No enquiries match your search."}</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Destination</th>
                <th>Visa type</th>
                <th>Call time</th>
                <th>Message</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((e) => (
                <tr key={e._id}>
                  <td>{new Date(e.createdAt).toLocaleString()}</td>
                  <td>{e.fullName}</td>
                  <td>{e.phone}</td>
                  <td>{e.email}</td>
                  <td>{e.country}</td>
                  <td>{e.visaType}</td>
                  <td>{e.preferredTime}</td>
                  <td className="message-cell">{e.message}</td>
                  <td>
                    <select value={e.status} onChange={(ev) => changeStatus(e._id, ev.target.value)}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </td>
                  <td>
                    <button className="btn btn-small btn-danger" onClick={() => deleteEnquiry(e._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
