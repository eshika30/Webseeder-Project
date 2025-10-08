import ProductCard from "../components/ProductCard";

const products = [
  { name: "Matte Lipstick", price: 499, img: "https://images.unsplash.com/photo-1631214524049-0ebbbe6d81aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1hdHRlJTIwbGlwc3RpY2t8ZW58MHx8MHx8fDA%3D" },
  { name: "Rose Face Serum", price: 899, img: "https://plus.unsplash.com/premium_photo-1679134540232-c6e66ceee11c?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { name: "Hydrating Cream", price: 799, img: "https://images.unsplash.com/photo-1757860239793-aa7e2e4dade0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNyZWFtZXxlbnwwfHwwfHx8MA%3D%3D" },
  { name: "Glow Compact", price: 699, img: "https://plus.unsplash.com/premium_photo-1676818430931-b822bcc41dd7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y29tcGFjdHxlbnwwfHwwfHx8MA%3D%3D" },
];

export default function Shop() {
  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "1rem" }}>Shop Products</h2>
      <div className="products">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </div>
  );
}