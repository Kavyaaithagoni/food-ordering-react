import { useState } from "react";
import Home from "./pages/Home";
import Menu from "./components/Menu";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(item) {
    setCart(prevCart => {
      const existing = prevCart.find(i => i.id === item.id);

      if (existing) {
        return prevCart.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prevCart, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Home />
      <Menu addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} />
    </div>
  );
}

export default App;
