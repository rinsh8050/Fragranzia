import { useEffect, useState } from "react";
import UserService from "../../service/UserService";
import { useProduct } from "../../contexts/ProductContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";


const COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#EF4444", "#06B6D4", "#A855F7"];

function Dashboard() {
  const { fetchAdminProduct, productlist } = useProduct();
  const { getAllOrders, getAllUsers, getAdminCategory } = UserService();

  const [orders, setOrders] = useState([]);
  const [customerCount, setCustomerCount] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [ordersRes, categoryRes] = await Promise.all([
        getAllOrders(),
        getAdminCategory(),
      ]);

      setOrders(ordersRes.data);
      setCategories(categoryRes.data);
      await fetchAdminProduct();

      try {
        const usersRes = await getAllUsers();
        setCustomerCount(usersRes.data.length);
      } catch (err) {
        console.log("getAllUsers not available yet:", err);
        setCustomerCount(0);
      }

    } catch (error) {
      console.log("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalOrders = orders.length;

  const totalSales = orders.reduce((sum, order) => {
    const orderTotal = (order.orderItems || []).reduce(
      (itemSum, item) => itemSum + (item.product?.salePrice || 0) * item.quantity,
      0
    );
    return sum + orderTotal;
  }, 0);

  const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split("T")[0]);
    }
    return days;
  };

  const last7Days = getLast7Days();

  const weeklyData = last7Days.map((dateStr) => {
    const count = orders.filter((order) => {
      const orderDate = new Date(order.createdAt).toISOString().split("T")[0];
      return orderDate === dateStr;
    }).length;

    return { date: dateStr, orders: count };
  });

  const categoryMap = {};
  categories.forEach((cat) => {
    categoryMap[cat._id] = cat.name;
  });

  const categorySalesMap = {};

  orders.forEach((order) => {
    (order.orderItems || []).forEach((item) => {
      const catId =
        item.product?.category?._id || item.product?.category;
      const catName = categoryMap[catId] || "Other";
      const itemTotal = (item.product?.salePrice || 0) * item.quantity;

      categorySalesMap[catName] = (categorySalesMap[catName] || 0) + itemTotal;
    });
  });

  const categoryData = Object.entries(categorySalesMap).map(([name, value]) => ({
    name,
    value,
  }));

  if (loading) {
    return <h2 style={{ padding: "40px" }}>Loading dashboard...</h2>;
  }

  return (
    <div className="adform">

      <div className="dash-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="status-pill">System Status: Online</div>
      </div>

      <div className="stat-cards">

        <div className="stat-card">
          <p className="stat-label">TOTAL SALES</p>
          <div className="stat-row">
            <h2>₹{totalSales.toLocaleString()}</h2>
            <div className="stat-icon sales">$</div>
          </div>
          <p className="stat-sub">Realistic Store Total</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">TOTAL ORDERS</p>
          <div className="stat-row">
            <h2>{totalOrders}</h2>
            <div className="stat-icon orders">🛍</div>
          </div>
          <p className="stat-sub">AOV: ₹{avgOrderValue.toFixed(0)}</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">PRODUCTS</p>
          <div className="stat-row">
            <h2>{productlist.length}</h2>
            <div className="stat-icon products">📦</div>
          </div>
          <p className="stat-sub">Live in Catalog</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">CUSTOMERS</p>
          <div className="stat-row">
            <h2>{customerCount}</h2>
            <div className="stat-icon customers">👥</div>
          </div>
          <p className="stat-sub">Registered Accounts</p>
        </div>

      </div>

      <div className="chart-row">

        <div className="chart-box">
          <div className="chart-header">
            <h3>Weekly Orders Overview</h3>
            <span className="realtime-pill">Realtime Sync</span>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#4F46E5"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Sales by Category</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={2}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;