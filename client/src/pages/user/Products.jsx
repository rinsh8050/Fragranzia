import { useEffect, useState} from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import { useProduct } from "../../contexts/ProductContext";
import { useCategory } from "../../contexts/CategoryContext";
import { useWishlist } from "../../contexts/WishlistContext";
import SearchCard from "../../components/common/searchCard";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import toast, { Toaster } from 'react-hot-toast';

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



function Products() {
    
    const {productlist,fetchProduct,setSearch,filteredProducts,search}=useProduct();
    const{catlist,fetchCategory}=useCategory();
    const{addToCart}=useCart();
      const {wlist,addTowlist,removeWlist} = useWishlist();
    
     const[showCategory,setShowCategory]=useState(false);
     const [selectedCategory, setSelectedCategory] = useState(null);
     
     
       useEffect(() => {
           fetchProduct();
           fetchCategory();
         }, []);
      
         
  const handlecategory = () => {
  setShowCategory(prev => !prev);
};

      
  return (
    <div className='prdct2'>
<Navbar active="products" activeIcon="" search={search} setSearch={setSearch} navClassName="navbar" />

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
      <h5>ENJOY FESTIVE DISCOUNTS! FREE SHIPPING ABOVE 999 </h5></div>
      <div className='p1'>
        <div className="p1h"><h2>All Products

        </h2>
        <p className='p1b'>Home &gt; Products</p></div>
        <div className='p1a'><p>Sort By:</p>     <p><b>Relevance</b> </p>   <p> Newest First</p>     <p>Popularity</p>     <p>Price--Low to High</p>     <p>Price--High to Low</p></div>
        <div className="filter-container">

  <div className="p1img">
    <button onClick={handlecategory}>
      Filter <img src="/Slider.png" alt="" />
    </button>
  </div>

  {showCategory && (
    <div className="category-list">

      <button
        className="category-button"
        onClick={() => setSelectedCategory(null)}
      >
        All Products
      </button>

      {catlist
        .filter(category => !category.isBlocked)
        .map(category => (
          <button
            className="category-button"
            key={category._id}
            onClick={() => setSelectedCategory(category._id)}
          >
            {category.name}
          </button>
        ))}

    </div>
  )}

</div>
</div>
       <div className="products2">
  {productlist.length > 0 && (
    <>
      {productlist
        .filter(product => !product.isBlocked)
        .filter(product =>
          selectedCategory ? product.category?._id === selectedCategory : true
        )
        .map(product => {
          const wishlistItem = wlist.find(
            item => String(item._id) === String(product._id)
          );

          return (
            <div className="card2" key={product._id}>
              <div className="s6img2">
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
                   <Toaster/>
                <Link to={`/product/${product._id}`} className="product-link">
                 <img src={product.image} />
                  <h4>{product.title}</h4>
                  <p>₹ {product.price}</p>
                </Link>
              </div>

              <button
                className="prdb2"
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

      
    </>
  )}
</div>
<button className="p1c">Load More</button>
<Footer />
   
    </div>

  )
}

export default Products