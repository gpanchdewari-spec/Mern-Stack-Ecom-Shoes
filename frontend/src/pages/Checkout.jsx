import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useApp } from "../context/AppContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, user } = useApp();
  const [address, setAddress] = useState({ address: "", city: "", postalCode: "", country: "India" });

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const submit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login first");
      return navigate("/login");
    }

    await api.post("/orders", {
      items: cart.map(({ _id, name, image, price, quantity }) => ({
        product: _id, name, image, price, quantity
      })),
      shippingAddress: address,
      paymentMethod: "COD",
      totalPrice
    });

    localStorage.removeItem("cart");
    alert("Order placed successfully");
    navigate("/orders");
  };

  return (
    <form className="checkout" onSubmit={submit}>
      <h1>Checkout</h1>
      {Object.keys(address).map((key) => (
        <input
          key={key}
          placeholder={key}
          value={address[key]}
          required
          onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
        />
      ))}
      <h2>Total: ₹{totalPrice}</h2>
      <button>Place Order - Cash on Delivery</button>
    </form>
  );
}