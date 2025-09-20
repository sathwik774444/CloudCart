import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

//pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
// import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';

function App() {
  return (
       <Router>
        <Navbar />
        <Routes>
          {/*Public Routes*/}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/" element={<HomePage />} />
          {/* Protected Routes */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
          {/* <Route path="/product/:id" 
          element={
              <ProtectedRoute>
                <ProductPage />
              </ProtectedRoute>
            } 
          /> */}
        </Routes>
      </Router>
  );
}

export default App;