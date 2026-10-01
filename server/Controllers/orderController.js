const { Order } = require("../Models/Order");
const Product = require("../models/Product");
const Address = require("../models/Address");


// ==========================================
// CREATE ORDER - USER
// ==========================================

const createOrder = async (req, res) => {
    try {

        // 1. Get data from frontend
        const {
            orderItems,
            paymentMethod,
            totalPrice,
            balanceTotal
        } = req.body;


        // 2. Get default address
        const shippingAddress = await Address.findOne({
            user: req.userId,
            isDefault: true,
        });


        // 3. Check address
        if (!shippingAddress) {
            return res.status(400).json({
                message: "No default address found",
            });
        }


        // 4. Check stock
        for (const item of orderItems) {

            const product = await Product.findById(item.product);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found",
                });
            }

            if (product.quantity < item.quantity) {
                return res.status(400).json({
                    message: `${product.title} is out of stock`,
                });
            }
        }


        // 5. Reduce stock
        for (const item of orderItems) {

            await Product.findByIdAndUpdate(
                item.product,
                {
                    $inc: {
                        quantity: -item.quantity,
                    },
                }
            );
        }


        // 6. Create order
        const order = await Order.create({
            user: req.userId,
            orderItems,
            shippingAddress: shippingAddress._id,
            paymentMethod,
            paymentStatus: "Pending",
            totalPrice,
            balanceTotal,
        });


        // 7. Send response
        res.status(201).json(order);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
};



// ==========================================
// GET USER'S ORDERS - USER
// ==========================================

const getOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            user: req.userId
        })
            .populate("orderItems.product")
            .populate("shippingAddress")
            .sort({ createdAt: -1 });


        res.status(200).json(orders);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
};



// ==========================================
// GET ALL ORDERS - ADMIN
// ==========================================

const getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find()

            // USER DETAILS
            .populate({
                path: "user",
                select: "name email phone"
            })

            // SHIPPING ADDRESS
            .populate({
                path: "shippingAddress",
                select:
                    "type fullName phone address city state landmark pincode"
            })

            // PRODUCT DETAILS
            .populate({
                path: "orderItems.product",
                select:
                    "title price salePrice image category",
                populate: {
                    path: "category",
                    select: "name"
                }
            })

            .sort({ createdAt: -1 });


        res.status(200).json(orders);

    } catch (err) {

        console.log("Get all orders error:", err);

        res.status(500).json({
            message: err.message,
        });

    }
};



// ==========================================
// GET SINGLE ORDER - ADMIN
// ==========================================

const getSingleOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id)

            // USER
            .populate({
                path: "user",
                select: "name email phone"
            })

            // ADDRESS
            .populate({
                path: "shippingAddress",
                select:
                    "type fullName phone address city state landmark pincode"
            })

            // PRODUCTS
            .populate({
                path: "orderItems.product",
                select:
                    "title price salePrice image category",
                populate: {
                    path: "category",
                    select: "name"
                }
            });


        if (!order) {

            return res.status(404).json({
                message: "Order not found"
            });

        }


        res.status(200).json(order);

    } catch (err) {

        console.log("Get single order error:", err);

        res.status(500).json({
            message: err.message,
        });

    }
};




const updateOrderItemStatus = async (req, res) => {
  try {

    const { orderId, itemId } = req.params;
    const { status } = req.body;

    const order = await Order.findById(orderId)
      .populate("orderItems.product")
      .populate("user");

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    const item = order.orderItems.id(itemId);

    if (!item) {
      return res.status(404).json({
        message: "Order item not found"
      });
    }

    item.status = status;

    await order.save();

    const updatedOrder = await Order.findById(orderId)
      .populate("orderItems.product")
      .populate("user");

    res.status(200).json({
      message: "Product status updated",
      order: updatedOrder
    });

  } catch (error) {

    console.log("Item status error:", error);

    res.status(500).json({
      message: "Failed to update product status"
    });
  }
};

// Statuses that happen before an item has shipped - cancel is allowed here
const PRE_SHIPPING_STATUSES = ["Pending", "Processing"];


// ==========================================
// CANCEL ORDER ITEM - USER
// Only allowed while the item hasn't shipped yet.
// Always restores stock, since the item never left the warehouse.
// ==========================================

const cancelOrderItem = async (req, res) => {
  try {
    const { orderId, itemId } = req.params;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Ownership check - only the order's owner can cancel it
    if (order.user.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized to modify this order" });
    }

    const item = order.orderItems.id(itemId);

    if (!item) {
      return res.status(404).json({ message: "Order item not found" });
    }

    if (!PRE_SHIPPING_STATUSES.includes(item.status)) {
      return res.status(400).json({
        message: "This item can no longer be cancelled"
      });
    }

    await Product.findByIdAndUpdate(item.product, {
      $inc: { quantity: item.quantity }
    });

    item.status = "Cancelled";

    await order.save();

    const updatedOrder = await Order.findById(orderId)
      .populate("orderItems.product")
      .populate("shippingAddress")
      .populate("user");

    res.status(200).json({
      message: "Order cancelled",
      order: updatedOrder
    });

  } catch (error) {
    console.log("Cancel order error:", error);
    res.status(500).json({ message: "Failed to cancel order" });
  }
};


const returnOrderItem = async (req, res) => {
  try {
    const { orderId, itemId } = req.params;
    const { reason, notes } = req.body;

    if (!reason || reason === "Select a reason") {
      return res.status(400).json({ message: "Return reason is required" });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Ownership check - only the order's owner can return it
    if (order.user.toString() !== req.userId) {
      return res.status(403).json({ message: "Not authorized to modify this order" });
    }

    const item = order.orderItems.id(itemId);

    if (!item) {
      return res.status(404).json({ message: "Order item not found" });
    }

    if (item.status !== "Delivered") {
      return res.status(400).json({
        message: "Only delivered items can be returned"
      });
    }

    const isDefective = reason === "Damaged Product";

    if (!isDefective) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { quantity: item.quantity }
      });
    }

    item.status = "Returned";
    item.returnReason = reason;
    item.returnNotes = notes || "";

    await order.save();

    const updatedOrder = await Order.findById(orderId)
      .populate("orderItems.product")
      .populate("shippingAddress")
      .populate("user");

    res.status(200).json({
      message: "Return submitted",
      order: updatedOrder
    });

  } catch (error) {
    console.log("Return order error:", error);
    res.status(500).json({ message: "Failed to submit return" });
  }
};


// Update your module.exports to also include:
// cancelOrderItem,
// returnOrderItem

module.exports = {
    createOrder,
    getOrders,

    // ADMIN
    getAllOrders,
    getSingleOrder,
    updateOrderItemStatus,

    cancelOrderItem,
returnOrderItem
};