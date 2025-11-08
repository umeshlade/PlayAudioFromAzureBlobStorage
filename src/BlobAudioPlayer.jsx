import React from "react";

function BlobAudioPlayer() {
  const audioUrl = process.env.REACT_APP_AUDIO_URL;
  const videoUrl = process.env.REACT_APP_VIDEO_URL;

  if (!audioUrl) {
    return <p style={{ color: "red" }}>Audio URL not found!</p>;
  }
  if (!videoUrl) {
    return <p style={{ color: "red" }}>Video URL not found!</p>;
  }

  return (
    <div>
      <h3>Blob Audio Player</h3>
      <audio src={audioUrl} controls />

      <div>
      <h3>Blob Video Player</h3>
      <video
        src={videoUrl}
        controls
        width="640"
        height="360"
        style={{ border: "1px solid #ccc" }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
    </div>
  );
}

export default BlobAudioPlayer;
