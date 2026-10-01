import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext"; // adjust path to match your project

const AdminNavBar = () => {
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("userId");
    localStorage.removeItem("profileImage");

    setAuth({});

    navigate("/login");
  };

  return (
    <div className="admin-navbar">
      <h2>Dashtar</h2>
      <ul className="ad-navlinks">
        <li><img src="/icons8-dashboard-32 (1).png" alt="" height="18px" width="18px" /><Link to="/dashboard">Dashboard</Link></li>
        <li><img src="/icons8-apps-24 (1).png" alt="" height="18px" width="18px" /><Link to="/productlist">Product</Link></li>
        <li><img src="/icons8-geometric-figures-24 (1).png" alt="" height="18px" width="18px" /><Link to="/adcategory">Categories</Link></li>
        <li><img src="/icons8-customers-24.png" alt="" height="18px" width="18px" /><Link to="/customers">Customers</Link></li>
        <li><img src="/icons8-cart-24 (1).png" alt="" height="18px" width="18px" /><Link to="/orderadmin">Orders</Link></li>
        
      </ul>
      <div className="logout">
        <button  onClick={handleLogout}>
          <img src="/icons8-logout-48.png" alt="" height="18px" width="18px" />
          Log Out
        </button>
      </div>
    </div>
  );
};

export default AdminNavBar;