import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function OrderAdmin() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
const [selectedProductId, setSelectedProductId] = useState(null);
const [showModal, setShowModal] = useState(false);

  // =========================================
  // FETCH ALL ORDERS
  // =========================================

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/orders"
      );

      setOrders(response.data);
    } catch (error) {
      console.log("Fetch orders error:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);


  // =========================================
  // SHOW ORDER DETAILS
  // =========================================

const handleShowDetails = (order, productId) => {
  setSelectedOrder(order);
  setSelectedProductId(productId);
  setShowModal(true);
};
  // =========================================
  // CLOSE MODAL
  // =========================================

 const closeModal = () => {
  setShowModal(false);
  setSelectedOrder(null);
  setSelectedProductId(null);
};


  // =========================================
  // CHANGE DELIVERY STATUS
  // =========================================

  const handleItemStatusChange = async (
  orderId,
  itemId,
  status
) => {

  try {

    const response = await axios.put(
      `http://localhost:5000/orders/${orderId}/items/${itemId}/status`,
      {
        status
      }
    );

    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order._id === orderId
          ? response.data.order
          : order
      )
    );

    if (
      selectedOrder &&
      selectedOrder._id === orderId
    ) {
      setSelectedOrder(response.data.order);
    }

  } catch (error) {

    console.log(
      "Item status update error:",
      error
    );

    alert(
      "Failed to update product status"
    );
  }
};

  // =========================================
  // FORMAT DATE
  // =========================================

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString(
      "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric"
      }
    );
  };


  // =========================================
  // FORMAT TIME
  // =========================================

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString(
      "en-US",
      {
        hour: "numeric",
        minute: "2-digit"
      }
    );
  };


  // =========================================
  // SHORT ORDER ID
  // =========================================

  const shortOrderId = (id) => {
    return "#" + id.slice(-8).toUpperCase();
  };


  // =========================================
  // COPY ORDER ID
  // =========================================

  const copyOrderId = (id) => {
    navigator.clipboard.writeText(id);
  };


  // =========================================
  // STATUS CLASS
  // =========================================

  const getStatusClass = (status) => {
    return status
      ?.toLowerCase()
      .replaceAll(" ", "-");
  };


  // =========================================
  // GROUP SAME PRODUCTS
  // =========================================

  const getGroupedItems = (orderItems) => {
    const grouped = {};

    orderItems?.forEach((item) => {
      const productId = item.product?._id;

      if (!productId) return;

      if (grouped[productId]) {
        grouped[productId].quantity += item.quantity;
      } else {
        grouped[productId] = {
          ...item,
          quantity: item.quantity
        };
      }
    });

    return Object.values(grouped);
  };

  const getUserNumber = (userId) => {
  const uniqueUsers = [];

  orders.forEach((order) => {
    const id = order.user?._id;

    if (id && !uniqueUsers.includes(id)) {
      uniqueUsers.push(id);
    }
  });

  const index = uniqueUsers.indexOf(userId);

  return index + 1;
};

const selectedItem = selectedOrder?.orderItems?.find(
  (item) =>
    String(item.product?._id) === String(selectedProductId)
);
  return (
    
    <div className="adform">

    

     



      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <div className="orderadmincontainer">


        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <div className="order-page-header">

          <div>

            <div className="order-title">

              <span className="order-icon">
                ◇
              </span>

              <h1>
                Order Management
              </h1>

            </div>


            <p>
              Monitor, track, and update customer
              orders dynamically
            </p>

          </div>


          <div className="last-sync">
            ◷ &nbsp; Last sync: Just now
          </div>

        </div>



        {/* =================================================
            ORDER TABLE
        ================================================= */}

        <div className="order-table-container">

          <table className="order-table">

            <thead>

              <tr>

                <th>
                  ORDER ID
                </th>

                <th>
                  CUSTOMER
                </th>

                <th>
                  DATE
                </th>

                <th>
                  PRODUCT DETAILS
                </th>

                <th>
                  ACTIONS
                </th>

                <th>
                  STATUS
                </th>

              </tr>

            </thead>


            <tbody>

              {orders.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="no-orders"
                  >
                    No orders found
                  </td>

                </tr>

              ) : (

                orders.map((order) => {

                  const items =
                    getGroupedItems(
                      order.orderItems
                    );


                  return items.map((item) => {

                    const product =
                      item.product;


                    const price =
                      product?.salePrice ||
                      product?.price ||
                      0;


                    const total =
                      price * item.quantity;


                    return (

                      <tr
                        key={`${order._id}-${product?._id}`}
                      >

                        {/* =================================
                            ORDER ID
                        ================================= */}

                        <td>

                          <div className="order-id">

                            <span>
                              {shortOrderId(
                                order._id
                              )}
                            </span>

                            <button
                              className="copy-btn"
                              onClick={() =>
                                copyOrderId(
                                  order._id
                                )
                              }
                              title="Copy Order ID"
                            >
                              ⧉
                            </button>

                          </div>

                        </td>



                        {/* =================================
                            CUSTOMER
                        ================================= */}

                        <td>

                         <div className="customer">

  <div className="customer-avatar">
    U{getUserNumber(order.user?._id)}
  </div>

  <div>
    <strong>
      User {getUserNumber(order.user?._id)}
    </strong>

    <small>
      ☎ {order.user?.phone || "No phone"}
    </small>
  </div>

</div>

                        </td>



                        {/* =================================
                            DATE
                        ================================= */}

                        <td>

                          <div className="order-date">

                            <span className="date-icon">
                              ▣
                            </span>

                            {formatDate(
                              order.createdAt
                            )}

                          </div>

                        </td>



                        {/* =================================
                            PRODUCT DETAILS
                        ================================= */}

                        <td>

                          <div className="product-details-cell">

                            <img
                              src={product?.image}
                              alt={
                                product?.title ||
                                "Product"
                              }
                            />


                            <div>

                              <h4>
                                {product?.title}
                              </h4>


                              <p>

                                Qty:{" "}
                                {item.quantity}

                                {" | "}

                                Price: ₹
                                {price}

                              </p>


                              <strong>
                                Total: ₹
                                {total}
                              </strong>

                            </div>

                          </div>

                        </td>



                        {/* =================================
                            ACTION
                        ================================= */}

                        <td>

                    <button
                    className="action-btn"
                    onClick={() =>
                      handleShowDetails(
                        order,
                        product?._id
                      )
                    }
                  >
                    <span>◉</span>
                    Show Details
                  </button>

                        </td>



                        {/* =================================
                            STATUS
                        ================================= */}

                        <td>

                         <select
  value={item.status || "Pending"}
  onChange={(e) =>
    handleItemStatusChange(
      order._id,
      item._id,
      e.target.value
    )
  }
  className={`status-select ${getStatusClass(
    item.status || "Pending"
  )}`}
>
  <option value="Pending">
    Pending
  </option>

  <option value="Processing">
    Processing
  </option>

  <option value="Shipped">
    Shipped
  </option>

  <option value="Out for Delivery">
    Out for Delivery
  </option>

  <option value="Delivered">
    Delivered
  </option>

  <option value="Returned">
    Returned
  </option>

  <option value="Failed Delivery">
    Failed Delivery
  </option>

  <option value="Cancelled">
    Cancelled
  </option>
</select>

                        </td>

                      </tr>

                    );

                  });

                })

              )}

            </tbody>

          </table>

        </div>



        {/* =================================================
            ORDER DETAILS MODAL
        ================================================= */}

        {showModal &&
          selectedOrder && (

            <div
              className="order-modal-overlay"
              onClick={closeModal}
            >

              <div
                className="order-details-modal"
                onClick={(e) =>
                  e.stopPropagation()
                }
              >


                {/* MODAL HEADER */}

                <div className="modal-order-header">

                  <div>

                    <h2>
                      📄 Order Details
                    </h2>

                    <span className="modal-order-id">

                      {shortOrderId(
                        selectedOrder._id
                      )}

                    </span>

                  </div>


                  <button
                    className="modal-close"
                    onClick={closeModal}
                  >
                    ×
                  </button>

                </div>



                {/* =================================================
                    INFORMATION CARDS
                ================================================= */}

                <div className="order-info-cards">


                  {/* CUSTOMER */}

                  <div className="order-info-card">

                    <h4>
                      ♙ &nbsp;
                      CUSTOMER DETAILS
                    </h4>


                    <div className="modal-customer">

                      <div className="modal-avatar">

                        {selectedOrder.user?.name
                          ?.charAt(0)
                          .toUpperCase()}

                      </div>


                      <div>

                        <strong>
                          {selectedOrder.user?.name ||
                            "Unknown"}
                        </strong>

                        <small>

                          User ID:
                          <br />

                          ...
                          {selectedOrder.user?._id?.slice(
                            -8
                          )}

                        </small>

                      </div>

                    </div>


                    <p>
                      ☎ &nbsp;
                      {selectedOrder.user?.phone ||
                        "No phone available"}
                    </p>


                    <p>
                      ✉ &nbsp;
                      {selectedOrder.user?.email ||
                        "No email available"}
                    </p>

                  </div>



                  {/* SHIPPING ADDRESS */}

                  <div className="order-info-card">

                    <h4>
                      ♧ &nbsp;
                      SHIPPING ADDRESS
                    </h4>


                    <strong>
                      {
                        selectedOrder.shippingAddress
                          ?.type
                      }
                    </strong>


                    <p>
                      {
                        selectedOrder.shippingAddress
                          ?.fullName
                      }
                    </p>


                    <p>

                      {
                        selectedOrder.shippingAddress
                          ?.address
                      }

                      <br />

                      {
                        selectedOrder.shippingAddress
                          ?.city
                      }

                      ,{" "}

                      {
                        selectedOrder.shippingAddress
                          ?.state
                      }

                      <br />

                      India -{" "}

                      {
                        selectedOrder.shippingAddress
                          ?.pincode
                      }

                    </p>


                    <small>

                      ☎ Address Contact:{" "}

                      {
                        selectedOrder.shippingAddress
                          ?.phone
                      }

                    </small>

                  </div>



                  {/* PAYMENT */}

                  <div className="order-info-card">

                    <h4>
                      ▣ &nbsp;
                      ORDER & PAYMENT
                    </h4>


                    <p>

                      <span>
                        Order Date:
                      </span>

                      <strong>

                        {formatDate(
                          selectedOrder.createdAt
                        )}

                        <br />

                        {formatTime(
                          selectedOrder.createdAt
                        )}

                      </strong>

                    </p>


                    <p>

                      <span>
                        Payment Status:
                      </span>

                      <b
                        className={`payment-status ${
                          selectedOrder.paymentStatus?.toLowerCase()
                        }`}
                      >
                        {
                          selectedOrder.paymentStatus
                        }
                      </b>

                    </p>


                    <p>

                      <span>
                        Payment Method:
                      </span>

                      <strong>
                        💳 &nbsp;
                        {
                          selectedOrder.paymentMethod
                        }
                      </strong>

                    </p>

                  </div>

                </div>



                {/* =================================================
                    ITEMS ORDERED
                ================================================= */}

               

                      <h4 className="items-title">
  ITEMS ORDERED
</h4>

<div className="ordered-items">

  {selectedItem && (() => {

    const product = selectedItem.product;

    const itemPrice =
      product?.salePrice ||
      product?.price ||
      0;

    const itemTotal =
      itemPrice * selectedItem.quantity;

    return (
      <div
        className="ordered-item"
        key={selectedItem._id || product?._id}
      >

        {/* PRODUCT IMAGE */}
        <div className="ordered-product-image">

          {product?.image && (
            <img
              src={product.image}
              alt={product?.title}
            />
          )}

        </div>


        {/* PRODUCT INFO */}
        <div className="ordered-product-info">

          <h3>
            {product?.title}
          </h3>

          <p>
            Category:{" "}
            <strong>
              {product?.category?.name || "General"}
            </strong>

            <span> | </span>

            SKU:{" "}
            <strong>
              {product?._id
                ?.slice(-6)
                .toUpperCase()}
            </strong>
          </p>

          <p className="modal-product-quantity">
            Quantity:{" "}
            <strong>
              {selectedItem.quantity}
            </strong>
          </p>

        </div>


        {/* PRICING */}
        <div className="ordered-pricing">

          <small>
            Pricing
          </small>

          <span>
            ₹{itemPrice} × {selectedItem.quantity}
          </span>

        </div>


        {/* TOTAL */}
        <div className="ordered-total">

          <small>
            Total Price
          </small>

          <strong>
            ₹{itemTotal}
          </strong>

        </div>

      </div>
    );

  })()}

</div>



                {/* =================================================
                    MODAL BOTTOM
                ================================================= */}

                <div className="order-modal-bottom">


                  <div>

                    <small>
                      GRAND TOTAL PAID
                    </small>

                    <h2>
                      ₹
                      {
                        selectedOrder.totalPrice
                      }
                    </h2>

                  </div>


                  <div className="modal-status">

  <label>
    STATUS:
  </label>

  <select
    value={selectedItem?.status || "Pending"}
    onChange={(e) =>
      handleItemStatusChange(
        selectedOrder._id,
        selectedItem._id,
        e.target.value
      )
    }
    className={`status-select ${getStatusClass(
      selectedItem?.status || "Pending"
    )}`}
  >
    <option value="Pending">
      Pending
    </option>

    <option value="Processing">
      Processing
    </option>

    <option value="Shipped">
      Shipped
    </option>

    <option value="Out for Delivery">
      Out for Delivery
    </option>

    <option value="Delivered">
      Delivered
    </option>

    <option value="Returned">
      Returned
    </option>

    <option value="Failed Delivery">
      Failed Delivery
    </option>

    <option value="Cancelled">
      Cancelled
    </option>

  </select>

  <button
    className="close-details-btn"
    onClick={closeModal}
  >
    Close Details
  </button>

</div>

                </div>


              </div>

            </div>

          )}

      </div>

    </div>
  );
}

export default OrderAdmin;