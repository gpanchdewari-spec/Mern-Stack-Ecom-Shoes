import { useEffect, useState } from "react";
import api from "../api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

useEffect(() => {
  api.get("/orders/my").then((res) => {
    setOrders(res.data.orders);
  });
}, []);
  return (
    <section className="my-order">
      <h1>My Orders</h1>
      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <p>Order ID: {order._id}</p>
          <h3>Total: ₹{order.totalPrice}</h3>
          <p>Status: {order.isDelivered ? "Delivered" : "Processing"}</p>
        </div>
      ))}
    </section>
  );
}