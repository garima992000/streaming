// src/pages/Login.jsx
import React, { useState } from "react";
import '../css/auth.css';
import { Link, useNavigate } from "react-router-dom";
import { useLoginUserMutation } from "../store/api/authApi";

const Login = () => {
    const navigate=useNavigate();
    const[login]=useLoginUserMutation();

    const[formData,setFormData]=useState({
        email:"",
        password:""
    })

    const handleChange=(e)=>{
        setFormData(
            {...formData,
            [e.target.name]:e.target.value}
        )
    }

    const handleSubmit=async()=>{
        try {
            const response=await login(formData).unwrap();
            const {status,token,refreshToken}=response;
            console.log(response);
            if(status===true){
                alert("User Logged In Successfully");
                localStorage.setItem('accessToken',token);
                localStorage.setItem('refreshToken',refreshToken);
                navigate('/dashboard');
            }
        } catch (error) {
            console.log('Failed Logging In:',error);
        }
    }
  return (
    <div className="screen">

      {/* Top Blue Section */}
      <div className="top-section"></div>

      {/* Card */}
      <div className="card">
        <div className="illustration">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135768.png"
            alt="illustration"
          />
        </div>

        <h2>Sign In</h2>
        <p>Enter valid username & password to continue</p>

        <input type="text" placeholder="Email" name="email" onChange={handleChange}/>
        <input type="password" placeholder="Password" name="password" onChange={handleChange}/>

        <div className="forgot">Forgot password?</div>

        <button className="login-btn" onClick={handleSubmit}>Login</button>

        {/* <div className="divider">Or Continue with</div>

        <div className="social">
          <button>Google</button>
          <button>Facebook</button>
        </div> */}

        <div className="bottom-text">
          Haven’t any account? <Link to='/signup'>Signup</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;