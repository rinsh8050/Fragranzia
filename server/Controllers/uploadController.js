const uploadImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    res.status(200).json({
      message: "Image uploaded successfully",
      imageUrl: req.file.path,       // Cloudinary URL
      publicId: req.file.filename,   // Cloudinary public_id (useful for deleting later)
    });
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

module.exports = { uploadImage };