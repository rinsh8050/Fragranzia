const express = require("express");
const {createCategory, getCategory,updateCategory,getUserCategory} = require("../Controllers/taskControllers");

const router = express.Router();



router.post("/", createCategory);
router.get("/", getCategory);
router.get("/user", getUserCategory);

router.put("/:id",updateCategory);





module.exports = router;