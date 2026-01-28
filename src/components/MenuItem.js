function MenuItem({ item }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{item.name}</h3>
      <p>${item.price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default MenuItem;
