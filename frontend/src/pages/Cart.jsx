import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useApp();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty. <Link to="/">Start shopping</Link></p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item._id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                  />
                  <button onClick={() => removeFromCart(item._id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="summary">
            <h2>Total: ₹{total}</h2>
            <Link className="button" to="/checkout">Checkout</Link>
          </div>
        </>
      )}
    </section>
  );
}