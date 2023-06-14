import { Link } from "react-router-dom";
import { formatPrice } from "../data/products";
import "../styles/product-card.css";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-thumb" style={{ background: product.color }}>
        <span>{product.emoji}</span>
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-rating">⭐ {product.rating.toFixed(1)}</p>
        <div className="product-footer">
          <strong className="product-price">{formatPrice(product.price)}</strong>
        </div>
      </div>
    </article>
  );
}
