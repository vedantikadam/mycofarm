import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching orders:", error);
      } else {
        setOrders(data || []);
      }

      setLoading(false);
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading orders...</h2>;
  }

  if (orders.length === 0) {
    return <h2 style={{ padding: "20px" }}>No orders found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 My Orders</h2>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "16px",
            marginBottom: "20px",
          }}
        >
          <p>
            <strong>Order ID:</strong> #{order.id}
          </p>

          <p>
            <strong>Date:</strong>{" "}
            {new Date(order.created_at).toLocaleString()}
          </p>

          <div style={{ marginTop: "10px" }}>
            {order.items.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                }}
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <hr style={{ margin: "10px 0" }} />

          <p>
            <strong>Total:</strong> ₹{order.total}
          </p>

          <p>
            <strong>Address:</strong> {order.address}
          </p>

          <p>
            <strong>Phone:</strong> {order.phone}
          </p>
        </div>
      ))}
    </div>
  );
}
