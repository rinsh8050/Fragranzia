import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../service/UserService";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

  const { getWlist, putWlist } = UserService();
  const navigate = useNavigate();

  const [wlist, setWlist] = useState(() => {
    const saved = localStorage.getItem("wlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [wloaded, setWloaded] = useState(false);

  // ADD TO WISHLIST
  const addTowlist = (product) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return false;
    }

    setWlist(prev => {
      const exist = prev.some(
        item => String(item._id) === String(product._id)
      );

      if (exist) {
        return prev;
      }

      return [...prev, product];
    });

    return true;
  };

  // REMOVE FROM WISHLIST
  const removeWlist = (id) => {
    setWlist(prev =>
      prev.filter(
        item => String(item._id) !== String(id)
      )
    );
  };

  // SAVE TO BACKEND
  const savewlist = async (list) => {
    try {
      const wishlistData = list.map(item => ({
        product: item._id
      }));

      await putWlist(wishlistData);

    } catch (err) {
      console.log("Wishlist save error:", err);
    }
  };

  // GET WISHLIST
  const fetchwlist = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setWloaded(true); // nothing to fetch, but mark as "ready"
      return;
    }

    try {
      const res = await getWlist();

      const wishlist = res.data.map(item => ({
        _id: item.product._id,
        title: item.product.title,
        price: item.product.price,
        salePrice: item.product.salePrice,
        image: item.product.image,
      }));

      setWlist(wishlist);

      localStorage.setItem(
        "wlist",
        JSON.stringify(wishlist)
      );

      setWloaded(true);

    } catch (err) {
      console.log("Wishlist fetch error:", err);
      setWloaded(true);
    }
  };

  // INITIAL FETCH ON APP LOAD
  useEffect(() => {
    fetchwlist();
  }, []);

  // SAVE WHEN WISHLIST CHANGES
 useEffect(() => {
  const token = localStorage.getItem("token");

  if (!wloaded || !token) return;

  localStorage.setItem(
    "wlist",
    JSON.stringify(wlist)
  );

  savewlist(wlist);

}, [wlist, wloaded]);

  return (
    <WishlistContext.Provider
      value={{
        wlist,
        addTowlist,
        removeWlist,
        fetchwlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () =>
  useContext(WishlistContext);