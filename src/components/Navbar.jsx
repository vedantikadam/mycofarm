import { Link } from "react-router-dom";

export default function Navbar({ cartCount = 0 }) {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 28px",
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* LEFT: LOGO */}
      <Link
        to="/"
        style={{
          fontSize: "22px",
          fontWeight: "700",
          color: "#166534",
          textDecoration: "none",
        }}
      >
        🍄 MycoFarm
      </Link>

      {/* RIGHT: LINKS */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          fontSize: "15px",
        }}
      >
        <NavItem to="/">Home</NavItem>

        <NavItem to="/cart">
          Cart
          {cartCount > 0 && (
            <span
              style={{
                marginLeft: "6px",
                background: "#16a34a",
                color: "#fff",
                padding: "2px 8px",
                borderRadius: "999px",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              {cartCount}
            </span>
          )}
        </NavItem>

        <NavItem to="/orders">My Orders</NavItem>

        <NavItem to="/admin">Admin</NavItem>

        <NavItem to="/login">Login</NavItem>
      </div>
    </nav>
  );
}

/* 🔹 Reusable Nav Item */
function NavItem({ to, children }) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: "none",
        color: "#374151",
        fontWeight: "500",
      }}
      onMouseOver={(e) => (e.target.style.color = "#166534")}
      onMouseOut={(e) => (e.target.style.color = "#374151")}
    >
      {children}
    </Link>
  );
}
