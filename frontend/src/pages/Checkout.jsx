import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useApp } from "../context/AppContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, user } = useApp();

  const [address, setAddress] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "India",
  });

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const submit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login first");
      return navigate("/login");
    }

    try {
      await api.post("/orders", {
        items: cart.map((item) => ({
          product: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        paymentMethod: "COD",
        totalPrice,
      });

      localStorage.removeItem("cart");

      alert("🎉 Order placed successfully!");

      navigate("/orders");
    } catch (error) {
      console.error(error);
      alert("Failed to place order");
    }
  };

  return (
    <form className="checkout" onSubmit={submit}>
      <h1>Checkout</h1>

      <input
        type="text"
        placeholder="Full Name"
        value={address.fullName}
        required
        onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        value={address.email}
        required
        onChange={(e) => setAddress({ ...address, email: e.target.value })}
      />

      <input
        type="tel"
        placeholder="Phone Number"
        value={address.phone}
        required
        onChange={(e) => setAddress({ ...address, phone: e.target.value })}
      />

      <input
        type="text"
        placeholder="Address"
        value={address.address}
        required
        onChange={(e) => setAddress({ ...address, address: e.target.value })}
      />

      <input
        type="text"
        placeholder="City"
        value={address.city}
        required
        onChange={(e) => setAddress({ ...address, city: e.target.value })}
      />

      <input
        type="text"
        placeholder="Postal Code"
        value={address.postalCode}
        required
        onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
      />

      <input
        type="text"
        placeholder="Country"
        value={address.country}
        required
        onChange={(e) => setAddress({ ...address, country: e.target.value })}
      />

      <hr />

      <h2>Order Summary</h2>

      {cart.map((item) => (
        <div
          key={item._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <span>
            {item.name} × {item.quantity}
          </span>

          <span>₹{item.price * item.quantity}</span>
        </div>
      ))}

      <hr />

      <h2>Total: ₹{totalPrice}</h2>

      <button type="submit">Place Order (Cash on Delivery)</button>
    </form>
  );
}
