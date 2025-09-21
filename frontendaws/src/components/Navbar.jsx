import { Link } from "react-router-dom";
import '../styles/Home.css'
function Navbar() {
  return (
     <header class="navbar">
      <div class="logo">
         <Link to="/">ColudCart</Link>
      </div>
      <div class="search-bar">
          <input type="text" placeholder="Search for products..." />
          <button>🔍</button>
      </div>
      <div class="nav-actions">
            <Link to="/login">Login</Link>
            <Link to="/cart">Cart 🛒</Link>
      </div>
    </header>
    
  );
}

export default Navbar;
