import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")) || null);

  const fetchProducts = async (params = {}) => {
    const { data } = await api.get("/products", { params });
    setProducts(data);
  };

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item._id === product._id);
      if (found) {
        return current.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item._id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return removeFromCart(id);
    setCart((current) =>
      current.map((item) => item._id === id ? { ...item, quantity } : item)
    );
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    fetchProducts();
  }, []);
  

  return (
    <AppContext.Provider value={{
      products,
      fetchProducts,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      user,
      setUser,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );


  
}

export const useApp = () => useContext(AppContext);