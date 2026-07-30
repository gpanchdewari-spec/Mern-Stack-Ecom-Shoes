import { useEffect, useState } from "react";
import api from "../api";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "", description: "", price: "", category: "", image: "", stock: ""
  });

  const load = () => api.get("/products").then((res) => setProducts(res.data));

  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    await api.post("/products", { ...form, price: Number(form.price), stock: Number(form.stock) });
    setForm({ name: "", description: "", price: "", category: "", image: "", stock: "" });
    load();
  };

  const remove = async (id) => {
    await api.delete(`/products/${id}`);
    load();
  };

  return (
    <section>
      <h1>Admin Dashboard</h1>

      <form className="admin-form" onSubmit={create}>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            placeholder={key}
            value={form[key]}
            required
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        ))}
        <button>Add Product</button>
      </form>

      <div className="admin-list">
        {products.map((product) => (
          <div className="admin-row" key={product._id}>
            <span>{product.name} - ₹{product.price}</span>
            <button onClick={() => remove(product._id)}>Delete</button>
          </div>
        ))}
      </div>
    </section>
  );
}