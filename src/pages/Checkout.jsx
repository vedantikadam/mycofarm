import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout({ cart, setCart }) {
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // 🧮 TOTAL
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (!address || !phone) {
      alert("Please enter address and phone");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("orders").insert([
      {
        items: cart,
        total,
        address,
        phone,
      },
    ]);

    setLoading(false);

    if (error) {
      console.error(error);
      alert("Order failed");
    } else {
      alert("🎉 Order placed successfully!");
      setCart([]);
      navigate("/");
    }
  };

  return (
    <div className="container">
      <h2>🧾 Checkout</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            gap: "16px",
            marginBottom: "16px",
            borderBottom: "1px solid #eee",
            paddingBottom: "12px",
          }}
        >
          <img
            src={item.image_url || item.image}
            alt={item.name}
            style={{
              width: "80px",
              height: "80px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />

          <div>
            <h4>{item.name}</h4>
            <p>
              ₹{item.price} × {item.quantity}
            </p>
            <strong>₹{item.price * item.quantity}</strong>
          </div>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <div style={{ marginTop: "20px" }}>
        <input
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="form-input"
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="form-input"
          style={{ marginTop: "10px" }}
        />

        <button
          onClick={placeOrder}
          className="btn btn-primary"
          style={{ marginTop: "20px", width: "100%" }}
          disabled={loading}
        >
          {loading ? "Placing order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}
