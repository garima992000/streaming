// src/pages/Signup.jsx
import React, { useState } from "react";
import "../css/auth.css";
import { Link, useNavigate } from "react-router-dom";
import { useSignupUserMutation } from "../store/api/authApi";

const Signup = () => {
  const navigate=useNavigate();
  const[signup,{error,loading}]=useSignupUserMutation();
  const[formData,setFormData]=useState({
    name:"",
    email:"",
    password:""
  })

  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    })
  }

  const handleSubmit=async()=>{
    try {
      const response=await signup(formData).unwrap();
      const {status}=response;
      console.log(response);
      console.log(status);
      if(status===true){
        alert("Successfully signed up");
        navigate('/login')
      }
    } catch (error) {
      console.log("Login Failed:",error);
    }
  }
  return (
    <div className="screen">

      {/* Blue Top Section */}
      <div className="top-section"></div>

      {/* White Card */}
      <div className="card">

        <div className="illustration">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135768.png"
            alt="signup illustration"
          />
        </div>

        <h2>Sign Up</h2>
        <p>Use proper information to continue</p>

        <input type="text" placeholder="Full Name" name="name" onChange={handleChange}/>
        <input type="email" placeholder="Email Address" name="email" onChange={handleChange}/>
        <input type="password" placeholder="Password" name="password" onChange={handleChange}/>

        <button className="login-btn" onClick={handleSubmit}>Create Account</button>

        {/* <div className="divider">Or Continue with</div>

        <div className="social">
          <button>Google</button>
          <button>Facebook</button>
        </div> */}

        <div className="bottom-text">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>

      </div>
    </div>
  );
};

export default Signup;