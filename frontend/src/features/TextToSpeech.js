import React, { useState } from "react";

function TextToSpeech() {
  const [text, setText] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = () => {
    if (!text.trim()) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <div style={styles.container}>
      {/* GLOBAL CSS: Hides scrollbars and resets default margins */}
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          overflow: hidden; /* Removes the scrollbar */
          height: 100%;
          width: 100%;
          background-color: #f0f9ff;
        }

        .bar {
          width: 4px; height: 12px;
          background: #3b82f6;
          border-radius: 4px; margin: 0 2px;
          animation: dance 1s infinite ease-in-out;
        }
        .bar:nth-child(2) { animation-delay: 0.2s; height: 18px; }
        .bar:nth-child(3) { animation-delay: 0.4s; }
        
        @keyframes dance {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.8); }
        }

        /* Customize scrollbar for the textarea specifically if text is long */
        textarea::-webkit-scrollbar {
          width: 6px;
        }
        textarea::-webkit-scrollbar-thumb {
          background-color: #dbeafe;
          border-radius: 10px;
        }
      `}</style>

      <div style={styles.header}>
        {/* UPDATED NAME: EchoStream */}
        <h1 style={styles.title}>Text<span style={{ color: "#3b82f6" }}>ToSpeech</span></h1>
        <p style={styles.subtitle}>Professional Text-to-Speech Utility</p>
      </div>

      <div style={{
        ...styles.vibrantBox,
        boxShadow: isSpeaking ? "0 20px 40px rgba(59, 130, 246, 0.2)" : "0 15px 30px rgba(0,0,0,0.05)"
      }}>
        
        <div style={styles.statusArea}>
          {isSpeaking ? (
            <div style={styles.speakingIndicator}>
              <div className="bar"></div>
              <div className="bar"></div>
              <div className="bar"></div>
            </div>
          ) : (
            <div style={styles.idleCircle}></div>
          )}
          <span style={styles.statusText}>
            {isSpeaking ? "READING ALOUD" : "READY TO PROCESS"}
          </span>
        </div>

        <div style={styles.inputContainer}>
          <textarea
            placeholder="Type your message here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={styles.textArea}
          />
        </div>

        <div style={styles.controlRow}>
          <button 
            onClick={speak} 
            style={isSpeaking ? styles.btnDisabled : styles.btnPrimary}
            disabled={isSpeaking}
          >
            Play Audio
          </button>
          
          {isSpeaking && (
            <button onClick={stop} style={styles.btnStop}>
              Stop
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    backgroundColor: "#f0f9ff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Inter', sans-serif",
    boxSizing: "border-box",
  },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { fontSize: "32px", fontWeight: "800", color: "#1e3a8a", margin: 0 },
  subtitle: { color: "#64748b", fontSize: "15px", marginTop: "4px" },
  
  vibrantBox: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(12px)",
    width: "90%",
    maxWidth: "500px",
    borderRadius: "28px",
    padding: "35px",
    border: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.4s ease",
  },
  
  statusArea: {
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
    gap: "12px",
  },
  speakingIndicator: { display: "flex", alignItems: "center", height: "20px" },
  idleCircle: { width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#cbd5e1" },
  statusText: { fontSize: "11px", fontWeight: "800", color: "#64748b", letterSpacing: "1px" },

  inputContainer: {
    width: "100%",
    backgroundColor: "#eff6ff",
    borderRadius: "20px",
    padding: "20px",
    marginBottom: "25px",
    border: "1px solid #dbeafe",
    boxSizing: "border-box",
  },
  textArea: {
    width: "100%",
    minHeight: "140px",
    maxHeight: "300px",
    background: "transparent",
    border: "none",
    color: "#1e3a8a",
    fontSize: "17px",
    lineHeight: "1.5",
    outline: "none",
    resize: "none",
    fontFamily: "inherit",
    overflowY: "auto",
  },
  
  controlRow: { display: "flex", gap: "12px", width: "100%" },
  btnPrimary: {
    flex: 1,
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "14px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 8px 15px rgba(59, 130, 246, 0.25)",
  },
  btnDisabled: {
    flex: 1,
    backgroundColor: "#e2e8f0",
    color: "#94a3b8",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    fontWeight: "700",
    cursor: "not-allowed",
  },
  btnStop: {
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "14px 25px",
    borderRadius: "14px",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default TextToSpeech;