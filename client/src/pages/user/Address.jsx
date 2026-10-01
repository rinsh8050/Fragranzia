import  { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import UserService from '../../service/UserService';
import Navbar from '../../components/common/Navbar';
import { useProduct } from '../../contexts/ProductContext';

const Address = () => {
const{postAddress,getAddress,putAddress}=UserService();
const [addressList, setAddressList] = useState([]);
const [isEdit, setIsEdit] = useState(false);
const [editId, setEditId] = useState(null);
const [isEditing, setIsEditing] = useState(false);
 const {setSearch,search}=useProduct();

    const [formData, setFormData] = useState({
  type: "Home",
  fullName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  landmark: "",
  pincode: "",
  altPhone: "",
});
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const fetchAddress = async () => {
  try {
    const response = await getAddress();
    setAddressList(response.data);
  } catch (error) {
    console.log(error);
  }
};




    const[showAdd,setShowAdd]=useState(false);
   
const handleAdd = () => {
  setFormData({
    type: "Home",
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    landmark: "",
    pincode: "",
    altPhone: "",
  });

  setIsEdit(false);
  setEditId(null);
  setIsEditing(true);
  setShowAdd(true);
};

const handleSave = async () => {
  try {

    if (isEdit) {
      await putAddress(editId, formData);
    } else {
      await postAddress(formData);
    }

    fetchAddress();

    setShowAdd(false);

  } catch (error) {
    console.log(error);
  }
};

const handleEdit = (address) => {
  setFormData(address);
  setEditId(address._id);
  setIsEdit(true);
  setIsEditing(false);
  setShowAdd(true);
};

const handleSetDefault = async (id) => {
  try {
    await putAddress(id, {
      isDefault: true
    });

    await fetchAddress();

  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchAddress();
}, []);
    
  return (
    <div>  
       
            <Navbar active="" activeIcon="profile" search={search} setSearch={setSearch} />


    <div className='profile'>
        <h2>Profile</h2>
        <p>Home &gt; Address</p>

        <div className='prbtns'>
                    <div  className='prbtnlinks'> <Link to="/profile"><button className='prbtn'>Profile</button></Link> <Link to="/address"><button className='thisaddress'>Address</button></Link> <Link to="/orders"><button className='prbtn'>My Orders</button></Link> </div>
                     <div><button className="addaddress" onClick={handleAdd}>Add Address</button></div> 
        </div>
        </div>
       {showAdd && (
  <div className="popup-overlay">
    <div className="address-popup">

      <h2>Address Type</h2>

      <div className="address-type">
        <button type='button'
            className={formData.type === "Home" ? "active" : ""}
            onClick={() =>
                setFormData({ ...formData, type: "Home" })
            }>
   Home
</button>
        <button type='button' className={formData.type === "Office" ? "active" : ""}
            onClick={() =>
                setFormData({ ...formData, type: "Office" })
            } >Office</button>
        <button type='button' className={formData.type === "Other" ? "active" : ""}
            onClick={() =>
                setFormData({ ...formData, type: "Other" })
            }
        > Other</button>
      </div>

      <div className="row2">
        <div className="input-group">
          <label>Full Name</label>
          <input type="text" placeholder="Enter full name"
          onChange={handleChange}
          name="fullName"
         value={formData.fullName}
         disabled={!isEditing} />
        </div>

        <div className="input-group">
          <label>Phone Number</label>
          <input type="text" placeholder="Enter 10-digit mobile number" 
          onChange={handleChange}
            name="phone"
            value={formData.phone}
            disabled={!isEditing}/>
        </div>
      </div>

      <div className="input-group">
        <label>Address</label>
        <textarea
          rows="5"
          placeholder="Enter house or building details"
          onChange={handleChange}
            name="address"
             value={formData.address}
             disabled={!isEditing}
        ></textarea>
      </div>

      <div className="row3">
        <div className="input-group">
          <label>City/District</label>
          <input type="text" placeholder="Enter City/District"
          onChange={handleChange}
            name="city"
  value={formData.city} 
  disabled={!isEditing}/>
        </div>

        <div className="input-group">
          <label>State</label>
          <input type="text" placeholder="Enter state"
          onChange={handleChange}
            name="state"
  value={formData.state}
  disabled={!isEditing} />
        </div>

        <div className="input-group">
          <label>Land Mark</label>
          <input type="text" placeholder="Enter landmark" 
          onChange={handleChange}
            name="landmark"
  value={formData.landmark}
  disabled={!isEditing}/>
        </div>
      </div>

      <div className="row2">
        <div className="input-group">
          <label>PinCode</label>
          <input type="text" placeholder="Enter pincode"
          onChange={handleChange}
            name="pincode"
  value={formData.pincode}
  disabled={!isEditing}/>
        </div>

        <div className="input-group">
          <label>Alternative Phone number(Optional)</label>
          <input type="text" placeholder="Enter phone number" 
          onChange={handleChange}
            name="altPhone"
  value={formData.altPhone}
  disabled={!isEditing}/>
        </div>
      </div>

      <div className="save-btn">
  {!isEdit ? (
    <button onClick={handleSave}>Save</button>
  ) : !isEditing ? (
    <button onClick={() => setIsEditing(true)}>Edit</button>
  ) : (
    <button onClick={handleSave}>Save</button>
  )}
</div>

    </div>
  </div>
)}


<div className="address-list">
  {addressList.map((item) => {

    const addressNumber =
      addressList.filter(
        address => address.type === item.type
      ).findIndex(
        address => address._id === item._id
      ) + 1;

    return (
      <div className="address-card" key={item._id}>

        {/* TOP ROW */}
        <div className="address-card-top">

          <h3>
            Address {addressNumber}
          </h3>

          <span className="card-type">
            {item.type}
          </span>

        </div>

        {/* ADDRESS DETAILS */}
        <p><b>{item.fullName}</b></p>
       <p>{item.address}<br/>{item.city}, {item.state} - {item.pincode}</p>

        

       
       <div className='address-bottom'> <p>☎ {item.phone}</p> <div className="address-card-buttons">

          <button
            className="edit-address-btn"
            onClick={() => handleEdit(item)}
          >
            Edit
          </button>

          {!item.isDefault && (
            <button
              className="default-address-btn"
              onClick={() => handleSetDefault(item._id)}
            >
              Set as Default
            </button>
          )}
           {item.isDefault && (
          <button
              className="default-badge">
            Default
          </button>
        )}


        </div>
      </div>
       
       
        

      </div>
    );
  })}
</div>







        </div>
  )
}

export default Address