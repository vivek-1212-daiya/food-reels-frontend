import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../styles/home.css'
import axios from 'axios'
import ReelFeed from '../../components/ReelFeed'

function Saved() {
  const [videos, setVideos] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/food/save`, {
      withCredentials: true,
    })
      .then((response) => {
        const savedFoods = response.data.savedFoods.map((item) => item.food)
        setVideos(savedFoods)
      })
      .catch((requestError) => {
        if (requestError.response?.status === 404) {
          setVideos([])
          return
        }

        setError('Unable to load saved videos.')
      })
  }, [])

  async function likeVideo(item) {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/food/like`,
      { foodId: item._id },
      { withCredentials: true },
    )

    if (response.data.like) {
      setVideos((previous) =>
        previous.map((video) =>
          video._id === item._id
            ? { ...video, likeCount: video.likeCount + 1 }
            : video,
        ),
      )
    } else {
      setVideos((previous) =>
        previous.map((video) =>
          video._id === item._id
            ? { ...video, likeCount: video.likeCount - 1 }
            : video,
        ),
      )
    }
  }

  async function bookmarkVideo(item) {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/api/food/save`,
      { foodId: item._id },
      { withCredentials: true },
    )

    setVideos((previous) =>
      previous.filter((video) => video._id !== item._id),
    )
  }

  if (error) {
    return <main className="saved-page"><p>{error}</p></main>
  }

  if (videos.length === 0) {
    return (
      <main className="saved-page">
        <section className="saved-empty" aria-labelledby="saved-title">
          <h1 id="saved-title">No saved videos</h1>
          <p>Save a reel from the home page to see it here.</p>
          <Link className="visit-store-button" to="/">
            Go to home
          </Link>
        </section>
      </main>
    )
  }

  return (
    <ReelFeed
      reels={videos}
      activePage="saved"
      onLike={likeVideo}
      onSave={bookmarkVideo}
    />
  )
}

export default Saved