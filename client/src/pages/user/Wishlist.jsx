import { Link } from "react-router-dom";
import { useEffect} from "react";
import UserService from "../../service/UserService";
import { useCart } from "../../contexts/CartContext";
import { useProduct } from "../../contexts/ProductContext";
import SearchCard from "../../components/common/searchCard";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import { useWishlist } from "../../contexts/WishlistContext";

const Wishlist = () => {


const{getWlist}=UserService();
const{fetchProduct,search,setSearch,filteredProducts}=useProduct();
const{wlist,removeWlist,fetchwlist}=useWishlist();
const {cart,addToCart} = useCart();

    

const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
}, 0);


const discount = totalPrice * 0.6;

const deliveryCharge = 0;

const finalAmount = totalPrice - discount + deliveryCharge;

 
  const totalItems = cart.reduce((total, item) => {
  return total + item.quantity;
}, 0);

useEffect(() => {
           fetchProduct();
           fetchwlist();

         }, []);

  return (
    <div className="cart">
<Navbar active="" activeIcon="wishlist" search={search} setSearch={setSearch} />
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
      <h2>Wishlist</h2>
      <p>Home &gt; Wishlist</p>
        
      </div>

      {wlist.length === 0 && <p>No items</p>}
    <div className='crt-sprtn'>
      <div className="wlist-items">
        {wlist.map(item => (
         
          <div className="wlist-item" key={item._id}>
            <img src={item.image} />

            <div className="item-details">
              <h4>{item.title}</h4>
               
              <div className="price-qty">
                <span className="price"><b>Rs {item.price}</b></span>

              
              </div>
              <div  className='cart-btns'>
                <button onClick={() => removeWlist(item._id)} className='cbtn1'>Delete</button>
                <button className='cbtn2'>Share</button>
               <Link to={`/purchase/${item._id}`}className='cbtn3'><button >Buy</button></Link> 
              </div>
            </div>
          </div>
          
        ))}
           
   
      </div>
      
        
  
        </div>
        <Footer/>
    </div>
  )
}

export default Wishlist






    
