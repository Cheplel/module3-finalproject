import ProductList from "../components/ProductList";
import { useState, useEffect } from "react";

const Menu = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]); // Good initial state!

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        // FIX: If data is a direct array, use it. Otherwise, fallback to data.products
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  // Safe filtering now that products is guaranteed to be an array
  const filteredProducts = products ? products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  ) : [];

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-2 py-1 mb-4"
      />

      <ProductList products={filteredProducts} />
    </div>
  );
};

export default Menu;

