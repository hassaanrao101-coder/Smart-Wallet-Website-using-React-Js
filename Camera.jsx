import React, { useEffect, useRef } from "react";

function CameraPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => (videoRef.current.srcObject = stream))
      .catch(() => alert("Please allow camera access"));
  }, []);

  const handleCapture = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/jpeg", 0.5);

    const history = JSON.parse(localStorage.getItem("loginHistory")) || [];
    history.push({
      photo: image,
      time: new Date().toLocaleString(),
      browser: navigator.userAgent,
    });
    localStorage.setItem("loginHistory", JSON.stringify(history));

    video.srcObject.getTracks().forEach((t) => t.stop());

    
    setTimeout(() => (window.location.href = "/ProfilePage"), 800);
  };

  return (
    <div className=" bg-purple-900 flex items-center justify-center min-h-screen text-white  bg-cover bg-center">
      <div className="bg-white text-gray-800 
      rounded-2xl shadow-2xl p-4 w-[60%] max-w-md text-center space-y-4">
        <h2 className="text-2xl font-bold">📸 Capture Your Picture</h2>
        <video ref={videoRef} autoPlay className="w-full h-60 rounded-lg border shadow" />
        <button
          onClick={handleCapture}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:scale-105 transition"
        >
          Capture
        </button>
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}

export default CameraPage;
