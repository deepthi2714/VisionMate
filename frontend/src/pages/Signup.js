import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import signupImg from "../assets/signup.png";

export default function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (!email.includes("@")) {
      setError("Email must contain @ symbol");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError("");
    navigate("/home");
  };

  return (
    <div style={styles.container}>
      
      {/* LEFT IMAGE */}
      <div style={styles.imageBox}>
        <img src={signupImg} alt="Signup" style={styles.image} />
      </div>

      {/* RIGHT SIGNUP FORM */}
      <div style={styles.formBox}>
        <h2>Create Account</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSignup} style={styles.button}>
          Sign Up
        </button>

        <p style={styles.link} onClick={() => navigate("/")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  imageBox: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  formBox: {
    flex: 1,
    maxWidth: "480px",
    margin: "auto",
    padding: "40px",
    backgroundColor: "#f9fafb",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  input: {
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  link: {
    marginTop: "15px",
    color: "#2563eb",
    cursor: "pointer",
    textAlign: "center",
  },
  error: {
    color: "red",
    marginBottom: "10px",
  },
};
