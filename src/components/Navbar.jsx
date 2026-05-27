import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { cartCount } = useCart();
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">ShopZone</Link>
      </div>
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <Link to="/cart" className="cart-link">
            Cart <span className="cart-badge">{cartCount}</span>
          </Link>
        </li>
        <li>
          {isAuthenticated ? (
            <button onClick={logout} className="nav-btn">
              Logout
            </button>
          ) : (
            <Link to="/login" className="nav-btn">
              Login
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
