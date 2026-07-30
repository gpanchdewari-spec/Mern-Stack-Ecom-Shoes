import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function ProductCard({ product }) {
  const { addToCart } = useApp();

  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product._id}`}>
          <img src={product.image} alt={product.name} />
        </Link>

        <span className="product-badge">NEW</span>
        <button className="wishlist">♡</button>
      </div>

      <div className="product-info">
        <p className="category">{product.category}</p>

        <h3>{product.name}</h3>

        <div className="rating">
          ⭐⭐⭐⭐⭐ <span>(4.8)</span>
        </div>

        <div className="price-cart">
          <h2>₹{product.price}</h2>

          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}