import HomePage from "./pages/HomePage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

// Very small "router": show the admin page at /admin, otherwise the website.
// (For a bigger app you would use a library like react-router.)
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "/admin" ? <AdminPage /> : <HomePage />;
}
