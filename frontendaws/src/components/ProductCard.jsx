// import { Link } from "react-router-dom";

// export default function ProductCard({ product }) {
//   return (
//     <div className="product-card" >
//       <h3>{product.title}</h3>
//       <p>${product.price}</p>
//       <Link to={`/product/${product._id}`}>View</Link>
//     </div>
//   );
// }
import React from 'react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} className="product-image" />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
