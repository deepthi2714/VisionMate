import React, { useRef, useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import * as cocoSsd from "@tensorflow-models/coco-ssd";

function ObjectDetection() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const lastSpokenRef = useRef(""); // Use Ref so it persists between renders

  const [model, setModel] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [loading, setLoading] = useState(true);

  const speak = (text) => {
    if (lastSpokenRef.current === text) return;
    lastSpokenRef.current = text;
    const msg = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(msg);
  };

  useEffect(() => {
    const loadModel = async () => {
      setLoading(true);
      await tf.ready();
      const loadedModel = await cocoSsd.load();
      setModel(loadedModel);
      setLoading(false);
    };
    loadModel();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraOn(true);
      }
    } catch (err) {
      alert("Camera access denied.");
    }
  };

  const stopCamera = () => {
    setDetecting(false);
    setCameraOn(false);

    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    window.speechSynthesis.cancel();
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const startDetection = () => {
    if (!cameraOn || !model) return;
    setDetecting(true);
  };

  useEffect(() => {
    if (detecting) {
      detectFrame();
    }
  }, [detecting]);

  const detectFrame = async () => {
    if (!detecting || !cameraOn || !model || !videoRef.current || !videoRef.current.srcObject) {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    const video = videoRef.current;

    if (video.readyState === 4 && video.videoWidth > 0) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const predictions = await model.detect(video);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      predictions.forEach((obj) => {
        if (obj.score < 0.65) return;
        const [x, y, w, h] = obj.bbox;
        
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, w, h);
        
        ctx.fillStyle = "#3b82f6";
        const label = `${obj.class.toUpperCase()} ${Math.round(obj.score * 100)}%`;
        const textWidth = ctx.measureText(label).width;
        ctx.fillRect(x, y > 30 ? y - 30 : y, textWidth + 20, 30);
        
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 16px sans-serif";
        ctx.fillText(label, x + 5, y > 30 ? y - 10 : y + 20);
        
        speak(obj.class);
      });
    }
    requestAnimationFrame(detectFrame);
  };

  return (
    <div style={styles.container}>
      {/* Global CSS to kill scrollbars */}
      <style>{`
        body, html {
          margin: 0;
          padding: 0;
          overflow: hidden; 
          height: 100%;
          width: 100%;
          background-color: #f8fafc;
        }
        .spinner {
          width: 40px; height: 40px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #3b82f6;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>

      <div style={styles.header}>
        <h1 style={styles.title}>Object <span style={{ color: "#3b82f6" }}>Detection</span></h1>
        <p style={styles.subtitle}>Powered by VisionMate AI Engine</p>
      </div>

      <div style={styles.mainLayout}>
        <div style={styles.videoWrapper}>
          <video ref={videoRef} autoPlay muted style={styles.videoStream} />
          <canvas ref={canvasRef} style={styles.overlayCanvas} />
          
          {!cameraOn && !loading && (
            <div style={styles.placeholder}>
              <div style={styles.pulseIcon}>📷</div>
              <p>Camera is currently offline</p>
            </div>
          )}

          {loading && (
            <div style={styles.loaderOverlay}>
              <div className="spinner"></div>
              <p style={{marginTop: "15px"}}>Initializing AI Model...</p>
            </div>
          )}
        </div>

        <div style={styles.controlPanel}>
          <h3 style={styles.panelTitle}>System Controls</h3>
          
          <div style={styles.statusGroup}>
            <div style={styles.statusItem}>
              <span style={cameraOn ? styles.dotActive : styles.dotInactive}></span>
              {cameraOn ? "Camera Online" : "Camera Offline"}
            </div>
            <div style={styles.statusItem}>
              <span style={detecting ? styles.dotActive : styles.dotInactive}></span>
              {detecting ? "AI Detecting" : "AI Standby"}
            </div>
          </div>

          <div style={styles.buttonGroup}>
            {!cameraOn ? (
              <button style={styles.primaryBtn} onClick={startCamera}>
                Enable Camera
              </button>
            ) : (
              <>
                {!detecting ? (
                  <button style={styles.detectBtn} onClick={startDetection}>
                    Start AI Detection
                  </button>
                ) : (
                  <button style={styles.stopDetectBtn} onClick={() => setDetecting(false)}>
                    Pause Detection
                  </button>
                )}
                <button style={styles.secondaryBtn} onClick={stopCamera}>
                  Turn Off Camera
                </button>
              </>
            )}
          </div>
          <p style={styles.tipText}>
            Tip: Ensure good lighting for higher accuracy. The AI currently identifies 80+ common objects.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Inter', sans-serif",
    boxSizing: "border-box",
    padding: "20px",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#0f172a",
    margin: 0,
  },
  subtitle: {
    color: "#64748b",
    fontSize: "14px",
    marginTop: "5px",
  },
  mainLayout: {
    display: "flex",
    flexDirection: "row",
    gap: "30px",
    justifyContent: "center",
    alignItems: "flex-start",
    maxWidth: "1200px",
    width: "100%",
  },
  videoWrapper: {
    position: "relative",
    width: "640px",
    height: "480px",
    backgroundColor: "#000",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    border: "4px solid #ffffff",
  },
  videoStream: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  overlayCanvas: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  placeholder: {
    position: "absolute",
    top: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    color: "#94a3b8",
  },
  pulseIcon: {
    fontSize: "50px",
    marginBottom: "10px",
  },
  loaderOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  controlPanel: {
    width: "320px",
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "25px",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    display: "flex",
    flexDirection: "column",
  },
  panelTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "20px",
    borderBottom: "2px solid #f1f5f9",
    paddingBottom: "10px",
  },
  statusGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "30px",
  },
  statusItem: {
    display: "flex",
    alignItems: "center",
    fontSize: "13px",
    fontWeight: "600",
    color: "#475569",
  },
  dotActive: {
    height: "8px",
    width: "8px",
    backgroundColor: "#10b981",
    borderRadius: "50%",
    marginRight: "10px",
    boxShadow: "0 0 8px #10b981",
  },
  dotInactive: {
    height: "8px",
    width: "8px",
    backgroundColor: "#ef4444",
    borderRadius: "50%",
    marginRight: "10px",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  primaryBtn: {
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "700",
    cursor: "pointer",
  },
  detectBtn: {
    backgroundColor: "#10b981",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "700",
    cursor: "pointer",
  },
  stopDetectBtn: {
    backgroundColor: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "700",
    cursor: "pointer",
  },
  secondaryBtn: {
    backgroundColor: "#f1f5f9",
    color: "#475569",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "700",
    cursor: "pointer",
  },
  tipText: {
    marginTop: "20px",
    fontSize: "11px",
    color: "#94a3b8",
    lineHeight: "1.4",
    fontStyle: "italic",
  }
};

export default ObjectDetection;