import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useProduct } from "../../contexts/ProductContext";
import UserService from "../../service/UserService";

import {
    FaGooglePay,
    FaMoneyBillWave,
    FaUniversity,
    FaCreditCard,
} from "react-icons/fa";
import { SiPaytm } from "react-icons/si";
import toast, { Toaster } from 'react-hot-toast';
const notify = () => toast.success('Order Placed.', {
  style: {
    border: '1px solid #03344e',
    padding: '10px',
    color: '#03344e',
  },
  iconTheme: {
    primary: '#03344e',
    secondary: '#FFFAEE',
  },
});


const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
            resolve(true);
        };
        script.onerror = () => {
            resolve(false);
        };
        document.body.appendChild(script);
    });
};


const Payment2 = () => {
    const navigate = useNavigate();
   const { getAddress, createOrder, verifyPayment, cancelUnpaidOrder } = UserService();
    const { fetchProduct, productlist } = useProduct();
    const { cart, increaseQty, decreaseQty,clearCart } = useCart();
    const [selectedType, setSelectedType] = useState("Home");
    const [selectedAddress, setSelectedAddress] = useState(null);
    const [addressList, setAddressList] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState("Google Pay");
    const [showSuccess, setShowSuccess] = useState(false);
  
    const fetchAddress = async () => {
  try {
    const response = await getAddress();

    const addresses = response.data;

    setAddressList(addresses);

    // Find the default Home address
    const homeDefault = addresses.find(
      item =>
        item.type === "Home" &&
        item.isDefault === true
    );

    if (homeDefault) {
      setSelectedAddress(homeDefault);
      setSelectedType("Home");
    } else {
      setSelectedAddress(null);
      setSelectedType("Home");
    }

  } catch (error) {
    console.log(error);
  }
};

const handleType = (type) => {
  const defaultAddress = addressList.find(
    item =>
      item.type === type &&
      item.isDefault === true
  );

  setSelectedType(type);

  if (defaultAddress) {
    setSelectedAddress(defaultAddress);
  } else {
    setSelectedAddress(null);
  }
};

    useEffect(() => {
        fetchProduct();
        fetchAddress();
    }, []);

    if (!productlist || productlist.length === 0) {
        return <h2>Loading...</h2>;
    }

    const dtotal = cart.reduce(
        (total, item) => total + item.salePrice * item.quantity,
        0
    );

    const ftotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const discount = ftotal - dtotal;

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

        const finishOrder = () => {
        notify();
        setShowSuccess(true);
        clearCart();
    };

    const handlePayment = async (razorpayOrder, key, orderId) => {
        try {
            const isScriptLoaded = await loadRazorpayScript();
            if (!isScriptLoaded) {
                await cancelUnpaidOrder(orderId);
                alert("Failed to load Razorpay SDK. Please check your internet connection.");
                return;
            }

            let paid = false;

            const options = {
                key,
                amount: razorpayOrder.amount,
                currency: "INR",
                name: "Fragranzia",
                description: "Order payment",
                order_id: razorpayOrder.id,

                handler: async function (response) {
                    paid = true;
                    try {
                        await verifyPayment({
                            orderId,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });
                        finishOrder();
                    } catch (error) {
                        console.log(error);
                        alert("Payment Failed!");
                    }
                },

                prefill: {
                    name: selectedAddress?.fullName,
                    contact: selectedAddress?.phone,
                },

                modal: {
                    ondismiss: async () => {
                        if (paid) return;
                        try {
                            await cancelUnpaidOrder(orderId);
                        } catch (e) {
                            console.log(e);
                        }
                    },
                },

                theme: { color: "#03344e" },
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.open();
        } catch (error) {
            console.error("Payment Error:", error);
        }
    };

    const handlePayNow = async () => {
    try {

            const orderData = {
    orderItems: cart.map(item => ({
        product: item._id,
        quantity: item.quantity,
    })),
    paymentMethod,
    totalPrice: dtotal,
    balanceTotal: dtotal,
};

        const res = await createOrder(orderData);

                const response = res.data;

        if (response?.success) {
            if (response?.razorpayOrder) {
                console.log("Razorpay Order =========  ", response.razorpayOrder);
                handlePayment(response.razorpayOrder, response.key, response.order._id);
            } else {
                console.log("COD Order =========  ", response);
                finishOrder();
            }
        }

    } catch (err) {
        console.log(err);
        alert(err.response?.data?.message || "Something went wrong");
    }
};



    return (
        <div>
            <nav className="navbarc">
                <div className="logo">Fragranzia</div>

                <ul className="nav-links">
                    <li><Link to="/home">Home</Link></li>
                    <li><Link to="/products">Products</Link></li>
                    <li><a href="#">Gifting</a></li>
                    <li><a href="#">About</a></li>
                </ul>

                <div className="right-section">
                    <div className="search-box">
                        <button className="search-icon"><img src="/search.png" alt="" height='20px' width='20px' /></button>
                        <input type="text" placeholder="Search Here" />
                    </div>

                    <div className="btn3">
                         <Link  to="/cart" className="cart-link" ><button><img src="/mi_shopping-cart.png" alt=""  height='20px' width='20px'/></button></Link>
              
              <button><img src="/lets-icons_bell.png" alt="" height='20px' width='20px' /></button>
             <Link to="/profile" className="profile-link"><button><img src="/iconamoon_profile.png" alt="" height='20px' width='20px'/></button> </Link>
                    </div>
                </div>
            </nav>


            <div className="payment1">
                <div className="pyleft">
                <div className="py2a-container">
                 <div className="py2a">
                    {cart.map((item) => (
                       
                        <div className="py1" key={item._id}>
                        
                                                        <div className="py1left">
                               <img src={item.image} 
                                    alt={item.title}
                                />
                            </div>

                            <div className="py1right">

                                <h3>{item.title} eau de parfum 100ml for men</h3>

                                <p>{item.title}</p>

                                <div className="qty">
                                    <button onClick={() => decreaseQty(item._id)}>-</button>

                                    <span>{item.quantity}</span>

                                    <button onClick={() => increaseQty(item._id)}>+</button>
                                </div>

                                <h2>
                                    Rs {item.salePrice}
                                    <span> Rs {item.price}</span>
                                </h2>

                                <p>Delivered by August 29, Free delivery</p>

                                <p>7 days return policy</p>

                            </div>
                        </div>

                       
                    ))}
                  </div>
                  </div>
                
                

                    <div className="py2">
                        <h2>Personal Details</h2>
                        <div className="py2btns"><button className="py2btn">Address +</button>

                            <button
                                className={selectedType === "Home" ? "active" : ""}
                                onClick={() => handleType("Home")}
                            >
                                Home
                            </button>

                            <button
                                className={selectedType === "Office" ? "active" : ""}
                                onClick={() => handleType("Office")}
                            >
                                Office
                            </button>

                            <button
                                className={selectedType === "Other" ? "active" : ""}
                                onClick={() => handleType("Other")}
                            >
                                Other
                            </button>


                        </div>
                    </div>

                    <div className="py3"><p className="py3a">Address</p>

                        <div className="py3-container">
                            {selectedAddress && (
                                <div >
                                    <h3>{selectedAddress.fullName}</h3>

                                    <p>{selectedAddress.address}</p>

                                    <p>
                                        {selectedAddress.city},
                                        {selectedAddress.state} - {selectedAddress.pincode}
                                    </p>

                                    <p>{selectedAddress.phone}</p>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
                

                <div className="pyright">
                    <div className="py4"><h3>Price Details</h3>
                        <div className="py4a">
                            <p>Price ({totalItems} item) <span className="py4sp1">Rs {dtotal}</span> <span className="py4sp2">Rs {ftotal}</span></p>
                            <p>Discount (10%) <span className="py4sp3">Rs {discount}</span></p>
                            <p>Deliveery Charge <span>Free Delivery</span></p>
                        </div>

                        <p className="py4tot">Total Amount <span className="totamount">Rs {dtotal}</span></p>

                    </div>


                        <div className="py5">

                            <h3>Payment Methods</h3>

                            <label className="payment-option">
                                <div className="leftt">
                                    <FaGooglePay className="icon" />
                                    <span>Google Pay</span>
                                </div>
                                <input type="radio" name="payment"     value="Google Pay"
                                    checked={paymentMethod === "Google Pay"}
                                    onChange={(e) => setPaymentMethod(e.target.value)} />
                            </label>

                            <label className="payment-option">
                                <div className="leftt">
                                    <FaMoneyBillWave className="icon" />
                                    <span>Cash on Delivery (Cash/UPI)</span>
                                </div>
                                <input type="radio" name="payment"  value="Cash on Delivery"
                                    checked={paymentMethod === "Cash on Delivery"}
                                    onChange={(e) => setPaymentMethod(e.target.value)} />
                            </label>

                            <label className="payment-option">
                                <div className="leftt">
                                    <SiPaytm className="icon" />
                                    <span>Paytm / PhonePe / Amazon Pay</span>
                                </div>
                                <input type="radio" name="payment" value="Paytm / PhonePe / Amazon Pay"
                                    checked={paymentMethod === "Paytm / PhonePe / Amazon Pay"}
                                    onChange={(e) => setPaymentMethod(e.target.value)} />
                            </label>

                            <label className="payment-option">
                                <div className="leftt">
                                    <FaCreditCard className="icon" />
                                    <span>Credit / Debit Card</span>
                                </div>
                                <input type="radio" name="payment" value="Credit / Debit Card"
                                    checked={paymentMethod === "Credit / Debit Card"}
                                    onChange={(e) => setPaymentMethod(e.target.value)} />
                            </label>

                            <label className="payment-option">
                                <div className="leftt">
                                    <FaUniversity className="icon" />
                                    <span>Net Banking</span>
                                </div>
                                <input type="radio" name="payment" value="Net Banking"
                                    checked={paymentMethod === "Net Banking"}
                                    onChange={(e) => setPaymentMethod(e.target.value)} />
                            </label>

                            <button className="pay-btn" onClick={handlePayNow}>Pay Now</button><Toaster/>

                            {showSuccess && (
    <div className="success-overlay">

        <div className="success-box">

            <div className="success-icon">
                <img src="/Conformation.png" alt="" />
            </div>

            <h2>Thank You for Ordering!</h2>

            <p>
                Your order has been successfully placed.
                <br />
                We're preparing it for shipment.
            </p>

            <div className="success-buttons">

                <button
                    className="back-home-btn"
                    onClick={() => navigate("/home")}
                >
                    Back to Home
                </button>

                <button
                    className="track-order-btn"
                    onClick={() => navigate("/orders")}
                >
                    Track Order
                </button>

            </div>

        </div>

    </div>
)}


                        </div>
                </div>
            </div>

        </div>


    )
}

export default Payment2