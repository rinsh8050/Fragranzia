import React from "react";
import { Link } from "react-router-dom";

const SearchCard = ({ product }) => {
  return (
    <Link
      to={`/product/${product._id}`}
      className="product-link"
    >
      <div className="searchcard">

        <div className="searchs6img">
        <img src={product.image} 
            alt={product.title}
          />
        </div>

        <div>
          <h4>{product.title}</h4>
        </div>

      </div>
    </Link>
  );
};

export default SearchCard;