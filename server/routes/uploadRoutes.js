const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload"); // 👈 fixed path + no destructuring
const { uploadImage } = require("../Controllers/uploadController");

router.post("/upload", upload.single("image"), uploadImage);

module.exports = router;