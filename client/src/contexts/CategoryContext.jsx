import {  createContext, useContext, useState } from "react";

import UserService from "../service/UserService";

import axios from "axios";

const CategoryContext = createContext();
const CAT_URL = "http://localhost:5000/category";

export const CategoryProvider = ({children}) =>{



const {getCategory,getAdminCategory,postCategory,putCategory}=UserService();

const [category,setCategory]=useState({
    name:"",
    description:"",
    parentcategory:""
   

  })
  const [catlist,setCatlist]=useState([]);



const updateCategory = async (category) => {
  try {
    await putCategory(category._id, {
      name: category.name,
      description: category.description,
            isBlocked: category.isBlocked,

    });

    alert("Category Updated");

    fetchCategory();

  } catch (err) {
    console.log(err);
  }
};



const fetchAdminCategory = async ()=>{
try{
  const res = await getAdminCategory();
  setCatlist(res.data);

}catch(error){
  console.log(error);
  
}
};



const blockCategory = async (category) =>{
  try{
    await axios.put(`${CAT_URL}/${category._id}`,
      {
        ...category,
        isBlocked: !category.isBlocked,


      }
    );
    fetchAdminCategory();
  } catch(error){
    console.log(error);
    
  }
}

 const handleCatchange = (e) =>{
    setCategory({...category,[e.target.name]:e.target.value,});
  };

  const submitCategory= async () =>{
    
    try{
      await postCategory(category);
      alert("Category Added");
      setCategory({
  name: "",
  description: "",
  parentcategory: ""
});
    }catch (error) {
      console.log(error);
    }
  }


const fetchCategory = async () => {
    try {
      const res = await getCategory();
         
      setCatlist(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };


  return (
    <CategoryContext.Provider
      value={{
    category,
     catlist,
     handleCatchange,
     fetchCategory,
     submitCategory,
     
     updateCategory,
     blockCategory,
     fetchAdminCategory,
        
        
      }}
    >
      {children}
    </CategoryContext.Provider>
    
  )
}

export const useCategory = () => useContext(CategoryContext);