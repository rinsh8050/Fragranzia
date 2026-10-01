import { useParams } from "react-router-dom";
import { useEffect} from "react";
import { Link } from "react-router-dom";
import SearchCard from "../../components/common/searchCard";
import { useCart } from "../../contexts/CartContext";
import { useWishlist } from "../../contexts/WishlistContext";
import { useProduct } from "../../contexts/ProductContext";
import toast, { Toaster } from 'react-hot-toast';
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

const notify = () => toast.success('Added to Cart.', {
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

const notifyw = () => toast.success('Added to Wishlist.', {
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



function ProductDetails() {
  const {fetchProduct,productlist,search,setSearch,filteredProducts}=useProduct();
  const { id } = useParams();
  const {cart,addToCart,increaseQty,decreaseQty} = useCart();
  const {wlist,addTowlist,removeWlist} = useWishlist();
 useEffect(() => {
     fetchProduct();
   }, []);

  if (!productlist || productlist.length === 0) {
  return <h2>Loading...</h2>;
}

const product = productlist.find(
  (p) => String(p._id) === id
);

if (!product) {
  return <h2>no products</h2>;
}
const cartItem = cart.find(
  item => item._id === product._id
);

const wishlistItem = wlist.find(
  item => item._id === product._id
);
  return (
    <div>
<Navbar active="" activeIcon="" search={search} setSearch={setSearch} />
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
      <div className="pdc">
      <div className="pdleft">
        <p>Home &gt; Products &gt; {product.title}</p>
        <img src={product.image}  width="100px" height="100px"/>


<button
  className="whishlist"
  onClick={() => {
    if (wishlistItem) {
      removeWlist(product._id);
    } else {
      const added = addTowlist(product);
      if (added) {
        notifyw();
      }
    }
  }}
>
  <img 
    src={
      wishlistItem
        ? "/heart-filled.png"
        : "/icons8-heart-24.png"
    }
    alt="wishlist"
  />
  <Toaster/>
</button>



     <div className="pdbtns">
              
      <Link to={`/purchase/${product._id}`} className="pdbtn1">
        <button
          onClick={() => {
            addToCart(product);
          }}
        >
          Purchase Now
        </button>
        <br />
      </Link>
      <button
        className="pdbtn2"
        onClick={() => {
          const added = addToCart(product);
          if (added) {
            notify();
          }
        }}
      >
                  Add to Cart
                </button>
                <Toaster/>
     
         </div>       
      </div>
    
        <div className="pdright"> <div><h2 className="pdtitle">{product.title} eau de parfum 100ml for men</h2>

        <p >{product.title}</p>

        <div className="pdpmsg"><p>Hurry only few stocks left!</p></div></div>

      <div className="pdprice"><h2>Rs {product.salePrice} <span className="pspan1">Rs {product.price}</span> <span className="pspan2">61%off</span></h2></div>
      {cartItem && (
  <div className="qty">
    <button onClick={() => decreaseQty(cartItem._id)}>-</button>
    <span>{cartItem.quantity}</span>
    <button onClick={() => increaseQty(cartItem._id)}>+</button>
  </div>
)}
    <div className="pdescription"><p><b>Description</b></p>
      <p>{product.description}</p></div>

      <div className="pdoffer"><p><b>Available Offers</b><br />
      Buy two of the same product and get a third one free. <br />
      Enjoy free standard shipping on orders exceeding ₹1,399. <br />
      Get 15% off your first order <br />
      Receive a free tool case with the purchase of any perfume over ₹2,000</p></div>
   </div>
    </div>
     <div className="pda"><h2>Suggested For You</h2>
        <div class="s6box">
<div className="products">
  {productlist.length > 0 &&
    productlist.map((product) => {
      const wishlistItem = wlist.find(
        item => String(item._id) === String(product._id)
      );

      return (
        <div className="card" key={product._id}>
          <div className='s6img'>
            <button
              className="whishlistp"
              onClick={() => {
                if (wishlistItem) {
                  removeWlist(product._id);
                } else {
                  const added = addTowlist(product);
                  if (added) {
                    notifyw();
                  }
                }
              }}
            >
              <img
                src={wishlistItem ? "/heart-filled.png" : "/icons8-heart-24.png"}
                alt="wishlist"
              />
            </button>
            <img src={product.image} />
          </div>
          <h4>{product.title}</h4>
          <p>₹ {product.price}</p>
          <button
            className="prdb"
            onClick={() => {
              const added = addToCart(product);
              if (added) {
                notify();
              }
            }}
          >
            Add to Cart
          </button>
        </div>
      );
    })}
  <Toaster />
</div>
                
          
        </div>
      </div>
     <Footer />
    </div>
  );
}
export default ProductDetails;