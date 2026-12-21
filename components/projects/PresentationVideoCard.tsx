"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Video } from "lucide-react";
import type { PresentationVideo } from "@/types/portfolio";
import { cn } from "@/lib/utils";

export interface PresentationVideoCardProps {
  video: PresentationVideo;
  className?: string;
}

/**
 * Interactive YouTube Presentation Showcase.
 * Shows a crisp thumbnail + "Watch Project Presentation" button by default (no autoplay with sound).
 * Clicking loads the responsive 16:9 YouTube iframe directly at the exact start timestamp (48:30 = 2910s).
 */
export function PresentationVideoCard({ video, className }: PresentationVideoCardProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn("pres-video-card", className)}>
      <div className="pres-video-head">
        <div className="pres-video-meta">
          <span className="pres-video-pill">
            <Video size={12} aria-hidden="true" />
            {video.label}
          </span>
          <span className="pres-video-channel">{video.channelName}</span>
        </div>
        <h3 className="pres-video-title">{video.title}</h3>
        <p className="pres-video-desc">{video.description}</p>
      </div>

      <div className="pres-video-frame">
        {playing ? (
          <iframe
            src={`${video.embedUrl}&autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="pres-video-iframe"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="pres-video-poster-btn"
            aria-label={`${video.title} — start playback at 48:30`}
          >
            <Image
              src={video.thumbnailSrc}
              alt={`${video.title} video thumbnail`}
              width={1280}
              height={720}
              className="pres-video-thumb"
            />
            <span className="pres-video-scrim" aria-hidden="true" />
            <span className="pres-video-play-orb" aria-hidden="true">
              <Play size={26} fill="currentColor" />
            </span>
            <span className="pres-video-ts-chip">48:30</span>
          </button>
        )}
      </div>

      <div className="pres-video-actions">
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="pres-video-cta"
        >
          <Play size={14} fill="currentColor" aria-hidden="true" />
          <span>Watch Project Presentation</span>
        </button>

        <a
          href={video.watchUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="pres-video-ext"
        >
          <span>Open on YouTube (48:30)</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
