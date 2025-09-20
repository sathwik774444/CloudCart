import React, { useEffect, useState, useContext } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/api/products");
      console.log(data); // check in browser console
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  fetchProducts();
}, []);



  return (
    <div className="products-page">
      <h1>Products</h1>
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAdd={() => addToCart(product)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductPage;
