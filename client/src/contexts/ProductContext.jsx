import {  createContext, useContext, useState } from "react";

import UserService from "../service/UserService";

const ProductContext = createContext();

export const ProductProvider = ({children}) =>{

    const{getProduct,postProduct,putProduct,getAdminProduct}=UserService(); 


const [formData, setFormData] = useState({
  title: "",
  price: "",

  salePrice: "",
  quantity: "",
  tags: "",
  category: "",
  offer: "",
  description: "",
  image: null,
});  
const [productlist, setProductlist] = useState([]);

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};
const submitProduct = async (e) => {
  e.preventDefault();

  try {
    const data = new FormData();

data.append("title", formData.title);
data.append("price", formData.price);
data.append("salePrice", formData.salePrice);
data.append("quantity", formData.quantity);
data.append("tags", formData.tags);
data.append("category", formData.category);
data.append("offer", formData.offer);
data.append("description", formData.description);
data.append("image", formData.image);

await postProduct(data);
    alert("Product Added");
    setFormData({ title: "",
  price: "",

  salePrice: "",
  quantity: "",
  tags: "",
  category: "",
  offer: "",
  description: "",
  image: null})
  } catch (error) {
    console.log(error);
  }
};

const updateProduct = async (product) => {
  try {
    const data = new FormData();

    data.append("title", product.title);
    data.append("price", product.price);
    data.append("salePrice", product.salePrice);
    data.append("quantity", product.quantity);
    data.append("tags", product.tags);
  data.append(
  "category",
  product.category?._id || product.category
);
    data.append("offer", product.offer);
    data.append("description", product.description);

    if (product.image instanceof File) {
      data.append("image", product.image);
    }

    await putProduct(product._id,data);

    alert("Product Updated");

    fetchProduct();

  } catch (err) {
    console.log(err);
  }
};

const fetchProduct = async () => {
    try {
      const res = await getProduct();
          console.log("Response:", res.data);
      setProductlist(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };
  

  const fetchAdminProduct = async () => {
  try {
    const res = await getAdminProduct();

    setProductlist(res.data);
  } catch (error) {
    console.log(error);
  }
};

const blockProduct = async (product) => {
  try {
    await putProduct(product._id,
      {
        ...product,
        isBlocked: !product.isBlocked,
      }
    );

    fetchAdminProduct();
  } catch (error) {
    console.log(error);
  }
};


const [search, setSearch] = useState("");

const filteredProducts = productlist.filter((product) =>
  product.title.toLowerCase().includes(search.toLowerCase())
);

return (
    <ProductContext.Provider
      value={{
       formData,
        
        handleChange,
        submitProduct,
        setFormData,
        productlist,
        updateProduct,
        blockProduct,
        fetchProduct,
        fetchAdminProduct,
        filteredProducts,
        setSearch,
        search
        
        
      }}
    >
      {children}
    </ProductContext.Provider>
  );

};
export const useProduct = () => useContext(ProductContext);