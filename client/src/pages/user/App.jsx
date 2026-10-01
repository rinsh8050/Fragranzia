import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Products from "./Products";
import Cart from "./Cart";
import Login from "./Login";
import Register from "./Register";
import Product from "../admin/Product";
import "./App.css";
import ProductDetails from "./Productdetails";
import SinglePayment1 from "./SinglePayment1";
import Payment2 from "./Payment2";
import Productlist from "../admin/Productlist";
import Catlist from "../admin/Catlist";
import Profile from "./Profile";
import Address from "./Address";
import Orders from "./Orders";
import Wishlist from "./Wishlist";
import Customers from "../admin/Customers";
import OrderAdmin from "../admin/OrderAdmin";
import Dashboard from "../admin/Dashboard";
import AdminProtectedRoute from "../../components/protected-route/AdminProtectedRoute";
import UserProtectedRoute from "../../components/protected-route/UserProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Public routes — anyone can access, no login required */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetails />} />

      {/* User-only routes — must be logged in */}
      <Route element={<UserProtectedRoute />}>
        <Route path="/cart" element={<Cart />} />
        <Route path="/purchase/:id" element={<SinglePayment1 />} />
        <Route path="/payment" element={<Payment2 />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/address" element={<Address />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Route>

      {/* Admin-only routes */}
      <Route element={<AdminProtectedRoute />}>
        <Route path="/addprdct" element={<Product />} />
        <Route path="/productlist" element={<Productlist />} />
        <Route path="/adcategory" element={<Catlist />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/orderadmin" element={<OrderAdmin />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}
export default App;