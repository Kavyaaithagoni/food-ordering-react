import menuData from "../data/menuData";


function Menu(props) {
  const addToCart = props.addToCart;

  return (
    <div>
      <h2>Menu</h2>

      {menuData.map((item) => (
        <div
          key={item.id}
          style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}
        >
          <h3>{item.name}</h3>
          <p>${item.price}</p>
          <button onClick={() => addToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Menu;
