import React from 'react'
import { Link } from 'react-router-dom'
import '../../styles/auth.css'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

function FoodPartnerRegister() {
  const navigate = useNavigate();

  const handleSubmit = async(e) =>{

    e.preventDefault();
    const name = e.target.businessName.value;
    const email = e.target.email.value;
    const address = e.target.address.value;
    const phone = e.target.phone.value;
    const password = e.target.password.value;

    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/food-partner/register`,{
      contactName:name,
      email,
      address,
      phone,
      password
    },{
      withCredentials:true
    });

    console.log(response.data);
    navigate("/create-food");
  }



  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="partner-register-title">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">F</span>
          <span>Foodly</span>
        </div>

        <div className="auth-heading">
          <span className="role-badge partner-badge">Food partner</span>
          <h1 id="partner-register-title">Grow with Foodly</h1>
          <p>Create a partner account for your business.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} >
          <label htmlFor="partner-name">Business name</label>
          <input id="partner-name" name="businessName" type="text" placeholder="Your restaurant name" />

          <label htmlFor="partner-email">Business email</label>
          <input id="partner-email" name="email" type="email" placeholder="business@example.com" />

          <label htmlFor="partner-name">Address</label>
          <input id="partner-address" name="address" type="text" placeholder="address please.." />

          <label htmlFor="partner-phone">Phone number</label>
          <input id="partner-phone" name="phone" type="tel" placeholder="+1 555 000 0000" />

          <label htmlFor="partner-password">Password</label>
          <input id="partner-password" name="password" type="password" placeholder="Create a password" />

          <button className="primary-button" type="submit" >Create partner account</button>
        </form>

        <p className="auth-switch">
          Already a partner? <Link to="/food-partner/login">Sign in</Link>
        </p>

        <Link className="partner-link" to="/user/register">
          Register as a user
        </Link>
      </section>
    </main>
  )
}

export default FoodPartnerRegister
