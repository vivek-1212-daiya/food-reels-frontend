import React from 'react'
import { Link } from 'react-router-dom'
import '../../styles/auth.css'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function UserLogin() {

  const navigate = useNavigate();
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/user/login`,{
      email,
      password
    },{
      withCredentials:true
    });

    console.log(response.data);

    navigate("/");

  }

  


  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>Foodly</span>
        </div>

        <div className="auth-heading">
          <span className="role-badge">User account</span>
          <h1 id="login-title">Welcome back</h1>
          <p>Sign in to continue to your account.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="user-login-email">Email address</label>
          <input id="user-login-email" name="email" type="email" placeholder="you@example.com" />

          <label htmlFor="user-login-password">Password</label>
          <input id="user-login-password" name="password" type="password" placeholder="Your password" />

          <button className="primary-button" type="submit" >Sign in</button>
        </form>

        <p className="auth-switch">
          New to Foodly? <Link to="/user/register">Create an account</Link>
        </p>

        <Link className="partner-link" to="/food-partner/login">
          Sign in as a food partner
        </Link>
      </section>
    </main>
  )
}

export default UserLogin
