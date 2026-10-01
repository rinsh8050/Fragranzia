import { Link } from "react-router-dom";
import SearchCard from "./searchCard";
import { useProduct } from "../../contexts/ProductContext";

const icons = {
  cart: {
    to: "/cart",
    normal: "/mi_shopping-cart.png",
    activeImg: "/white cart.png",
  },
  wishlist: {
    to: "/wishlist",
    normal: "/icons8-heart-24.png",
    activeImg: "/whie-heart.png",
  },
  profile: {
    to: "/profile",
    normal: "/iconamoon_profile.png",
    activeImg: "/whiteprofie.png",
  },
};

function NavIcon({ type, activeIcon }) {
  const isActive = activeIcon === type;
  const { to, normal, activeImg } = icons[type];

  if (isActive) {
    // current page's own icon: plain button, white icon, not a link
    return (
      <button className="btn3c">
        <img src={activeImg} alt="" height="20px" width="20px" />
      </button>
    );
  }

  // other icons: normal, clickable link
  return (
    <Link to={to}>
      <button>
        <img src={normal} alt="" height="20px" width="20px" />
      </button>
    </Link>
  );
}

function Navbar({ active, activeIcon, search, setSearch, navClassName = "navbarc" }) {
  const { filteredProducts } = useProduct();

  return (
    <nav className={navClassName}>
      <div className="logo">Fragranzia</div>

      <ul className="nav-links">
        <li>
          <Link to="/home">{active === "home" ? <b>Home</b> : "Home"}</Link>
        </li>
        <li>
          <Link to="/products">
            {active === "products" ? <b>Products</b> : "Products"}
          </Link>
        </li>
        <li><a href="#">Gifting</a></li>
        <li><a href="#">About</a></li>
      </ul>

      <div className="right-section">
        <div className="search-box">
          <button className="search-icon">
            <img src="/search.png" alt="" height="20px" width="20px" />
          </button>
          <input
            type="text"
            placeholder="Search Here"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <div className="search-results">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <SearchCard key={product._id} product={product} />
                ))
              ) : (
                <p>No products found</p>
              )}
            </div>
          )}
        </div>

        <div className="btn3">
          <NavIcon type="cart" activeIcon={activeIcon} />
          <NavIcon type="wishlist" activeIcon={activeIcon} />
          <NavIcon type="profile" activeIcon={activeIcon} />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;