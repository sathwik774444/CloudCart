import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import api from "../api";
import { AuthContext } from "../context/AuthContext";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    api.get(`/products`).then(res => {
      const found = res.data.find(p => p._id === id);
      setProduct(found);
    });
  }, [id]);

  const addToCart = async () => {
    await api.post("/orders", {
      products: [{ product: product._id, quantity: 1 }],
      total: product.price
    }, { headers: { Authorization: `Bearer ${token}` } });
    alert("Order placed!");
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-details">
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>${product.price}</p>
      {token && <button onClick={addToCart}>Buy Now</button>}
    </div>
  );
}

