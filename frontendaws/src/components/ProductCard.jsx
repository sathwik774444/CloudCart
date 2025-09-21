import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../services/api"; // axios instance
import '../styles/products.css'

const ProductCard = ({ product }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAddToCart = async () => {
    if (!user) {
      // Not logged in → redirect to login
      navigate("/login");
      return;
    }

    try {
      await API.post("/cart/add", { productId: product._id }); 
      alert("Added to cart!");
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("❌ Could not add to cart.");
    }
  };

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
