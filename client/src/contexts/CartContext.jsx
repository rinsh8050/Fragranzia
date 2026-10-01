import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../service/UserService";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const { getCart, putCart } = UserService();
  const navigate = useNavigate();

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [cartLoaded, setCartLoaded] = useState(false);

  // ---------------- Add to Cart ----------------
const addToCart = (product) => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return false;   // 👈 tell the caller it did NOT add anything
  }

  const exist = cart.find(item => item._id === product._id);

  if (exist) {
    setCart(
      cart.map(item =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }

  return true;   // 👈 tell the caller it succeeded
};

  // ---------------- Increase ----------------

  const increaseQty = (id) => {
    setCart(
      cart.map(item =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ---------------- Decrease ----------------

  const decreaseQty = (id) => {
    setCart(
      cart
        .map(item =>
          item._id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // -------------- clear cart ----------------

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  // ---------------- Remove ----------------

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item._id !== id));
  };

  // ---------------- Save ----------------

  const saveCart = async () => {
    try {
      await putCart(cart);
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- Fetch ----------------

  const fetchCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setCartLoaded(true); // nothing to fetch, but mark as "ready"
      return;
    }

    try {
      const res = await getCart();

      const cartItems = res.data.map(item => ({
        _id: item.product._id,
        title: item.product.title,
        price: item.product.price,
        salePrice: item.product.salePrice,
        image: item.product.image,
        quantity: item.quantity,
      }));

      setCart(cartItems);
      setCartLoaded(true);

    } catch (err) {
      console.log(err);
      setCartLoaded(true);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!cartLoaded || !token) return;

    localStorage.setItem("cart", JSON.stringify(cart));
    saveCart();
  }, [cart, cartLoaded]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        fetchCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);