import React from 'react'
import { Link,useNavigate } from "react-router-dom";
import  { useState, useEffect } from "react";
import UserService from '../../service/UserService';
import Navbar from '../../components/common/Navbar';
import { useProduct } from '../../contexts/ProductContext';

const Profile = () => {
  const{putProfile,getProfile}=UserService();
    const [profileData, setProfileData] = useState({
      name: "",
      email: "",
    
      phone: "",
      dob: "",
      gender: "",
      password: "",
     
    });  

    const [isEditing, setIsEditing] = useState(false);
     const {setSearch,search}=useProduct();

  const handleChange = (e) => {
  setProfileData({
    ...profileData,
    [e.target.name]: e.target.value,
  });
};

    const saveProfile = async () => {
  try {
const res = await putProfile(profileData);
setProfileData(res.data);
    alert("Profile Updated");
    setIsEditing(false);
  } catch (err) {
    console.log(err);
  }
};   


useEffect(() => {
  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      

setProfileData({
  ...res.data,
  dob: res.data.dob ? res.data.dob.split("T")[0] : "",
});
    } catch (err) {
      console.log(err);
    }
  };

  fetchProfile();
}, []);

    const navigate = useNavigate();



    const logout = () => {
  localStorage.removeItem("token"); 
   navigate("/login");
};
  return (
    <div>
        <Navbar active="" activeIcon="profile" search={search} setSearch={setSearch} />


    <div className='profile'>
        <h2>Profile</h2>
        <p>Home &gt;Profile</p>

        <div className='prbtns'>
        <div>
         <Link to="/profile">
                                    <button className="thisprofile">
                                        Profile
                                    </button>
                                </Link>
        
                                <Link to="/address">
                                    <button className="prbtn">
                                        Address
                                    </button>
                                </Link>
        
                                <Link to="/orders">
                                    <button className="prbtn">
                                        My Orders
                                    </button>
                                </Link>
        </div>
        </div>

        <div className='prform'>
            <div className='prfm1'>
                <div><label htmlFor="">Full Name</label><br />
                <input
                      type="text"
                      name="name"
                      value={profileData.name}
                      onChange={handleChange}
                      disabled={!isEditing}
                    /></div>

            <div><label htmlFor="">Email</label><br />
            <input type="email" 
            name="email"
            value={profileData.email}
            onChange={handleChange}
            disabled={!isEditing}
            /><br /></div> 

            <div><label htmlFor="">Phone Number</label><br />
            <input type="tel"
            name="phone"
            value={profileData.phone}
            onChange={handleChange}
             disabled={!isEditing}
        
            
            /><br /></div>

       </div>

        <div className='prfm2'>
           <div> <label htmlFor="">Date Of Birth</label><br />
            <input type="date"
            name='dob'
            value={profileData.dob}
            onChange={handleChange}
             disabled={!isEditing} /><br/></div>

            <div><label htmlFor="">Gender</label><br />
            <select
  name="gender"
  value={profileData.gender}
  onChange={handleChange}
  disabled={!isEditing}
>
  <option value="">Select Gender</option>
  <option value="Male">Male</option>
  <option value="Female">Female</option>
  <option value="Other">Other</option>
</select></div>

            <div><label htmlFor="">Password</label><br />
            <input type="password"
            name='password'
            value={profileData.password}
            onChange={handleChange}
            disabled={!isEditing} /></div>


        </div>

    </div>
   
<div className="prbuttons">
  {!isEditing ? (
    <button
      className="editBtn"
      onClick={() => setIsEditing(true)}
    >
      Edit
    </button>
  ) : (
    <button
      className="saveBtn"
      onClick={saveProfile}
    >
      Save
    </button>
  )}

  <button className="prlogout" onClick={logout}>
    Logout
  </button>
</div>


    </div>

    
    </div>
  )
}

export default Profile