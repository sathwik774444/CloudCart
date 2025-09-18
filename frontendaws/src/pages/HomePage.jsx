// import { useEffect, useState } from "react";
// import api from "../api";
// import ProductCard from "../components/ProductCard";

// export default function HomePage() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     api.get("/products").then(res => setProducts(res.data));
//   }, []);

//   return (
//     <div className="container">
//       <h2>Products</h2>
//       <div className="product-grid">
//         {products.map((p) => (
//           <ProductCard key={p._id} product={p} />
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get('/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
    // Optional: Save cart to backend
  };

  return (
    <div>
      <h1>Products</h1>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product._id} product={product} addToCart={addToCart} />
        ))}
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
