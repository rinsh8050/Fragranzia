const Product = require("../Models/Product");
const Category = require("../Models/Category");


//product

const createProduct = async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      image: req.file.path, // 👈 changed from req.file.filename
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const getProducts= async (req, res) => {
  try{
    const products = await Product.find().populate("category");
     console.log("Products from DB:", products);
    res.status(200).json(products);
  }catch (error){
    res.status(500).json({message: error.message})

  }
}
const getUserProduct = async (req, res) => {
  try {
    const products = await Product.find({
      isBlocked: false,
    }).populate("category");

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  console.log("Body:", req.body);
console.log("File:", req.file);
  try {
    const updateData = {
      title: req.body.title,
      price: req.body.price,
      salePrice: req.body.salePrice,
      quantity: req.body.quantity,
      tags: req.body.tags,
      category: req.body.category,
      offer: req.body.offer,
      description: req.body.description,
      isBlocked: req.body.isBlocked,
    };

  if (req.file) {
  updateData.image = req.file.path; // 👈 changed from req.file.filename
}

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.status(200).json(product);

   } catch (error) {
  console.error(error);
  res.status(500).json({
    message: error.message,
    stack: error.stack,
  });
}
};

//category
const createCategory = async(req,res)=>{
  try{
  const category = await Category.create(req.body);
  res.status(201).json(category);
}catch(error){
  res.status(400).json({message:error.message})
}}

const getCategory= async (req,res)=>{
  try{ 
    const categories = await Category.find();
    res.status(200).json(categories);
}catch(errror){
  res.json(500).json({message:error.message})
}}

const updateCategory = async (req,res)=>{
  try{
    const updateCdata={
      name:req.body.name,
      description:req.body.description,
      isBlocked: req.body.isBlocked,
    };
    const category =  await Category.findByIdAndUpdate(
      req.params.id,
      updateCdata,
      {new:true}
    );
    res.status(200).json(category);
  }catch(error){
      console.error(error);
  res.status(500).json({
    message: error.message,
    stack: error.stack,
  });
  }
};

const getUserCategory = async (req, res) => {
  try {
    const category = await Category.find({
      isBlocked: false,
    });

    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  
  createProduct,
  getProducts,
  updateProduct,
  createCategory,
  getCategory,
  getUserProduct,
  updateCategory,
  getUserCategory
  
};



// const Product = require("../models/Product");

// exports.createProduct = async (req, res) => {
//   try {
//     const { name, price } = req.body;

//     const product = new Product({
//       name,
//       price,
//       image: req.file.filename
//     });

//     await product.save();

//     res.status(201).json({ success: true, product });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };