import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
// import axios from 'axios';
import API from "../services/api";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

    useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/api/products");
        console.log("Products from Api:",res.data);
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
    // Optional: Save cart to backend
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-3 gap-6">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product._id} product={product} addToCart={addToCart} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
      <div>
        <h2>Cart ({cart.length})</h2>
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>{item.name} - ₹{item.price}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Home;
