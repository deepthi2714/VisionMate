import React from "react";
import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "100px", maxWidth: "900px", margin: "auto" }}>
        <h1>About VisionMate</h1>
        <p>
          VisionMate is an AI-powered assistant designed to help visually
          impaired students access education and daily tools independently.
        </p>
      </div>
    </>
  );
}
