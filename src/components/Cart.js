import { useState } from "react";

function Cart({ cart, removeFromCart }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function sendToWhatsApp() {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    if (!name || !phone) {
      alert("Please enter your name and phone number");
      return;
    }

    const orderItems = cart
      .map(item => `${item.name} x ${item.quantity}`)
      .join("\n");

    const message = `
🍗 American Wings Order 🍗
Name: ${name}
Phone: ${phone}

Items:
${orderItems}

Total: $${total.toFixed(2)}
`;

    const whatsappNumber = "3157664008"; // 🔁 replace with real number
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <strong>{item.name}</strong> x {item.quantity} = $
          {(item.price * item.quantity).toFixed(2)}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <div style={{ marginTop: "20px" }}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={e => setName(e.target.value)}
              style={{ display: "block", marginBottom: "10px" }}
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              style={{ display: "block", marginBottom: "10px" }}
            />
          </div>

          <h3>Total: ${total.toFixed(2)}</h3>

          <button onClick={sendToWhatsApp}>
            Order via WhatsApp
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
