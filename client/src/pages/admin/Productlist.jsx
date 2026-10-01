import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProduct } from "../../contexts/ProductContext";
import { useCategory } from "../../contexts/CategoryContext";


const Productlist = () => {
   const{ fetchAdminProduct, productlist, updateProduct,blockProduct, filteredProducts,search,setSearch,formData}=useProduct();
   const{catlist,fetchCategory,handleChange}=useCategory();
   const [showpd,setShowpd]=useState(false);
   const[showpdedit,setShowpdedit]=useState(false);
   const [thispd,setThispd]=useState(null);

   const handleview = (product)=>{
    setThispd(product);
    setShowpd(true);
   }
   const handledit =(product)=>{
    setShowpd(false);
    setThispd(product);
    setShowpdedit(true);
    
   }
  useEffect(() => {
    fetchAdminProduct();
     fetchCategory();
  }, []);
  
  console.log(thispd);
  return (
  <div className="admin-page">
   
    <div className="adform">
      <div className="adformp">        <p>Admin Control Panel</p> </div>
      
            <div  className="adform-field">
              <form  >
                      
                <div className="plbtns">
                  <Link to="/addprdct" className="plb2"><button type="submit" className="adbtn2" > + Add Product</button></Link>
                </div>
                <div className="plinput1">
                            <input
            type="text"
            placeholder="Search Here"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
           <select
    name="category"
    value={formData.category}
    onChange={handleChange}
>
    <option>All Category</option>

    {catlist.map((category) => (
        <option
            key={category._id}
            value={category._id}
        >
            {category.name}
        </option>
    ))}
</select>

                         
                            <button>Reset Filters</button>
                </div>
                
          {search && (
            <div className="adminsearch-results">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                   <Link
                        onClick={handleview}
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
                ))
              ) : (
                <p>No products found</p>
              )}
            </div>
          )}
              <div className="pltable">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th>Product Name</th>
                        <th>Category</th>
                        
                        <th>Price</th>
                        <th>Sale Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                    {productlist.length > 0 && (

                      productlist?.map((product) => (
                        <tr key={product._id}>
                          <td>{product.title}</td>
                          <td>{product.category?.name}</td>
                          
                          <td>₹{product.price}</td>
                        <td>{product.salePrice}</td>

                          <td>{product.quantity}</td>
                          <td><button type="button" className="pdshw" onClick={()=>handleview(product)}>Show</button><button type="button" className="pdedt" onClick={()=>handledit(product)}>Edit</button></td>
<td>
  <button
    className={product.isBlocked ? "pdblkd" : "pdblk"}
    onClick={() => blockProduct(product)}
  >
    {product.isBlocked ? "Unblock" : "Block"}
  </button>
</td>                        </tr>
                      ))
                    )}
                  </tbody>
                  </table>
                </div>
              </form>
            </div>
    </div>

   {showpd && thispd && (
  <div className="showpd">
    <div className="showpd1">

      <div className="showpdheader">
        <h2>👁 Product Details</h2>

        <button
          className="showpdclose"
          onClick={() => setShowpd(false)}
        >
         close  
        </button>
      </div>

      <div className="showpd2">

        <div className="showpdleft">

          <h4>PRODUCT IMAGE</h4>

          <img
            src={`http://localhost:5000/uploads/${thispd.image}`}
            alt={thispd.title}
          />

        </div>

        <div className="showpdright">

          <h3>{thispd.title}</h3>

          <p>
            <strong>Category:</strong> {thispd.category?.name}
          </p>

          <p>
            <strong>Price:</strong> ₹{thispd.price}
          </p>

          <p>
            <strong>Sale Price:</strong> ₹{thispd.salePrice}
          </p>

          <p>
            <strong>Stock:</strong> {thispd.quantity}
          </p>

          <p>
            <strong>Description:</strong>
          </p>

          <textarea
            value={thispd.description}
            readOnly
          />

        </div>

      </div>

      <div className="showpdfooter">

        <button onClick={() => setShowpd(false)}>
          Close
        </button>

        <button onClick={() => handledit(thispd)}>
          Edit Product
        </button>

      </div>

    </div>
  </div>
   )}
 {showpdedit && thispd && (
    <div className="showed">
      <div className="showed1">

        <div className="showedHeader">
          <h2>Update Product</h2>

          <button
            type="button"
            className="showedclose"
            onClick={() => setShowpdedit(false)}
          >
            close
          </button>
        </div>

        <div className="showedBody">

          <label>Name</label>
          <input
            type="text"
            value={thispd.title}
            onChange={(e) =>
              setThispd({
                ...thispd,
                title: e.target.value,
              })
            }
          />

          <label>Description</label>
          <textarea
            value={thispd.description}
            onChange={(e) =>
              setThispd({
                ...thispd,
                description: e.target.value,
              })
            }
          />

          <label>Price</label>
          <input
            type="number"
            value={thispd.price}
            onChange={(e) =>
              setThispd({
                ...thispd,
                price: e.target.value,
              })
            }
          />

          <label>Sale Price</label>
          <input
            type="number"
            value={thispd.salePrice}
            onChange={(e) =>
              setThispd({
                ...thispd,
                salePrice: e.target.value,
              })
            }
          />

          <label>Stock</label>
          <input
            type="number"
            value={thispd.quantity}
            onChange={(e) =>
              setThispd({
                ...thispd,
                quantity: e.target.value,
              })
            }
          />

          <label>Category</label>

         <select
  value={thispd.category?._id || thispd.category}
  onChange={(e) =>
    setThispd({
      ...thispd,
      category: e.target.value,
    })
  }
>
  {catlist?.map(cat => (
    <option key={cat._id} value={cat._id}>
      {cat.name}
    </option>
  ))}
</select>

          <label>Current Image</label>

          <img
            className="showedpreview"
            src={`http://localhost:5000/uploads/${thispd.image}`}
            alt=""
          />

          <label>Choose New Image</label>

          <input
  type="file"
  onChange={(e) =>
    setThispd({
      ...thispd,
      image: e.target.files[0],
    })
  }
/>

        </div>

        <div className="showedFooter">

          <button
            type="button"
            className="showedcancel"
            onClick={() => setShowpdedit(false)}
          >
            Cancel
          </button>

          <button
            type="button"
            className="showedupdate"
            onClick={()=>{
              console.log("update clicked");
              
              updateProduct(thispd)}}
          >
            Update Product
          </button>

        </div>

      </div>
 </div>
    )} 
    </div>
 
 
  

         
        
        

  )
}

export default Productlist