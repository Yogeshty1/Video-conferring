import { useEffect, useRef, useState } from "react";
import "./CameraPreview.css";

function CameraPreview() {
  const videoRef = useRef(null);        // Reference to <video>
  const streamRef = useRef(null);       // Stores MediaStream
  const peerRef = useRef(null);         // Stores RTCPeerConnection
  const [error, setError] = useState("");

  // Stop camera & mic safely
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
      console.log("Camera stopped");
    }
  };

  // Open camera and attach to PeerConnection
  const openCamera = async () => {
    try {
      stopCamera();

      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;

      // Show local preview
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // Create PeerConnection
      const peer = new RTCPeerConnection();
      peerRef.current = peer;

      // Attach tracks to PeerConnection
      stream.getTracks().forEach((track) => {
        peer.addTrack(track, stream);
        console.log("Track added:", track.kind);
      });

      setError("");
      console.log("PeerConnection ready");

    } catch (err) {
      console.error("Camera error:", err);
      setError("Failed to access camera or microphone");
    }
  };

  useEffect(() => {
    openCamera();
    return () => stopCamera();
  }, []);

  return (
    <div className="container">
      {error && <p className="error">{error}</p>}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="video"
      />
    </div>
  );
}

export default CameraPreview;
