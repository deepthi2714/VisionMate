import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>VisionMate</h2>

      <div style={styles.links}>
        <span onClick={() => navigate("/home")}>Home</span>
        <span onClick={() => navigate("/about")}>About</span>
        <span onClick={() => navigate("/contact")}>Contact</span>
        <span onClick={() => navigate("/")}>Sign Out</span>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    height: "70px",
    background: "rgba(0,0,0,0.6)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 40px",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 10,
  },
  logo: {
    margin: 0,
  },
  links: {
    display: "flex",
    gap: "30px",
    cursor: "pointer",
    fontWeight: "500",
  },
};
