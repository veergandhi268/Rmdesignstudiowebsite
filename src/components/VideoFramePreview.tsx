import React, { useEffect, useRef, useState } from 'react';
import type { VideoClipSpec } from '../types';

interface VideoFramePreviewProps {
  clip: VideoClipSpec;
  alt: string;
  className?: string;
  playOnHover?: boolean;
  autoPlayClip?: boolean;
}

export const VideoFramePreview: React.FC<VideoFramePreviewProps> = ({
  clip,
  alt,
  className = '',
  playOnHover = true,
  autoPlayClip = false,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Seek immediately to the curated architectural frame whenever clip changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const seekToPoster = () => {
      if (video.readyState >= 1) {
        video.currentTime = autoPlayClip ? clip.startTime : clip.posterTime;
        if (autoPlayClip) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    };

    seekToPoster();
    video.addEventListener('loadedmetadata', seekToPoster);
    return () => {
      video.removeEventListener('loadedmetadata', seekToPoster);
    };
  }, [clip.posterTime, clip.startTime, autoPlayClip]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if ((isHovering && playOnHover) || autoPlayClip) {
      if (video.currentTime >= clip.endTime || video.currentTime < clip.startTime) {
        video.currentTime = clip.startTime;
      }
    }
  };

  const handleMouseEnter = () => {
    if (!playOnHover || autoPlayClip) return;
    setIsHovering(true);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = clip.startTime;
    video.playbackRate = 0.78;
    void video.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (!playOnHover || autoPlayClip) return;
    setIsHovering(false);
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = clip.posterTime;
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#221E1A] ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={alt}
    >
      <video
        ref={videoRef}
        src={`/videos/risha-mehta-hero.mp4#t=${clip.posterTime}`}
        muted
        playsInline
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        className={`w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          playOnHover ? 'group-hover:scale-[1.035]' : ''
        }`}
      />
    </div>
  );
};
