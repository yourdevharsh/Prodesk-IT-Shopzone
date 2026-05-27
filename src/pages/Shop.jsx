import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loader">Loading inventory...</div>;

  return (
    <div className="shop-container">
      <h2>Product Inventory</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.thumbnail} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">${product.price}</p>
            <Link to={`/product/${product.id}`} className="btn-secondary">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
