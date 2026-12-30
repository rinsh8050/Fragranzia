const express = require("express");
const {createProduct, getProducts,updateProduct,getUserProduct} = require("../Controllers/taskControllers");
const upload = require("../middleware/upload");
const isAdmin = require("../middleware/isAdmin");
const checkAuth = require("../middleware/authMiddleware");

const router = express.Router();



router.post("/", checkAuth, isAdmin, upload.single("image"), createProduct);


router.get("/user", getUserProduct);

router.get("/", getProducts);

router.put("/:id", checkAuth, isAdmin, upload.single("image"), updateProduct);






module.exports = router;


