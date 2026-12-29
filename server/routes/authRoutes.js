
const express = require("express");
const checkAuth = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/isAdmin");
const { register, home, login, updateCart, getCart, getWishlist,saveWishlist , updateProfile,
  getProfile,addAddress,getAddress,updateAddress} = require("../controllers/authController");
const {
  getAllUsers,
  toggleUserBlock,
  getSingleUser
} = require("../Controllers/userController");
const router = express.Router();

router.post("/register",register);

router.post("/login", login);

router.get("/home", checkAuth, home);
router.put("/cart", checkAuth, updateCart);
router.get("/cart", checkAuth, getCart);
router.get("/wlist", checkAuth, getWishlist);
router.put("/wlist", checkAuth, saveWishlist);
router.put("/profile", checkAuth,updateProfile);
router.get("/profile",checkAuth,getProfile);
router.post("/address", checkAuth, addAddress);

router.get("/address", checkAuth, getAddress);

router.put("/address/:id", checkAuth, updateAddress);

router.get("/users", checkAuth, isAdmin, getAllUsers);
router.get("/users/:id", checkAuth, isAdmin, getSingleUser);
router.put("/users/:id/block", checkAuth, isAdmin, toggleUserBlock);
module.exports = router;
