import React, { useState } from "react";

function SpeechToText() {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);

  const speak = (message) => {
    const utterance = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Browser not supported.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);
      speak("You said: " + transcript);
    };

    recognition.onend = () => setListening(false);
    recognition.start();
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
          background-color: #f0f9ff;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .mic-bounce {
          font-size: 50px;
          animation: bounce 2s infinite ease-in-out;
        }
        .glow-bar {
          width: 6px; height: 15px;
          background: #3b82f6;
          border-radius: 10px; margin: 0 4px;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
          animation: wave 1s infinite ease-in-out;
        }
        .bar1 { animation-delay: 0.1s; } .bar2 { animation-delay: 0.3s; height: 35px; }
        .bar3 { animation-delay: 0.5s; height: 50px; } .bar4 { animation-delay: 0.2s; height: 35px; }
        .bar5 { animation-delay: 0.4s; height: 20px; } .bar6 { animation-delay: 0.1s; }
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(2); }
        }
      `}</style>

      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Speech<span style={{ color: "#3b82f6" }}>ToText</span></h1>
        <p style={styles.subtitle}>AI Voice-to-Text Studio</p>
      </div>

      {/* THE UPDATED CLEAN BOX */}
      <div style={{
        ...styles.cleanBox, 
        boxShadow: listening ? "0 20px 50px rgba(59, 130, 246, 0.2)" : "0 10px 30px rgba(0,0,0,0.05)",
        transform: listening ? "scale(1.02)" : "scale(1)"
      }}>
        
        <div style={styles.visualizerBox}>
          {listening ? (
            <div style={styles.waveContainer}>
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`glow-bar bar${i+1}`}></div>
              ))}
            </div>
          ) : (
            <div className="mic-bounce">🎙️</div>
          )}
          <p style={listening ? styles.statusActive : styles.statusIdle}>
            {listening ? "LISTENING..." : "TAP TO START"}
          </p>
        </div>

        {/* BRIGHT TRANSCRIPT AREA */}
        <div style={{
          ...styles.transcriptArea,
          borderColor: listening ? "#3b82f6" : "#e2e8f0"
        }}>
           <div style={styles.areaHeader}>
             <div style={{...styles.statusDot, backgroundColor: listening ? "#10b981" : "#cbd5e1"}}></div>
             {listening ? "LIVE AUDIO" : "SYSTEM STANDBY"}
           </div>
           <div style={styles.textDisplay}>
             {text || "Your recognized text will appear here..."}
           </div>
        </div>

        <button 
          onClick={startListening} 
          disabled={listening}
          style={listening ? styles.btnDisabled : styles.btnActive}
        >
          {listening ? "Processing Voice..." : "Start Listening"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh", // Lock height to viewport
    width: "100vw",
    backgroundColor: "#f0f9ff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center", // Center content vertically
    fontFamily: "'Inter', sans-serif",
    boxSizing: "border-box",
    overflow: "hidden", // Safety overflow lock
  },
  header: { textAlign: "center", marginBottom: "40px" },
  title: { fontSize: "38px", fontWeight: "900", color: "#1e3a8a", margin: 0 },
  subtitle: { color: "#64748b", fontSize: "16px", fontWeight: "500" },
  
  cleanBox: {
    background: "#ffffff",
    width: "90%",
    maxWidth: "540px",
    borderRadius: "30px",
    padding: "40px",
    transition: "all 0.4s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    border: "1px solid #e2e8f0",
  },
  
  visualizerBox: {
    height: "120px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "30px",
  },
  waveContainer: { display: "flex", alignItems: "center", height: "60px" },
  statusActive: { marginTop: "15px", color: "#3b82f6", fontWeight: "800", fontSize: "12px", letterSpacing: "1px" },
  statusIdle: { marginTop: "15px", color: "#94a3b8", fontWeight: "700", fontSize: "12px" },
  
  transcriptArea: {
    width: "100%",
    background: "#f8fafc",
    borderRadius: "20px",
    padding: "25px",
    marginBottom: "30px",
    minHeight: "140px",
    border: "2px solid",
    transition: "all 0.3s ease",
    boxSizing: "border-box",
  },
  areaHeader: {
    display: "flex",
    alignItems: "center",
    color: "#94a3b8",
    fontSize: "11px",
    fontWeight: "800",
    marginBottom: "15px",
    letterSpacing: "0.5px",
  },
  statusDot: {
    height: "8px", width: "8px",
    borderRadius: "50%",
    marginRight: "8px",
  },
  textDisplay: {
    color: "#1e293b",
    fontSize: "19px",
    lineHeight: "1.6",
    fontWeight: "500",
    maxHeight: "150px", // Prevents text from pushing box off-screen
    overflowY: "auto",
  },
  
  btnActive: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "16px 45px",
    borderRadius: "15px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 10px 20px rgba(59, 130, 246, 0.3)",
  },
  btnDisabled: {
    background: "#cbd5e1",
    color: "#94a3b8",
    border: "none",
    padding: "16px 45px",
    borderRadius: "15px",
    fontSize: "16px",
    fontWeight: "700",
  },
};

export default SpeechToText;