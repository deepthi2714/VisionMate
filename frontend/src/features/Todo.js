import React, { useState, useEffect, useRef } from "react";

function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);

  // 🔊 Speak function
  const speak = (text) => {
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(msg);
  };

  // 🎙️ Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      addTask(spokenText);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
  }, [tasks]); // Updated dependency to ensure addTask has latest state context

  const addTask = (value = task) => {
    if (tasks.length >= 10) {
      speak("Maximum ten tasks allowed");
      return;
    }
    const cleanValue = typeof value === 'string' ? value : task;
    if (!cleanValue.trim()) return;
    
    setTasks((prev) => [...prev, cleanValue.trim()]);
    setTask("");
    speak(`Task ${cleanValue} added successfully`);
  };

  const removeTask = (index) => {
    const removed = tasks[index];
    setTasks(tasks.filter((_, i) => i !== index));
    speak(`Task ${removed} removed`);
  };

  const startListening = () => {
    if (recognitionRef.current) {
      setListening(true);
      recognitionRef.current.start();
      speak("Listening for task");
    }
  };

  return (
    <div style={styles.container}>
      {/* GLOBAL CSS: Locks the viewport */}
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          overflow: hidden; 
          height: 100%;
          width: 100%;
          background-color: #f0f7ff;
        }
        
        /* Custom scrollbar for the internal list only */
        .internal-list::-webkit-scrollbar {
          width: 6px;
        }
        .internal-list::-webkit-scrollbar-thumb {
          background-color: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>

      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Task <span style={{ color: "#3b82f6" }}>Manager</span></h1>
        <p style={styles.subtitle}>Voice-enabled productivity for VisionMate</p>
      </div>

      {/* Main Glass Box */}
      <div style={styles.glassBox}>
        <div style={styles.inputArea}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={styles.input}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
          />
          <button onClick={() => addTask()} style={styles.addBtn}>Add</button>
        </div>

        <div style={styles.voiceSection}>
          <button
            onClick={startListening}
            style={{
              ...styles.voiceBtn,
              backgroundColor: listening ? "#ef4444" : "#10b981",
              boxShadow: listening ? "0 0 15px rgba(239, 68, 68, 0.4)" : "0 4px 12px rgba(16, 185, 129, 0.2)"
            }}
          >
            {listening ? "🛑 Listening..." : "🎙️ Speak Task"}
          </button>
        </div>

        {/* Task List Section */}
        <div style={styles.listContainer}>
          <div style={styles.listHeader}>
            <span>YOUR TASKS</span>
            <span>{tasks.length} / 10</span>
          </div>
          
          {tasks.length === 0 ? (
            <div style={styles.emptyState}>No tasks yet. Try saying "Buy groceries".</div>
          ) : (
            <div className="internal-list" style={styles.taskList}>
              {tasks.map((t, index) => (
                <div key={index} style={styles.taskItem}>
                  <div style={styles.taskContent}>
                    <span style={styles.bullet}>•</span>
                    <span style={styles.taskText}>{t}</span>
                  </div>
                  <button onClick={() => removeTask(index)} style={styles.removeBtn}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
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
    backgroundColor: "#f0f7ff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center", // Keeps the UI centered
    fontFamily: "'Inter', sans-serif",
    boxSizing: "border-box",
    padding: "20px",
  },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { fontSize: "32px", fontWeight: "900", color: "#0f172a", margin: 0 },
  subtitle: { color: "#64748b", fontSize: "14px", marginTop: "5px" },
  
  glassBox: {
    background: "#ffffff",
    width: "100%",
    maxWidth: "500px",
    maxHeight: "80vh", // Prevents the box from growing too large
    borderRadius: "32px",
    padding: "30px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.06)",
    border: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
  },
  inputArea: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "12px 18px",
    borderRadius: "15px",
    border: "2px solid #f1f5f9",
    fontSize: "16px",
    outline: "none",
    backgroundColor: "#f8fafc",
  },
  addBtn: {
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "0 20px",
    borderRadius: "15px",
    fontWeight: "700",
    cursor: "pointer",
  },
  voiceSection: {
    textAlign: "center",
    marginBottom: "20px",
    borderBottom: "1px solid #f1f5f9",
    paddingBottom: "20px",
  },
  voiceBtn: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "15px",
    color: "#fff",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  listContainer: {
    width: "100%",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "11px",
    fontWeight: "800",
    color: "#94a3b8",
    letterSpacing: "1px",
    marginBottom: "10px",
  },
  emptyState: {
    textAlign: "center",
    padding: "30px 0",
    color: "#cbd5e1",
    fontSize: "14px",
    fontStyle: "italic",
  },
  taskList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    overflowY: "auto", // Scroll internally if more than ~5 tasks
    paddingRight: "5px",
  },
  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 15px",
    backgroundColor: "#f8fafc",
    borderRadius: "14px",
    border: "1px solid #f1f5f9",
  },
  taskContent: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  bullet: { color: "#3b82f6", fontWeight: "bold" },
  taskText: { fontSize: "15px", color: "#334155", fontWeight: "500" },
  removeBtn: {
    backgroundColor: "transparent",
    color: "#ef4444",
    border: "1px solid #fee2e2",
    padding: "5px 10px",
    borderRadius: "8px",
    fontSize: "11px",
    fontWeight: "700",
    cursor: "pointer",
  }
};

export default Todo;