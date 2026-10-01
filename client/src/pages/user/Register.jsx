import axios from 'axios';
import React, { useState } from 'react'
import { Link } from "react-router-dom";
function Register() {
  const[rform,setRform]=useState({name:"",email:"", password:"",cpass:""});
 const handlerform = async (e)=>{
  e.preventDefault();
  if (rform.password !== rform.cpass) {
    alert("Passwords do not match");
    return;
  }

 try{ await axios.post("http://localhost:5000/auth/register",{
    name: rform.name,
  email: rform.email,
  password: rform.password,
  });
  alert ("Registered succesfully");
 }catch(error){ alert("Registration Failed");
    console.log(error);}
};

  return (
    <div className="container">
      <div className="left">
        <div className="text">
          <h1 className='lh'>Let’s Get Started!</h1>
          <p>
            Create your account and unlock the <br />
            full potential of Fragranzia.
          </p>
        </div>
      </div>

      <div className="right">
        <div className="btn">
          <button>
            <img src="/google_logo-removebg-preview.png" alt="" width="15px" /> Google
          </button>
          <button>
            <img src="/fb_logo-removebg-preview.png" alt="" width="15px" /> Facebook
          </button>

          <p className="pp">
            _________________ or sign in with email _________________
          </p>
        </div>

        <form onSubmit={handlerform}>
          <input type="text" placeholder="Your username" onChange={(e)=>setRform({...rform,name:e.target.value})} /><br />
          <input type="email" placeholder="Enter your E-mail" onChange={(e)=>setRform({...rform,email:e.target.value})}/><br />
          <input type="password" placeholder="Enter your password"onChange={(e)=>setRform({...rform,password:e.target.value})} /><br />
          <input type="password" placeholder="Confirm your password" onChange={(e)=>setRform({...rform,cpass:e.target.value})}/><br />

          <label>
            <input type="checkbox" />
            Agree with <a href="#">Terms & Conditions</a>
          </label><br />

          <button type='submit'><b>Sign Up</b></button>
          <p>
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </form>
      </div>
      
    </div>
   
  )
}

export default Register