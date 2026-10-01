import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./pages/user/App.jsx";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import { WishlistProvider } from "./contexts/WishlistContext.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { ProductProvider } from "./contexts/ProductContext.jsx";
import { CategoryProvider } from "./contexts/CategoryContext.jsx";

createRoot(document.getElementById("root")).render(
   
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <CategoryProvider>
    <ProductProvider>
    <CartProvider>
      <WishlistProvider>
      <App />
      </WishlistProvider>
    </CartProvider>
    </ProductProvider>
    </CategoryProvider>
    </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);