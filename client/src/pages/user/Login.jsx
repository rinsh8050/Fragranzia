import { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';


import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext"; // adjust path if needed

function Login() {
    const [lform, setLform] = useState({ name: "", password: "" });
    const navigate = useNavigate();
    const { setAuth } = useContext(AuthContext);

    const handlelform = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/auth/login", lform);

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("name", res.data.name);
            localStorage.setItem("userId", res.data.userId);
            localStorage.setItem("profileImage", res.data.image);

            setAuth({
                accessToken: res.data.token,
                role: res.data.role,
                name: res.data.name,
                id: res.data.userId,
                image: res.data.image,
            });

            if (res.data.role === "Admin") {
                navigate("/dashboard");
            } else {
                navigate("/home");
            }
        } catch (error) {
            console.log("LOGIN ERROR:", error.response?.data);
            alert(error.response?.data?.message || "Login failed");
        }
    };
  return (
    <div className="container2">
        <div className="left2">
           <div className="text2">
            <h1 className='lh2'>Let’s Get Started!</h1>
            <p>Create your account and unlock the <br/>
                 full potential of Fragranzia.</p>
           </div>
          
        </div>

        <div className="right2">
            <div className="btn2">
                <button><img src="/google_logo-removebg-preview.png" alt="" width="15px"/>   Google</button>
                <button><img src="/fb_logo-removebg-preview.png" alt=""width="15px"/>    Facebook</button>
                <p className="pp2">
                    _________________   or sign in with email   _______________
                </p>
            </div>
            <form onSubmit={handlelform}>
                <input type="text" required placeholder=" Enter your username" onChange={(e)=>setLform({...lform,name:e.target.value})}/><br/>
               
                <input type="password"required placeholder="Enter your password" onChange={(e)=>setLform({...lform,password:e.target.value})}/><br/>
               
                 <a className="a" href="">Forgot Password?</a>
           
                    <button className="login-btn">Log In</button>
                    <p >Don't have an account? <Link to="/register">Sign In</Link> </p>
           </form>
           
        </div>
    </div>
  )
}

export default Login;