import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="page">
      <div className="container">
        <section className="hero">
          <h1>Find something you love</h1>
          <p>Quality products at honest prices, delivered to your door.</p>
        </section>

        <h2 className="section-title">All products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
