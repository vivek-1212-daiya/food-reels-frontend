
import React,{useState,useEffect} from 'react'
import '../../styles/profile.css'
import axios from 'axios'
import {useParams} from 'react-router-dom'

function Profile() {


  const {id} = useParams();
  const [profile,setProfile] = useState(null);
  const [videos,setVideos] = useState([]);
  
  useEffect(()=>{
    axios.get(`${import.meta.env.VITE_API_URL}/api/food-partner/${id}`,{
      withCredentials:true
    }).then(res=>{
      setProfile(res.data.foodPartner)
      console.log(res.data.foodPartner.foodItems)
      setVideos(res.data.foodPartner.foodItems)
    })
  },[id]);



  return (
    <main className="partner-profile-page">
      <section className="partner-profile-card" aria-label="Food partner profile">
        <header className="partner-profile-header">
          <div className="partner-avatar" aria-label="Food partner profile photo">
            <span>FP</span>
          </div>

          <div className="partner-details">
            <p className="partner-name">{profile?.contactName}</p>
            <p className="partner-address">{profile?.address}</p>
          </div>
        </header>

        <div className="partner-stats" aria-label="Partner statistics">
          <div className="partner-stat">
            <span>Total meals</span>
            <strong>{profile?.totalMeals}</strong>
          </div>
          <div className="partner-stat">
            <span>Customer served</span>
            <strong>{profile?.customerServed}</strong>
          </div>
        </div>

        <div className="partner-video-grid" aria-label="Food partner videos">
          {videos.map((v) => (
            <article className="partner-video" key={v._id}>
              <span>
                <video 
                src={v.video}
                muted
                preload="metadata"
                />
                
              </span>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Profile