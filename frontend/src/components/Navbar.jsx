import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import logo from "../assets/logo.png";
import { MdShoppingCart } from "react-icons/md";

export default function Navbar() {
  const { cart, user, logout } = useApp();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <img src={logo} alt="" />
        <span className="one">Elite</span>
        <span className="two">Feet</span>
      </Link>

      <nav>
        <Link to="/" className="home">Home</Link>
        <Link to="/cart" className="cart">
          <MdShoppingCart className="cart-icon" />
          <span className="cart-count">{cartCount}</span>
        </Link>
        {user ? (
          <>
            <Link to="/orders">Orders</Link>
            {user.isAdmin && <Link to="/admin">Admin</Link>}
            <button onClick={logout} className="link-button">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="link-button">
              Login
            </Link>
            <Link to="/register" className="register-btn">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}