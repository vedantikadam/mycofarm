import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all | pending | delivered
  const navigate = useNavigate();

  useEffect(() => {
    checkAdmin();
  }, []);

  function formatDate(date) {
    return new Date(date).toLocaleString("en-IN");
  }

  async function checkAdmin() {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      navigate("/login");
      return;
    }

    const { data } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (data?.role !== "admin") {
      alert("Access denied. Admin only.");
      navigate("/");
      return;
    }

    fetchOrders();
  }

  async function fetchOrders() {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    setOrders(data || []);
    setLoading(false);
  }

  // ✅ SAFE — backend already supports this
  async function markDelivered(id) {
    await supabase
      .from("orders")
      .update({ status: "delivered" })
      .eq("id", id);

    fetchOrders();
  }

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((o) => o.status === filter);

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading admin dashboard...</h2>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h1>👨‍💼 Admin Dashboard</h1>
      <p style={{ color: "#555" }}>Manage customer orders</p>

      {/* FILTERS */}
      <div style={{ margin: "20px 0", display: "flex", gap: "10px" }}>
        <button onClick={() => setFilter("all")}>
          All ({orders.length})
        </button>
        <button onClick={() => setFilter("pending")}>
          Pending
        </button>
        <button onClick={() => setFilter("delivered")}>
          Delivered
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        filteredOrders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
              background: "#fff",
            }}
          >
            {/* HEADER */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <div>
                <strong>Order #{order.id}</strong>
                <div style={{ fontSize: "0.85rem", color: "#666" }}>
                  {formatDate(order.created_at)}
                </div>
              </div>

              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: "12px",
                  fontSize: "0.8rem",
                  background:
                    order.status === "pending" ? "#fff3cd" : "#d1e7dd",
                  color:
                    order.status === "pending" ? "#856404" : "#0f5132",
                }}
              >
                {order.status}
              </span>
            </div>

            {/* ITEMS */}
            <div style={{ marginBottom: "10px" }}>
              <strong>Items:</strong>
              <ul>
                {order.items?.map((item, i) => (
                  <li key={i}>
                    {item.name} × {item.qty} — ₹{item.price}
                  </li>
                ))}
              </ul>
            </div>

            {/* CUSTOMER */}
            <div style={{ fontSize: "0.9rem", color: "#444" }}>
              <p><strong>Phone:</strong> {order.phone}</p>
              <p><strong>Address:</strong> {order.address}</p>
            </div>

            {/* FOOTER */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "10px",
              }}
            >
              <strong>Total: ₹{order.total}</strong>

              {order.status === "pending" && (
                <button
                  onClick={() => markDelivered(order.id)}
                  style={{
                    background: "green",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Mark Delivered
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
