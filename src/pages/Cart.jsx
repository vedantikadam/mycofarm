import { useNavigate } from "react-router-dom";

export default function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
}) {
  const navigate = useNavigate();

  if (!cart || cart.length === 0) {
    return <h2 style={{ padding: "20px" }}>Your cart is empty</h2>;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
          }}
        >
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => decreaseQty(item.id)}>-</button>

            <strong>{item.quantity}</strong>

            <button onClick={() => increaseQty(item.id)}>+</button>

            <button
              onClick={() => removeItem(item.id)}
              style={{ marginLeft: "auto", color: "red" }}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      {/* ✅ GO TO CHECKOUT BUTTON */}
      <button
        className="btn btn-primary"
        style={{ marginTop: "20px", width: "100%" }}
        onClick={() => navigate("/checkout")}
      >
        Go to Checkout
      </button>
    </div>
  );
}
