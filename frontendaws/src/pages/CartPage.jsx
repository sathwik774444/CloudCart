import { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function CartPage() {
  const [orders, setOrders] = useState([]);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      api.get("/orders/my", {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setOrders(res.data));
    }
  }, [token]);

  return (
    <div className="container">
      <h2>My Orders</h2>
      {orders.map(o => (
        <div key={o._id} className="order-card">
          <p>Total: ${o.total}</p>
          <p>Status: {o.status}</p>
        </div>
      ))}
    </div>
  );
}

