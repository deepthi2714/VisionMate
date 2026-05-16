import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import visionImg from "../assets/visionmate.png";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  // 🔄 Load saved credentials on component mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    const savedPassword = localStorage.getItem("rememberedPassword");
    
    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = () => {
    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // 💾 Handle "Remember Me" logic
    if (rememberMe) {
      localStorage.setItem("rememberedEmail", email);
      localStorage.setItem("rememberedPassword", password);
    } else {
      localStorage.removeItem("rememberedEmail");
      localStorage.removeItem("rememberedPassword");
    }

    setError("");
    navigate("/home");
  };

  return (
    <div style={styles.container}>
      
      {/* LEFT IMAGE SECTION */}
      <div style={styles.imageBox}>
        <div style={styles.imageOverlay}>
          <div style={styles.overlayContent}>
            <h1 style={styles.overlayTitle}>VisionMate</h1>
            <p style={styles.overlayText}>The eyes are 
              useless when the mind is blind.</p>
          </div>
        </div>
        <img src={visionImg} alt="VisionMate" style={styles.image} />
      </div>

      {/* RIGHT LOGIN FORM */}
      <div style={styles.formSection}>
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Welcome Back</h2>
          <p style={styles.formSubtitle}>Please enter your details to sign in</p>

          {error && <div style={styles.errorBox}>{error}</div>}

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.optionsRow}>
            <label style={styles.checkboxContainer}>
              <input 
                type="checkbox" 
                checked={rememberMe} 
                onChange={(e) => setRememberMe(e.target.checked)}
                style={styles.checkbox}
              />
              <span style={styles.checkboxLabel}>Remember me</span>
            </label>
            <span style={styles.forgotPass}>Forgot Password?</span>
          </div>

          <button onClick={handleLogin} style={styles.button}>
            Sign In
          </button>

          <p style={styles.footerText}>
            Don't have an account?{" "}
            <span style={styles.link} onClick={() => navigate("/signup")}>
              Create one for free
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100vw",
    backgroundColor: "#ffffff",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    overflow: "hidden",
  },
  imageBox: {
    flex: 1.2,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(59, 130, 246, 0.4) 100%)",
    display: "flex",
    flexDirection: "column", // Stack title and text vertically
    alignItems: "center",     // Center horizontally
    justifyContent: "center", // Center vertically
    padding: "60px",
    zIndex: 1,
  },
  overlayContent: {
    textAlign: "center", // Center the text within the container
    color: "#fff",
  },
  overlayTitle: {
    fontSize: "56px",
    fontWeight: "800",
    margin: 0,
  },
  overlayText: {
    fontSize: "20px",
    opacity: 0.9,
    marginTop: "10px",
  },
  formSection: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
  },
  formCard: {
    width: "100%",
    maxWidth: "400px",
    padding: "40px",
  },
  formTitle: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#0f172a",
    margin: "0 0 8px 0",
  },
  formSubtitle: {
    fontSize: "16px",
    color: "#64748b",
    marginBottom: "32px",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "16px",
    boxSizing: "border-box",
    outline: "none",
  },
  optionsRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  checkboxContainer: {
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
  },
  checkbox: {
    marginRight: "8px",
    cursor: "pointer",
  },
  checkboxLabel: {
    fontSize: "14px",
    color: "#475569",
    fontWeight: "500",
  },
  forgotPass: {
    fontSize: "14px",
    color: "#3b82f6",
    fontWeight: "600",
    cursor: "pointer",
  },
  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#0f172a",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "700",
  },
  footerText: {
    marginTop: "24px",
    color: "#64748b",
    fontSize: "14px",
    textAlign: "center",
  },
  link: {
    color: "#3b82f6",
    fontWeight: "700",
    cursor: "pointer",
  },
  errorBox: {
    padding: "12px",
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    borderRadius: "8px",
    fontSize: "14px",
    marginBottom: "20px",
    border: "1px solid #fee2e2",
  },
};