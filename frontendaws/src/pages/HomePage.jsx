// import { useEffect, useState } from "react";
// import api from "../api";
// import ProductCard from "../components/ProductCard";

// export default function HomePage() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     api.get("/products").then(res => setProducts(res.data));
//   }, []);

//   return (
//     <div>
//       <h2>Products</h2>
//       <div style={{ display: "flex", flexWrap: "wrap" }}>
//         {products.map(p => <ProductCard key={p._id} product={p} />)}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then(res => setProducts(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
