import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useProduct } from "../../contexts/ProductContext";
import SearchCard from "../../components/common/searchCard";
import Footer from "../../components/common/Footer";
import toast, { Toaster } from 'react-hot-toast';
import Navbar from "../../components/common/Navbar";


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



function Home() {
   const {fetchProduct,productlist,setSearch,filteredProducts,search}=useProduct();
   const {addToCart}=useCart();
   const navigate = useNavigate();
    



useEffect(() => {
  fetchProduct();
}, []);

 
  return (
  <div className='prdct1'>  
<Navbar active="home" activeIcon="" search={search} setSearch={setSearch} />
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

    <div className="sec2">
     <h5>ENJOY FESTIVE DISCOUNTS! FREE SHIPPING ABOVE 999 </h5>
    </div>
    <div className="mrgn">
    <div className='hero'>
      <div className="sec3">
        <div className="text3">
                <h2>Discover perfumes that <br/>celebrate individuality</h2>
                <p>Every moment with an unforgettable<br/>essence.</p>
                <button className='s3b'>Shop now</button>

        </div>
        <div className="img3">
          <div className="img3a">
                <img src="/008b0741afb5a356ca961785c67012d75bc3802b.png" alt="" width="310px" />
          </div>
                <div className="img3b">
                <img src="/008b0741afb5a356ca961785c67012d75bc3802b.png" alt="" width="250px"  />
        </div>
      </div>
    </div>

    <div className="sec4">

        <div className="box1">
          <div className="b1txt">
            <h5>Unlock Exclusive <br />Offers</h5>
            <p>Discover special deals<br /> tailored just for you!</p>
          </div>
          <div className="b1img">
            <img
              src="/box1.jpg"
              alt="offer"
              width="120"
              height="138"
              style={{ borderRadius: "15px" }}
            />
          </div>
        </div>

        <div className="box2">
          <div className="b2txt">
            <h5>Gift Scents to your loved one</h5>
            <p>Make your love more beautiful</p>
          </div>
          <div className="b2img">
            <img
              src="/box2.png"
              alt="gift"
             
            />
          </div>
        </div>

        <div className="box3">
          <div className="b3txt">
            <h5>Luxury Scents<br />Starting at ₹4000</h5>
            <img className='str3'src="/Star 1.png" alt="star" width="75" />
            <p className='bx3p'><b>Shop <br />now</b></p>
          </div>
          <div className="b3img">
            <img
              src="/box3.png"
              alt="perfume"
              
              style={{ transform: "rotate(15deg)" }}
            />
          </div>
        </div>

    </div>
          <div class="sec5">
          <div class="box4">
            <img src="truck.png" alt="" width="60px" height="60px"/>
            <div class="b4txt">
              <h5>Fast & Reliable Delivery</h5>
              <p>Get your orders delivered on <b/>time, every time.</p>
            </div>
          </div>
          <div class="box5">
            <img src="tdesign_secured.png" alt=""  width="60px" height="60px"/>
            <div class="b5txt">
              <h5>Secure Payment</h5>
              <p>Shop with confidence using our <b/> encrypted payment gateways.</p>
            </div>
          </div>
          
          <div class="box6">
            <img src="fluent_person-support-20-regular.png" alt="" width="60px" height="60px"/>
            <div class="b6txt">
              <h5>24/7 Customer Support</h5>
              <p>We’re here to assist you anytime, anywhere.</p>
            </div>
        </div>
      </div>
    <div class="sec6">
  <h2>Featured Collections</h2>
  <div class="s6box">
    <div className="products">
      {productlist.length > 0 && (
        productlist?.map((product) => (
          <div className="card" key={product._id}>
            <div className='s6img'>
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
            <Toaster />
          </div>
        ))
      )}
    </div>
  </div>


      </div>
      <div className="sec7">
  <p >"It's an art. A craft. A science. At Fragranzia, we're in<br/> the business of creating memories that last forever<br/> through our fragrances."</p>
  <div className="sec7bx">
    <div className="bx10">
        
        <h4>New Arrivals</h4>
      </div>
      <div className="bx11">
       
        <h4>Limited Edition</h4>
      </div>
      <div className="bx12">
       
        <h4>Best Sellers</h4>
      </div>
  </div>
</div>
<div className="sec8">
  <div className="s8txt">
  <h2>Explore Categories</h2>
  <a href="">see all</a>
  </div>
  <div className="s8bx">
    <img src="/Frame 47.png" alt=""/>
    <img src="/Frame 48.png" alt=""/>
    <img src="/Frame 49.png" alt=""/>
    <img src="/Frame 50.png" alt=""/>
    <img src="/Frame 51.png" alt=""/>
  </div>
</div>
 <div class="sec6">
        <h2>Offers Zone</h2>
        <div class="s6box">
          <div className="products">
            {productlist.length > 0 && (
              productlist?.map((product)=>(
                <div className="card" key={product._id}>
                  <div className='s6img'>
                     <img src={product.image} />
                     </div>
                     <h4>{product.title}</h4>
                     <p>₹ {product.price} </p>
                     <button className="prdb" onClick={() => {
  const added = addToCart(product);

  if (added) {
    notify();
  }
}}>
                  Add to Cart
                </button>
                  <Toaster />
            </div>
              ))
            )}
           
          </div>
        </div>

      </div>
      <div class="sec10">
  <div class="s10txt">
  <h2>Elegance in Every Bottle</h2>
  <p>Discover timeless fragrances crafted for every moment</p>
  <button>Shop Now</button>
  </div>
  <div class="s10img">
    <img src="/s10.jpg" alt="" width="410px" height="250px"/>
  </div>
</div>
</div>
</div>
<Footer/>


    
  </div>
  )
}

export default Home