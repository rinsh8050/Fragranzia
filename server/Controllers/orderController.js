const { Order } = require("../Models/Order");
const Product = require("../models/Product");
const Address = require("../models/Address");
const razorpay = require("../utils/razorpay");



// ==========================================
// CREATE ORDER - USER
// ==========================================

const crypto = require("crypto");

// Your page sends "Cash on Delivery", not "COD"
const isCOD = (method) => method === "COD" || method === "Cash on Delivery";

const restoreStock = async (items) => {
    for (const item of items) {
        await Product.findByIdAndUpdate(item.product, {
            $inc: { quantity: item.quantity },
        });
    }
};

const safeEqualHex = (a, b) => {
    const bufA = Buffer.from(String(a), "hex");
    const bufB = Buffer.from(String(b), "hex");
    return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
};

const createOrder = async (req, res) => {
    try {
        const {paymentMethod, currency="INR"}=req.body;
        // 1. Get data from frontend
        const {
            orderItems,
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

        let razorpayOrder = null;

        // Create one Razorpay order if payment is not COD
        // (your page sends "Cash on Delivery", so both names are checked)
        if (paymentMethod !== "COD" && paymentMethod !== "Cash on Delivery") {
            try {
                const options = {
                    amount: Math.round(totalPrice * 100), // in paise
                    currency,
                    receipt: `receipt_${order._id}`,
                };

                razorpayOrder = await razorpay.orders.create(options);
            } catch (err) {
                // Razorpay failed: undo the stock change and the order
                for (const item of orderItems) {
                    await Product.findByIdAndUpdate(item.product, {
                        $inc: { quantity: item.quantity },
                    });
                }
                await Order.findByIdAndDelete(order._id);

                return res
                    .status(500)
                    .json({ message: "Razorpay order creation failed" });
            }

            // Save razorpay ID on the order (needed later to verify the payment)
            order.razorpayOrderId = razorpayOrder.id;
            await order.save();
        }

        // 7. Send response
        res.status(201).json({
            success: true,
            paymentMethod,
            order,
            razorpayOrder: razorpayOrder || null,
            key: process.env.RAZORPAY_KEY_ID,
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
};

// ==========================================
// VERIFY PAYMENT - USER
// Called by the frontend after Razorpay Checkout succeeds
// ==========================================

const verifyPayment = async (req, res) => {
    try {
        const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({ message: "Missing payment details" });
        }

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ message: "Order not found" });

        if (order.user.toString() !== req.userId) {
            return res.status(403).json({ message: "Not authorized to modify this order" });
        }

        if (order.paymentStatus === "Paid") {
            return res.status(200).json({ success: true, message: "Payment verified", order });
        }
        
        if (order.razorpayOrderId !== razorpay_order_id) {
            return res.status(400).json({ message: "Payment does not match this order" });
        }

        const expected = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");

        if (!safeEqualHex(expected, razorpay_signature)) {
            return res.status(400).json({ message: "Payment verification failed" });
        }

        order.paymentStatus = "Paid";
        order.paidAt = new Date();
        order.razorpayPaymentId = razorpay_payment_id;
        order.razorpaySignature = razorpay_signature;
        await order.save();

        res.status(200).json({ success: true, message: "Payment verified", order });
    } catch (error) {
        console.log("Verify payment error:", error);
        res.status(500).json({ message: "Failed to verify payment" });
    }
};


// ==========================================
// CANCEL UNPAID ORDER - USER
// Called when the user closes Checkout without paying
// ==========================================

const cancelUnpaidOrder = async (req, res) => {
    try {
        const { orderId } = req.body;

        const order = await Order.findById(orderId);
        if (!order) return res.status(404).json({ message: "Order not found" });

        if (order.user.toString() !== req.userId) {
            return res.status(403).json({ message: "Not authorized to modify this order" });
        }

              // Only online orders that are still waiting for payment
        if (isCOD(order.paymentMethod) || order.paymentStatus !== "Pending") {
            return res.status(200).json({ message: "No change", order });
        }

        const activeItems = order.orderItems.filter((item) => item.status !== "Cancelled");
        await restoreStock(activeItems);

        activeItems.forEach((item) => {
            item.status = "Cancelled";
        });
        order.paymentStatus = "Failed";
        await order.save();

        res.status(200).json({ message: "Unpaid order cancelled", order });
    } catch (error) {
        console.log("Cancel unpaid order error:", error);
        res.status(500).json({ message: "Failed to cancel unpaid order" });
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
    verifyPayment,
    cancelUnpaidOrder,
    getOrders,

    // ADMIN
    getAllOrders,
    getSingleOrder,
    updateOrderItemStatus,

    cancelOrderItem,
    returnOrderItem
};