import React, { useEffect, useState } from 'react'
import '../../styles/home.css'
import axios from 'axios'
import ReelFeed from '../../components/ReelFeed'
import {Navigate,useNavigate} from 'react-router-dom'

function Home() {
  const [reels,setReels] = useState([]);
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);

    axios.get(`${import.meta.env.VITE_API_URL}/api/food`, {
      withCredentials: true
    })
    .then(res => {
      setReels(res.data.foodItems);
    })
    .catch(err => {
      if (err.response?.status === 401) {
        navigate('/user/login');
        console.log(err)
      } else {
        console.log(err);
      }
    })
    .finally(() => {
      setLoading(true);
    });

  }, []);

  async function likeVideo(item){
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/food/like`,{foodId:item._id},{
      withCredentials:true
    });
    if(res.data.like){
     
      setReels((prev)=>prev.map((v)=>v._id===item._id ? {...v,likeCount:v.likeCount+1}:v ));
    }else{
      setReels((prev)=>prev.map((v)=>v._id===item._id ? {...v,likeCount:v.likeCount-1}:v ));

    }
  }

  async function bookmarkVideo(item){

    const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/food/save`,{
      foodId: item._id
    },{
      withCredentials:true
    })
    if(response.data.save){
   
      setReels((prev)=>prev.map((v)=>v._id===item._id ? {...v,bookmarkCount:v.bookmarkCount+1}:v ));
    }else{
      setReels((prev)=>prev.map((v)=>v._id===item._id ? {...v,bookmarkCount:v.bookmarkCount-1}:v ));

    }



  }

  if(loading==false){
    return <h1>loading.....</h1>
  }

  if(reels.length===0){
    return <h1>no reels available till now...</h1>
  }



  return (
    <ReelFeed
      reels={reels}
      activePage="home"
      onLike={likeVideo}
      onSave={bookmarkVideo}
    />
  )
}

export default Home