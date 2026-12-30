
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Models/User");
const Address = require("../Models/Address");

let register = async (req, res) => {
 
  const { name, email, password } = req.body;

  const userExist = await User.findOne({ email });
  if (userExist) return res.status(400).json({ message: "User exists" });

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({ name, email, password: hashedPassword });

  res.status(201).json({ message: "Registered Successfully" });
}

let login = async (req, res) => {
  const { name, password } = req.body;

  const user = await User.findOne({ name });
  if (!user) return res.status(400).json({ message: "Invalid username" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid Password" });

  const token = jwt.sign(
    { _id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1y" }
  );

  res.json({
    token,
    role: user.role,
    name: user.name,
    userId: user._id,
    image: user.image || "",
  });
};
                                        
let home = (req, res) => {
 
  User.findById(req.userId)
  res.json({ message: "Welcome to Home Page " });
}



const updateCart = async (req, res) => {
  try {
    const { cart } = req.body;

    const total = cart.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    const newCart = cart.map((item) => ({
      product: item._id,
      quantity: item.quantity,
    }));

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        cart: newCart,
        cart_total: total,
      },
      { new: true }
    );

    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};


const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
  .populate("cart.product");
       console.log(JSON.stringify(user.cart, null, 2));

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }


    res.status(200).json(user.cart);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const getWishlist = async (req, res) => {
  const user = await User.findById(req.userId).populate("wlist.product");

  res.json(user.wlist);
};

const saveWishlist = async (req, res) => {
  const { wlist } = req.body;

  const user = await User.findById(req.userId);

  user.wlist = wlist.map(item => ({
    product: item._id,
  }));

  await user.save();
   console.log("Saved wishlist:", JSON.stringify(user.wlist, null, 2));

  res.json({ message: "Wishlist updated" });
};

const updateProfile = async (req, res) => {
  try {
    const { name, email, phone, dob, gender, password } = req.body;

    const updateData = {
      name,
      email,
      phone,
      dob,
      gender,
    };

    // Update password only if user entered a new one
    if (password && password.trim() !== "") {
      updateData.password = await bcrypt.hash(password, 10);
    }

   const user = await User.findByIdAndUpdate(req.userId, updateData, { new: true }).select("-password");


    res.json(user);

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};

const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // Check if this type already has a default
    const existingDefault = await Address.findOne({
      user: req.userId,
      type: req.body.type,
      isDefault: true
    });

    const address = await Address.create({
      ...req.body,
      user: req.userId,

      // First address of each type becomes default
      isDefault: !existingDefault
    });

    res.status(201).json(address);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const getAddress = async (req, res) => {
  try {
    const addresses = await Address.find({
      user: req.userId,
    });

    res.status(200).json(addresses);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateAddress = async (req, res) => {
  try {

    const currentAddress = await Address.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!currentAddress) {
      return res.status(404).json({
        message: "Address not found"
      });
    }

    // If setting this address as default,
    // remove default ONLY from the same address type
    if (req.body.isDefault === true) {

      await Address.updateMany(
        {
          user: req.userId,
          type: currentAddress.type,
          _id: { $ne: req.params.id }
        },
        {
          isDefault: false
        }
      );
    }

    const address = await Address.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      req.body,
      {
        new: true
      }
    );

    res.status(200).json(address);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message
    });
  }
};

   


module.exports = {
  register,
  login,
  home,
  updateCart,
  getCart,
  getWishlist,
  saveWishlist,
  updateProfile,
  getProfile,
  addAddress,
  getAddress,
  updateAddress
};
