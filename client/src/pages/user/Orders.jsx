import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import UserService from "../../service/UserService";
import { useProduct } from "../../contexts/ProductContext";
import Navbar from "../../components/common/Navbar";
import useAxiosPrivate from "../../hooks/useAxiosPrivate"; // adjust path to match your project


const RETURN_REASONS = [
  "Select a reason",
  "Damaged Product",
  "Wrong Item",
  "Late Delivery",
  "Other"
];

// Statuses that happen before the item ships - cancel is allowed here
const PRE_SHIPPING_STATUSES = ["Pending", "Processing"];

const Orders = () => {
  const { getOrders } = UserService();
  const { setSearch, search } = useProduct();
  const axiosPrivate = useAxiosPrivate();

  const [orders, setOrders] = useState([]);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnReason, setReturnReason] = useState("Select a reason");
  const [returnNotes, setReturnNotes] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getOrders();
      setOrders(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================================
  // OPEN / CLOSE - ORDER DETAILS MODAL
  // =========================================

  const openDetails = (order, item) => {
    setSelectedOrder(order);
    setSelectedItem(item);
    setShowDetails(true);
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedOrder(null);
    setSelectedItem(null);
  };

  // =========================================
  // OPEN / CLOSE - RETURN MODAL
  // =========================================

  const openReturnModal = () => {
    setReturnReason("Select a reason");
    setReturnNotes("");
    setShowReturnModal(true);
  };

  const closeReturnModal = () => {
    setShowReturnModal(false);
  };

  // =========================================
  // CANCEL ORDER ITEM
  // Only allowed while the item hasn't shipped yet
  // =========================================

  const handleCancelOrder = async () => {
    try {
      const response = await axiosPrivate.put(
        `/orders/${selectedOrder._id}/items/${selectedItem._id}/cancel`
      );

      updateOrderInState(response.data.order);
      closeDetails();
    } catch (error) {
      console.log("Cancel order error:", error);
      alert(error?.response?.data?.message || "Failed to cancel order");
    }
  };

  // =========================================
  // SUBMIT RETURN
  // Only allowed once the item is Delivered
  // =========================================

  const handleSubmitReturn = async () => {
    if (returnReason === "Select a reason") {
      alert("Please select a reason for return");
      return;
    }

    try {
      const response = await axiosPrivate.put(
        `/orders/${selectedOrder._id}/items/${selectedItem._id}/return`,
        {
          reason: returnReason,
          notes: returnNotes
        }
      );

      updateOrderInState(response.data.order);
      setShowReturnModal(false);
      closeDetails();
    } catch (error) {
      console.log("Return order error:", error);
      alert(error?.response?.data?.message || "Failed to submit return");
    }
  };

  // =========================================
  // HELPER: sync updated order back into list + open modal
  // =========================================

  const updateOrderInState = (updatedOrder) => {
    setOrders((prev) =>
      prev.map((order) =>
        order._id === updatedOrder._id ? updatedOrder : order
      )
    );

    if (selectedOrder && selectedOrder._id === updatedOrder._id) {
      setSelectedOrder(updatedOrder);
    }
  };

  // =========================================
  // STATUS HELPERS
  // =========================================

  const canCancel = (status) => PRE_SHIPPING_STATUSES.includes(status);

  const canReturn = (status) => status === "Delivered";

  const getStatusClass = (status) =>
    status?.toLowerCase().replaceAll(" ", "-");

  return (
    <>
      <Navbar
        active=""
        activeIcon="profile"
        search={search}
        setSearch={setSearch}
      />

      <div className="profile">
        <h2>Profile</h2>

        <p>Home &gt; Order</p>

        <div className="prbtns">
          <div>
            <Link to="/profile">
              <button className="prbtn">Profile</button>
            </Link>

            <Link to="/address">
              <button className="prbtn">Address</button>
            </Link>

            <Link to="/orders">
              <button className="thisorders">My Orders</button>
            </Link>
          </div>
        </div>

        <div className="ordercards">
          {orders.map((order) =>
            order.orderItems.map((item) => (
              <div className="order-card" key={item.product._id}>
                <div className="order-top">
                  <h4>Order #{order._id.slice(-6).toUpperCase()}</h4>

                  <span className={`status ${getStatusClass(item.status)}`}>
                    {item.status}
                  </span>
                </div>

                <div className="order-body">
                  <img src={item.product.image} 
                    alt={item.product.title}
                    className="order-img"
                  />

                  <div className="order-info">
                    <h3>{item.product.title}</h3>

                    <p>Qty : {item.quantity}</p>

                    <h2>₹{item.product.salePrice}</h2>

                    <small>
                      Ordered on{" "}
                      {new Date(order.createdAt).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric"
                        }
                      )}
                    </small>
                  </div>
                </div>

                <button
                  className="view-details-btn"
                  onClick={() => openDetails(order, item)}
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* =================================================
          ORDER DETAILS MODAL
      ================================================= */}

      {showDetails && selectedOrder && selectedItem && (
        <div className="order-modal-overlay" onClick={closeDetails}>
          <div
            className="order-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>📄 Order Details</h3>
              <span className="modal-order-id">
                #{selectedOrder._id.slice(-8).toUpperCase()}
              </span>
            </div>

            <div className="modal-content">
              <div className="modal-section">
                <h4>ITEMS ORDERED</h4>

                <div className="modal-item">
                  <img
                    src={`http://localhost:5000/uploads/${selectedItem.product.image}`}
                    alt={selectedItem.product.title}
                  />

                  <div>
                    <strong>{selectedItem.product.title}</strong>
                    <p>Qty: {selectedItem.quantity}</p>
                    <p>
                      Price: ₹
                      {selectedItem.product.salePrice ||
                        selectedItem.product.price}
                    </p>
                  </div>
                </div>
              </div>

              <div className="modal-section">
                <h4>📍 SHIPPING ADDRESS</h4>

                <p>
                  {selectedOrder.shippingAddress?.fullName}
                  <br />
                  {selectedOrder.shippingAddress?.address}
                  <br />
                  {selectedOrder.shippingAddress?.city},{" "}
                  {selectedOrder.shippingAddress?.state}
                  <br />
                  India - {selectedOrder.shippingAddress?.pincode}
                  <br />
                  📞 {selectedOrder.shippingAddress?.phone}
                </p>
              </div>
            </div>

            <div className="modal-totals">
              <div>
                <span>Subtotal</span>
                <span>₹{selectedOrder.totalPrice}</span>
              </div>

              <div>
                <span>Shipping</span>
                <span className="free-shipping">Free</span>
              </div>

              <div className="modal-grand-total">
                <span>Total</span>
                <span>₹{selectedOrder.totalPrice}</span>
              </div>
            </div>

            <div className="modal-payment">
              <h4>💳 PAYMENT & DELIVERY</h4>

              <p>
                <span>Payment Method:</span>
                <strong>{selectedOrder.paymentMethod}</strong>
              </p>

              <p>
                <span>Payment Status:</span>
                <strong
                  className={`payment-status ${selectedOrder.paymentStatus?.toLowerCase()}`}
                >
                  {selectedOrder.paymentStatus}
                </strong>
              </p>

              <p>
                <span>Delivery Status:</span>
                <strong
                  className={`payment-status ${getStatusClass(
                    selectedItem.status
                  )}`}
                >
                  {selectedItem.status}
                </strong>
              </p>
            </div>

            <div className="modal-actions">
              {canCancel(selectedItem.status) && (
                <button
                  className="cancel-order-btn"
                  onClick={handleCancelOrder}
                >
                  ✕ Cancel Order
                </button>
              )}

              {canReturn(selectedItem.status) && (
                <button
                  className="return-order-btn"
                  onClick={openReturnModal}
                >
                  ↩ Return Order
                </button>
              )}

              <button className="close-details-btn" onClick={closeDetails}>
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          RETURN PRODUCT MODAL
      ================================================= */}

      {showReturnModal && (
        <div className="order-modal-overlay" onClick={closeReturnModal}>
          <div className="return-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📦 Return Product</h3>
            </div>

            <div className="return-modal-body">
              <label>Reason for Return *</label>

              <select
                value={returnReason}
                onChange={(e) => setReturnReason(e.target.value)}
              >
                {RETURN_REASONS.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason}
                  </option>
                ))}
              </select>

              <label>Additional Details</label>

              <textarea
                placeholder="Write anything else you'd like to mention..."
                value={returnNotes}
                onChange={(e) => setReturnNotes(e.target.value)}
              />
            </div>

            <div className="return-modal-actions">
              <button className="cancel-btn" onClick={closeReturnModal}>
                Cancel
              </button>

              <button
                className="submit-return-btn"
                onClick={handleSubmitReturn}
              >
                Submit Return
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Orders;