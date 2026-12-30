require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/db");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const uploadRoutes = require("./routes/uploadRoutes"); // 👈 add this

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/products", productRoutes);
app.use("/category", categoryRoutes);
app.use("/auth", authRoutes);
app.use("/orders", orderRoutes);
app.use("/api", uploadRoutes); // 👈 add this — endpoint becomes /api/upload

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});