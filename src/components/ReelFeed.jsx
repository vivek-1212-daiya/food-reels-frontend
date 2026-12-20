import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s-7.5-4.7-9.6-9C.8 8.7 2.7 5 6.5 5c2.1 0 3.7 1.2 4.5 2.5C11.8 6.2 13.4 5 15.5 5c3.8 0 5.7 3.7 4.1 7-2.1 4.3-7.6 9-7.6 9Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BookmarkIcon({ filled = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CommentIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M21 11.5a8.4 8.4 0 0 1-8.8 8.2 9.7 9.7 0 0 1-3-.5L3 21l1.8-5a8 8 0 0 1-1.5-4.5A8.4 8.4 0 0 1 12.1 3 8.4 8.4 0 0 1 21 11.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HomeIcon({ filled = false }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 11.5 12 4l9 7.5v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8Z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ReelFeed({ reels, activePage, onLike, onSave }) {
  const reelRefs = useRef([])
  const reelFeedRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target

          if (entry.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.72 },
    )

    reelRefs.current.forEach((video) => {
      if (video) observer.observe(video)
    })

    return () => observer.disconnect()
  }, [reels])

  const handleHomeClick = () => {
    if (reelFeedRef.current) {
      reelFeedRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <main ref={reelFeedRef} className="reel-feed" aria-label="Food videos">
      {reels.map((reel, index) => (
        <article className="reel" key={reel._id}>
          <video
            ref={(element) => {
              reelRefs.current[index] = element
            }}
            className="reel-video"
            src={reel.video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`Food reel ${reel._id}`}
          />

          <div className="reel-shade" aria-hidden="true" />

          <div className="reel-details">
            <p className="reel-description">{reel.description}</p>
            <Link className="visit-store-button" to={`/food-partner/${reel.foodPartner}`}>
              Visit now
            </Link>
          </div>

          <div className="reel-actions" aria-label="Reel actions">
            <button
              className="reel-action"
              type="button"
              aria-label="Like"
              onClick={() => onLike(reel)}
            >
              <HeartIcon />
              <span>{reel.likeCount ?? 0}</span>
            </button>
            <button
              className="reel-action"
              type="button"
              aria-label="Save"
              onClick={() => onSave(reel)}
            >
              <BookmarkIcon />
              <span>{reel.bookmarkCount ?? 0}</span>
            </button>
            <button className="reel-action" type="button" aria-label="Comments">
              <CommentIcon />
              <span>comments</span>
            </button>
          </div>

          <nav className="reel-bottom-nav" aria-label="Main navigation">
            <Link
              className={`reel-nav-item${activePage === 'home' ? ' reel-nav-item--active' : ''}`}
              to="/"
              onClick={handleHomeClick}
            >
              <HomeIcon filled={activePage === 'home'} />
              <span>Home</span>
            </Link>
            <Link
              className={`reel-nav-item${activePage === 'saved' ? ' reel-nav-item--active' : ''}`}
              to="/saved"
            >
              <BookmarkIcon filled={activePage === 'saved'} />
              <span>Saved</span>
            </Link>
          </nav>
        </article>
      ))}
    </main>
  )
}

export default ReelFeed
