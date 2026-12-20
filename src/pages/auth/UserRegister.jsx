import React from 'react'
import { Link } from 'react-router-dom'
import '../../styles/auth.css'

import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function UserRegister() {

  const navigate = useNavigate();

  const handleSubmit = async(e) =>{

    
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
  
    const fullName = e.target.username.value;


    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/user/register`,{
      fullName,
      email,
      password
    },{
      withCredentials:true
    })

    
   
    navigate("/");

    

  }


  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>Foodly</span>
        </div>

        <div className="auth-heading">
          <span className="role-badge">User account</span>
          <h1 id="register-title">Create your account</h1>
          <p>Join us and discover great food near you.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="user-name">Full name</label>
          <input id="user-name" name="username" type="text" placeholder="Your full name" />

          <label htmlFor="user-email">Email address</label>
          <input id="user-email" name="email" type="email" placeholder="you@example.com" />

          <label htmlFor="user-password">Password</label>
          <input id="user-password" name="password" type="password" placeholder="Create a password" />

          <button className="primary-button" type="submit" >Create account</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/user/login">Sign in</Link>
        </p>

        <Link className="partner-link" to="/food-partner/register">
          Register as a food partner
        </Link>
      </section>
    </main>
  )
}

export default UserRegister
