import { useParams } from "react-router-dom";
import { useEffect,useState} from "react";
import { Link } from "react-router-dom";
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


function SinglePayment1() {
  const { id } = useParams();
  const { getAddress } = UserService();
  const {fetchProduct, productlist}=useProduct();
const{cart,increaseQty,decreaseQty}=useCart();
const [selectedType, setSelectedType] = useState("Home");
const [selectedAddress, setSelectedAddress] = useState(null);
const [addressList, setAddressList] = useState([]);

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



const product = productlist.find(
  (p) => String(p._id) === id
);

if (!product) {
  return <h2>Product not found</h2>;
}

const cartItem = cart.find(
  item => item._id === product._id
);
if (!cartItem) {
  return <h2>No product in cart</h2>;
}
const dtotal= product.salePrice * cartItem.quantity;
const ftotal=product.price * cartItem.quantity;

const discount = ftotal-dtotal;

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
              <input  type="text" placeholder="Search Here"/>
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
      <div className="py1">
       
      <div className="py1left">
        
        <img src={product.image} />

      
         
      </div>
    
        <div className="py1right">
           <div className="pd1title"><h3>{product.title}  eau de parfum 100ml for men</h3>
           <p>{product.title} </p></div>

      
      {cartItem && (
  <div className="qty">
    <button onClick={() => decreaseQty(cartItem._id)}>-</button>
    <span>{cartItem.quantity}</span>
    <button onClick={() => increaseQty(cartItem._id)}>+</button>
  </div>
  
)}
      <div className="pyprice"><h2>Rs {product.salePrice} <span className="pspan1">Rs {product.price}</span> <span className="pspan2">10%off</span></h2></div>
      <div className="py1in"><p>Delivered by August 29, Free delivery</p>
      <p className="py1msg">7 days return policy</p></div>

      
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
      <p>Price ({cartItem.quantity} item) <span className="py4sp1">Rs {dtotal}</span> <span className="py4sp2">Rs {ftotal}</span></p>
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
        <input type="radio" name="payment" defaultChecked />
      </label>

      <label className="payment-option">
        <div className="leftt">
          <FaMoneyBillWave className="icon" />
          <span>Cash on Delivery (Cash/UPI)</span>
        </div>
        <input type="radio" name="payment" />
      </label>

      <label className="payment-option">
        <div className="leftt">
          <SiPaytm className="icon" />
          <span>Paytm / PhonePe / Amazon Pay</span>
        </div>
        <input type="radio" name="payment" />
      </label>

      <label className="payment-option">
        <div className="leftt">
          <FaCreditCard className="icon" />
          <span>Credit / Debit Card</span>
        </div>
        <input type="radio" name="payment" />
      </label>

      <label className="payment-option">
        <div className="leftt">
          <FaUniversity className="icon" />
          <span>Net Banking</span>
        </div>
        <input type="radio" name="payment" />
      </label>

      <button className="pay-btn">Pay Now</button>            
                        
            
      </div>
    </div>


    </div>

    </div>
    
  );
}

export default SinglePayment1;