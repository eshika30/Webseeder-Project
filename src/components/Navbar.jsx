import { Link } from "react-router-dom";
import { ShoppingBag, ShoppingCart, History, Home } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 style={{ color: "black" }}>Sugar&Pop</h2>
      <div className="nav-links">
        <Link to="/"><Home size={18}/> Home</Link>
        <Link to="/shop"><ShoppingBag size={18}/> Shop</Link>
        <Link to="/cart"><ShoppingCart size={18}/> Cart</Link>
        <Link to="/history"><History size={18}/> History</Link>
      </div>
    </nav>
   
  );
}