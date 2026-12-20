
import React, { useState,useEffect } from 'react'
import '../../styles/create-food.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function CreateFood() {
  const [selectedVideo, setSelectedVideo] = useState(null)
  const navigate = useNavigate();

  const handleVideoChange = (event) => {
    const files = event.target.files

    if (!files || files.length === 0) {
      setSelectedVideo(null)
      return
    }

    if (files.length > 1) {
      event.target.value = ''
      setSelectedVideo(null)
      return
    }

    setSelectedVideo(files[0])
  }


  const onSubmit = async(e) =>{
    e.preventDefault();
    const foodName=e.target.foodName.value;
    const description = e.target.description.value;
    const videoFile = selectedVideo;
    const formData = new FormData();
    formData.append('name',foodName);
    formData.append('description',description);
    formData.append('video',videoFile);

    const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/food`,formData,{withCredentials:true});
    
    navigate("/");



  }


  return (
    <main className="create-food-page">
      <section className="create-food-card" aria-labelledby="create-food-title">
        <div className="create-food-heading">
          <span className="create-food-badge">Food partner</span>
          <h1 id="create-food-title">Add a new food</h1>
          <p>Share a short video and details about your latest dish.</p>
        </div>

        <form className="create-food-form" encType="multipart/form-data" onSubmit={onSubmit}>
          <div className="create-food-field">
            <label htmlFor="food-video">Food video</label>
            <label
              className={`video-upload${selectedVideo ? ' has-file' : ''}`}
              htmlFor="food-video"
            >
              <span className="video-upload-icon" aria-hidden="true">
                {selectedVideo ? '✓' : '+'}
              </span>
              <span>
                <strong>
                  {selectedVideo ? selectedVideo.name : 'Choose a video'}
                </strong>
                <small>
                  {selectedVideo
                    ? 'Video selected • Click to replace'
                    : 'MP4, MOV or WebM'}
                </small>
              </span>
            </label>
            <input
              id="food-video"
              name="video"
              type="file"
              accept="video/*"
              multiple={false}
              onChange={handleVideoChange}
              required
            />
          </div>

          <div className="create-food-field">
            <label htmlFor="food-name">Food name</label>
            <input
              id="food-name"
              name="foodName"
              type="text"
              placeholder="e.g. Crispy vegetable bowl"
              required
            />
          </div>

          <div className="create-food-field">
            <label htmlFor="food-description">Description</label>
            <textarea
              id="food-description"
              name="description"
              rows="5"
              placeholder="Tell customers what makes this dish special..."
              required
            />
          </div>

          <button className="create-food-button" type="submit">
            Create food
          </button>
        </form>
      </section>
    </main>
  )
}

export default CreateFood