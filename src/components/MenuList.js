import menuData from "../data/menuData";
import MenuItem from "./MenuItem";

function MenuList() {
  return (
    <div>
      <h2>Menu</h2>
      {menuData.map(item => (
        <MenuItem key={item.id} item={item} />
      ))}
    </div>
  );
}

export default MenuList;
