import { ShoppingCart } from "lucide-react";

export default function ProductCard({ name, price, img }) {
  return (
    <div className="product-card">
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button><ShoppingCart size={16}/> Add to Cart</button>
    </div>
  );
}