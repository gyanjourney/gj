"use client";

import Image from "next/image";
import { Play, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function VideoCard({ video, onSelect }) {
  return (
    <Reveal className="gj-video-col">
      <div className="gj-video-card">
        <div
          className="gj-video-thumb"
          role="button"
          tabIndex={0}
          aria-label={`Play ${video.title}`}
          onClick={() => onSelect(video)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect(video)}
        >
          <Image
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt={`Thumbnail for ${video.title}`}
            loading="lazy"
            width={480}
            height={270}
            unoptimized
          />
          <span className="gj-video-duration">{video.duration}</span>
          <span className="gj-play-btn">
            <Play size={22} fill="currentColor" />
          </span>
        </div>

        <div className="gj-video-body">
          <h3 className="gj-video-title">{video.title}</h3>
          {video.description && <p className="gj-video-desc">{video.description}</p>}
          <button type="button" className="btn gj-btn-outline btn-sm gj-watch-btn" onClick={() => onSelect(video)}>
            Watch Now <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </Reveal>
  );
}
