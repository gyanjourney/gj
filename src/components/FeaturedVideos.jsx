"use client";

import { useState } from 'react'
import Reveal from './Reveal'
import VideoCard from './VideoCard'

export default function FeaturedVideos({ videos }) {
  const [selectedVideo, setSelectedVideo] = useState(null)

  return (
    <section id="videos" className="gj-section gj-section-alt">
      <div className="container">
        <Reveal as="p" className="gj-eyebrow">{"Featured videos"}</Reveal>
        <Reveal as="h2" className="gj-section-title">Featured Episodes</Reveal>
        {/* <Reveal as="p" className="gj-section-sub text-center gj-mx-auto">
          Selected episodes from Gyan Journeyshort descriptions below. Click any video to open it in a focused player.
        </Reveal> */}

        <div className="gj-video-grid">
          {videos.map((video, i) => (
            <VideoCard key={`${video.id}-${i}`} video={video} onSelect={setSelectedVideo} />
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div className="gj-video-modal" role="dialog" aria-modal="true">
          <div className="gj-video-modal-backdrop" onClick={() => setSelectedVideo(null)} />
          <div className="gj-video-modal-panel">
            <button
              type="button"
              className="gj-video-modal-close"
              onClick={() => setSelectedVideo(null)}
              aria-label="Close video"
            >
              ×
            </button>
            <div className="gj-video-modal-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="gj-video-modal-info">
              <h3>{selectedVideo.title}</h3>
              {/* <p className="gj-video-modal-duration">{selectedVideo.duration}</p> */}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
