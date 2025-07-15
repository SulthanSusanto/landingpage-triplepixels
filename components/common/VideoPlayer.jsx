"use client";

import { useEffect } from "react";

export default function VideoPlayer({ videoId }) {
  // useEffect(() => {
  //   const video = document.getElementById("videoPlayer");
  //   const toggleBtn = document.getElementById("togglePlayBtn");
  //   const progressBar = document.getElementById("progressBar");

  //   const togglePlay = () => {
  //     if (video.paused) {
  //       video.play();
  //       toggleBtn.textContent = "⏸️";
  //     } else {
  //       video.pause();
  //       toggleBtn.textContent = "▶️";
  //     }
  //   };

  //   const updateProgress = () => {
  //     const percent = (video.currentTime / video.duration) * 100;
  //     progressBar.style.width = `${percent}%`;
  //   };

  //   const resetBtn = () => {
  //     toggleBtn.textContent = "▶️";
  //   };

  //   toggleBtn.addEventListener("click", togglePlay);
  //   video.addEventListener("timeupdate", updateProgress);
  //   video.addEventListener("ended", resetBtn);

  //   // Cleanup
  //   return () => {
  //     toggleBtn.removeEventListener("click", togglePlay);
  //     video.removeEventListener("timeupdate", updateProgress);
  //     video.removeEventListener("ended", resetBtn);
  //   };
  // }, []);

  return (
    <>
      <div className="video-container">
        <iframe
          width="100%"
          height="400"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </>
  );
}
