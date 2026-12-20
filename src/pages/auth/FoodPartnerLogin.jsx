import React from 'react'
import { Link } from 'react-router-dom'
import '../../styles/auth.css'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'


function FoodPartnerLogin() {

  const navigate = useNavigate();
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/food-partner/login`,{
      email,
      password
    },{
      withCredentials:true
    });

    console.log(response.data);
    navigate("/create-food");

  }


  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="partner-login-title">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>Foodly</span>
        </div>

        <div className="auth-heading">
          <span className="role-badge partner-badge">Food partner</span>
          <h1 id="partner-login-title">Partner sign in</h1>
          <p>Manage your restaurant and orders.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="partner-login-email">Business email</label>
          <input id="partner-login-email" name="email" type="email" placeholder="business@example.com" />

          <label htmlFor="partner-login-password">Password</label>
          <input id="partner-login-password" name="password" type="password" placeholder="Your password" />

          <button className="primary-button" type="submit" >Sign in</button>
        </form>

        <p className="auth-switch">
          New partner? <Link to="/food-partner/register">Create an account</Link>
        </p>

        <Link className="partner-link" to="/user/login">
          Sign in as a user
        </Link>
      </section>
    </main>
  )
}

export default FoodPartnerLogin
