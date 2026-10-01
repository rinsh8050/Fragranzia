import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProduct } from "../../contexts/ProductContext";
import { useCategory } from "../../contexts/CategoryContext";





function Catlist() {
  const{formData}=useProduct();
  const{submitCategory,handleCatchange,category,catlist,handleChange,updateCategory,blockCategory,fetchAdminCategory}=useCategory();
  const [showCatform,setShowCatform]=useState(false);
  const[showcledit,setShowcledit]=useState(false);
  const[thiscl,setThiscl]=useState(null);
 
  const handlecledit =(catlist)=>{
    
    setThiscl(catlist);
    setShowcledit(true);
    
   }
 
   useEffect(() => {
     
      fetchAdminCategory();
    }, []);
  return (
   <div className="admin-page">
     
       <div className="adform">
        <div className="adformp">        <p>Admin Control Panel</p>
      </div>
<div  className="adform-field">
        <form  >
          
  <div className="plbtns">
        <button type="button" onClick={()=> setShowCatform(true)} className="adbtn2" > + Add Category</button>
        </div>
          <div className="plinput1">
                 <input type="text" placeholder="Search Products" />

                 <button>Reset Filters</button>
          </div>
         
            {showCatform && (
  <div className="category-form">
  
<div><label htmlFor="">Name</label><br />
    <input
      type="text"
      name="name"
      value={category.name}
      onChange={handleCatchange}
      placeholder="Category title"
    /></div>
  <div><label htmlFor="">Description</label><br />
    <textarea
     name="description"
  value={category.description}
  onChange={handleCatchange}
      placeholder="Category Description"
    ></textarea></div>

    <div className="catbtns"><button className="catbtn1"
      type="button"
      onClick={() => setShowCatform(false)}>
      Cancel
    </button>
    <button className="catbtn2" type="button" onClick={submitCategory}>Add Category</button>
</div>
      
 
  </div>
)}
 <div className="pltable">
             <table className="product-table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Description</th>
        
        <th>Actions</th>
        <th>Status</th>
       
      
      </tr>

    </thead>
       <tbody>
    {catlist.length > 0 && (

      catlist?.map((catlist) => (
        <tr key={catlist._id}>
          <td>{catlist.name}</td>
          <td>{catlist.description}</td>
          <td><button type="button" className="pdedt" onClick={()=>handlecledit(catlist)}>Edit</button></td>
         <td>
  <button
    className={catlist.isBlocked ? "pdblkd" : "pdblk"}
    onClick={() => blockCategory(catlist)}
  >
    {catlist.isBlocked ? "Unblock" : "Block"}
  </button>
</td>     
         
        </tr>
      ))
    )}
  </tbody>
    {showcledit && thiscl && (
    <div className="showed">
      <div className="showed1">

        <div className="showedHeader">
          <h2>Update Category</h2>

          <button
            type="button"
            className="showedclose"
            onClick={() => setShowcledit(false)}
          >
            close
          </button>
        </div>

        <div className="showedBody">

          <label>Name</label>
          <input
            type="text"
            value={thiscl.name}
            onChange={(e) =>
              setThiscl({
                ...thiscl,
                name: e.target.value,
              })
            }
          />

          <label>Description</label>
          <textarea
            value={thiscl.description}
            onChange={(e) =>
              setThiscl({
                ...thiscl,
                description: e.target.value,
              })
            }
          />
           </div>

        <div className="showedFooter">

          <button
            type="button"
            className="showedcancel"
            onClick={() => setShowcledit(false)}
          >
            Cancel
          </button>

          <button
            type="button"
            className="showedupdate"
            onClick={()=>{
              console.log("update clicked");
              
              updateCategory(thiscl)}}
          >
            Update Category
          </button>

        </div>

      </div>
 </div>
    )} 
  
  </table>
          </div>
        </form>
        
        </div>     
</div>

    </div>
  )
  
}

export default Catlist