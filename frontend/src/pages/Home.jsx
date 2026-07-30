import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { useApp } from "../context/AppContext";
import Shoe from "../assets/Shoe.png";

export default function Home() {
  const { products, fetchProducts } = useApp();
  const [search, setSearch] = useState("");

  const submit = (e) => {
    e.preventDefault();
    fetchProducts({ search });
  };

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            Walk with Elegance. Perform with Confidence.
          </p>
          <h1>
            Find Your,
            <br />
            <span> Perfect Pair.</span>
          </h1>
          <p>Discover quality products at prices you'll love.</p>
        </div>
        <div className="Left-Banner">
          <img src={Shoe} alt="" className="hero-shoe" />
        </div>
      </section>

      <form className="search" onSubmit={submit}>
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>Search</button>
      </form>

      <section className="section-heading">
        <h2>Latest Products</h2>
        <span>{products.length} products</span>
      </section>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </>
  );
}