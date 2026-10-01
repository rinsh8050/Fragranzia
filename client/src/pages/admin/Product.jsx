import React, { useEffect} from "react";
import { Link } from "react-router-dom";
import { useProduct } from "../../contexts/ProductContext";
import { useCategory } from "../../contexts/CategoryContext";

const Product = () => {

 const{formData,setFormData,handleChange,submitProduct}=useProduct();
 const{catlist,fetchCategory}=useCategory();

    useEffect(() => {
       fetchCategory();
     }, []);
     
  return (
    <div className="admin-page">
      
       <div className="adform">
        <div className="adformp"> <p>Admin Control Panel</p>
      </div>
<div  className="adform-field">
        <form  onSubmit={submitProduct}>
          <h2>Add Product</h2>
          <div className="input1"><div><label htmlFor="">Product Title/Name</label><br />
  <input  type="text"
  name="title"
  value={formData.title}
  onChange={handleChange}  /></div>
         <div><label htmlFor="">Product Price</label><br />
          <input type="number" 
          name="price"
          value={formData.price}
          onChange={handleChange} 
          /><br /></div> 
          <div><label htmlFor="">Sale Price</label><br />
          <input type="number"
          name="salePrice"
          value={formData.salePrice}
          onChange={handleChange}
          
          /><br /></div>
          <div><label htmlFor="">Product Quantity</label><br />
          <input  type="number"
  name="quantity"
  value={formData.quantity}
  onChange={handleChange} /></div></div>
          <div className="input2"><div><label htmlFor="">Product Tags (comma separated)</label><br />
          <input  type="text"
  name="tags"
  value={formData.tags}
  onChange={handleChange} /><br /></div>
          <div><label htmlFor="">Category</label><br />
          <select
    name="category"
    value={formData.category}
    onChange={handleChange}
>
    <option>Select Category</option>

    {catlist.map((category) => (
        <option
            key={category._id}
            value={category._id}
        >
            {category.name}
        </option>
    ))}
</select><br /></div>
          <div><label htmlFor="">Offfer</label><br />
          <select  name="offer"
  value={formData.offer}
  onChange={handleChange}>
  <option value="">Select Offer</option>
  <option value="10">10% Off</option>
  <option value="20">20% Off</option>
  <option value="30">30% Off</option>
</select></div></div>
          
         <div className="input3"> <label htmlFor="">Product Description</label><br />
           <textarea name="description"
  value={formData.description}
  onChange={handleChange}></textarea> <br /> </div>
           <div className="input4">
          <label htmlFor="">Product Images</label><br />
          <input type="file" name="image" onChange={(e)=>setFormData({...formData,image:e.target.files[0],})}/> </div>
  <div className="adbtns">
        <button type="button" className="adbtn1">Cancel</button> <button type="submit"  className="adbtn2">Add Product</button>
        </div>
         
        </form>
        
        </div>     
</div>
    </div>
  )
}

export default Product