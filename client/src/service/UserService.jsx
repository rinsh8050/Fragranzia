import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { axiosPublic } from "../axios";


const UserService = () => {

    const axiosPrivate = useAxiosPrivate()

    
const getProduct = async () => {
    const response = await axiosPublic.get("/products/user");
    return response;
};

     const getAdminProduct = async () => {
        const response = await axiosPrivate.get("/products");
        return response;
    };
    

    const postProduct = async (data) => {
        const response = await axiosPrivate.post("/products", data);
        return response;
    };

    const putProduct = async (productId, data) => {
        const response = await axiosPrivate.put(`/products/${productId}`, data);
        return response;
    };

   

    const deleteProduct = async (productId) => {
        const response = await axiosPrivate.delete(`/products/${productId}`);
        return response;
    };
    
const getCategory = async () => {
    const response = await axiosPublic.get("/category/user");
    return response;
};

     const getAdminCategory = async () => {
        const response = await axiosPrivate.get("/category");
        return response;
    };
    

    const postCategory = async (data) => {
        const response = await axiosPrivate.post("/Category", data);
        return response;
    };

    const putCategory = async (categoryId, data) => {
        const response = await axiosPrivate.put(`/category/${categoryId}`, data);
        return response;
    };

   

    const deleteCategory = async (categoryId) => {
        const response = await axiosPrivate.delete(`/category/${categoryId}`);
        return response;
    };

    const getCart = async ()=>{
        const response = await axiosPrivate.get("/auth/cart");
        return response;
    }

    const putCart = async (cart)=>{
        const response = await axiosPrivate.put("/auth/cart",{cart})
        return response;
    }

    const getWlist = async ()=>{
        const response = await axiosPrivate.get("/auth/wlist");
        return response;
    }

    const putWlist = async (wlist)=>{
        const response = await axiosPrivate.put("/auth/wlist",{wlist})
        return response;
    }

   const putProfile = async (data) => {
  const response = await axiosPrivate.put("/auth/profile", data);
  return response;
};

const getProfile = async () => {
  const response = await axiosPrivate.get("/auth/profile");
  return response;
};

const postAddress = async (data) => {
    const response = await axiosPrivate.post("/auth/address", data);
    return response;
};

const getAddress = async () => {
  const response = await axiosPrivate.get("/auth/address");
  return response;
};

const putAddress = async (id, data) => {
  const response = await axiosPrivate.put(`/auth/address/${id}`, data);
  return response;
};

const createOrder = (data) => {
    return axiosPrivate.post("/orders", data);
};

const verifyPayment = async (data) => {
    const response = await axiosPrivate.post("/orders/verify-payment", data);
    return response;
};

const cancelUnpaidOrder = async (orderId) => {
    const response = await axiosPrivate.post("/orders/cancel-unpaid", { orderId });
    return response;
};

const getOrders = async () => {
    const response = await axiosPrivate.get("/orders/my-orders");
    return response;
};

// Admin: all orders (not just the logged-in user's)
const getAllOrders = async () => {
    const response = await axiosPrivate.get("/orders");
    return response;
};

// Admin: all registered customers
// ⚠️ Guessed based on your /auth/... pattern — confirm this matches your actual backend route
const getAllUsers = async () => {
    const response = await axiosPrivate.get("/auth/users");
    return response;
};

return {
  getProduct,
  getAdminProduct,
  postProduct,
  putProduct,
  deleteProduct,
  getCategory,
  getAdminCategory,
  postCategory,
  putCategory,
  deleteCategory,
  getCart,
  putCart,
  getWlist,
  putWlist,
  putProfile,
  getProfile,
  postAddress,
  getAddress,
  putAddress,
  createOrder,
  verifyPayment,
  cancelUnpaidOrder,
  getOrders,
  getAllOrders,
  getAllUsers
  
};
};

export default UserService;