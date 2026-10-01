
import { Link } from "react-router-dom";
import { useEffect} from "react";

import { useCart } from "../../contexts/CartContext";
import { useProduct } from "../../contexts/ProductContext";
import SearchCard from "../../components/common/searchCard";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function Cart() {
const{fetchProduct,search,setSearch,filteredProducts}=useProduct();
    const {
        cart,
        increaseQty,
        decreaseQty,
        removeFromCart
    } = useCart();

    

const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
}, 0);

const dtotal= cart.reduce((total,item)=>{
  return total+item.salePrice * item.quantity;
},0)
const discount = totalPrice - dtotal;

const deliveryCharge = 0;

const finalAmount = totalPrice - discount + deliveryCharge;

 
  const totalItems = cart.reduce((total, item) => {
  return total + item.quantity;
}, 0);

useEffect(() => {
           fetchProduct();
         }, []);
  return (
    <div className="cart">
<Navbar active="" activeIcon="cart" search={search} setSearch={setSearch} />
 {search && (
  <div className="search-results">

    {filteredProducts.length > 0 ? (

      filteredProducts.map((product) => (
       <SearchCard
          key={product._id}
          product={product}
        />
      ))

    ) : (

      <p>No products found</p>

    )} 
  </div>
)}



      <div className="cart-header">
      <h2>Cart</h2>
      <p>Home &gt; Cart</p>
        
      </div>

      {cart.length === 0 && <p>No items</p>}
    <div className='crt-sprtn'>
      <div className="cart-items">
        {cart.map(item => (
         
          <div className="cart-item" key={item._id}>
            <img src={item.image} />

            <div className="item-details">
              <h4>{item.title}</h4>
                <div className="qty">
                  <button onClick={() => decreaseQty(item._id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item._id)}>+</button>
                </div>
              <div className="price-qty">
                <span className="price"><b>Rs {item.price}</b></span>

              
              </div>
              <div  className='cart-btns'>
                <button onClick={() => removeFromCart(item._id)} className='cbtn1'>Delete</button>
                <button className='cbtn2'>Share</button>
               <Link to={`/purchase/${item._id}`}className='cbtn3'><button >Buy</button></Link> 
              </div>
            </div>
          </div>
          
        ))}
           
   
      </div>
      
        <div className="cart-footer">
          <div className='price-details'>
            <h3>Check Out</h3>
            <p>Price ({totalItems} items) <span>Rs {totalPrice.toFixed(2)}</span></p>
            <p>Discount <span>Rs {discount.toFixed(2)}</span></p>
            <p className='pd3'>Delivery Charge <span>Free</span></p>
            <h3>Total: <span>Rs {finalAmount.toFixed(2)}</span></h3>
          </div>
        
        <Link to="/payment"><button className="checkout-btn">Checkout</button></Link>
      </div>
  
        </div>
        <Footer/>
    </div>
  );
};

export default Cart;