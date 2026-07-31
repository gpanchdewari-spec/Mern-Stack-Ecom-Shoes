import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>ELITE FEET</h2>
          <p>
            Discover quality products, amazing deals, and a better way to shop.
          </p>

          <div className="social-links">
            <a href="https://instagram.com" target="_blank">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank">
              Facebook
            </a>
            <a href="https://twitter.com" target="_blank">
              Twitter
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Shop</h3>
          <Link to="/">All Products</Link>
          <Link to="/">New Arrivals</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/orders">My Orders</Link>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <Link to="/">Contact Us</Link>
          <Link to="/">FAQs</Link>
          <Link to="/">Shipping & Delivery</Link>
          <Link to="/">Return Policy</Link>
        </div>

        <div className="footer-column">
          <h3>Company</h3>
          <Link to="/">About Us</Link>
          <Link to="/">Privacy Policy</Link>
          <Link to="/">Terms & Conditions</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 EliteFeet. All rights reserved.</p>
        <p>Made with ❤️ using Full Stack</p>
      </div>
    </footer>
  );
}
