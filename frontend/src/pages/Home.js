import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

// Importing images
import heroBg from "../assets/hero.png"; 
import objImg from "../assets/object.jpeg"; 
import ttsImg from "../assets/tts.png";
import sttImg from "../assets/stt.png";
import todoImg from "../assets/todo.png";

export default function Home() {
  const navigate = useNavigate();

  const missionSection = useRef(null);
  const featuresSection = useRef(null);

  const scrollToSection = (elementRef) => {
    elementRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  /**
   * SIGN OUT LOGIC
   * 1. This function is triggered when the user clicks 'Sign Out'.
   * 2. It redirects the user to the login page ('/login').
   */
  const handleSignOut = () => {
    // If you use authentication tokens, clear them here:
    // localStorage.removeItem("token");
    
    // Redirect to the login page
    navigate("/"); 
  };

  return (
    <div style={styles.page}>
      
      {/* TOP NAVIGATION BAR */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>Vision<span style={{color: "#3b82f6"}}>Mate</span></div>
        <div style={styles.navLinks}>
          <span style={styles.link} onClick={() => scrollToSection(missionSection)}>Home</span>
          <span style={styles.link} onClick={() => scrollToSection(featuresSection)}>Features</span>
          <button style={styles.signOutBtn} onClick={handleSignOut}>Sign Out</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div style={styles.hero}></div>

      {/* MISSION SECTION */}
      <div style={styles.missionContainer} ref={missionSection}>
        <h2 style={styles.sectionTitle}>Our Mission</h2>
        <div style={styles.titleUnderline}></div>
        <p style={styles.missionText}>
          Visually impaired students face significant challenges in accessing educational materials, 
          managing tasks, and interacting with their environment. Traditional learning materials 
          and tools often lack accessibility features, creating barriers to education and daily activities. 
          VisionMate aims to bridge this gap through innovative AI technology that fosters independence.
        </p>
      </div>

      {/* PROJECT CARDS SECTION */}
      <div style={styles.cards}>
        
        <div style={styles.card} onClick={() => navigate("/object-detection")}>
          <img src={objImg} alt="Object Detection" style={styles.image} />
          <div style={styles.contentBox}>
             <h2 style={styles.cardTitle}>Object Detection</h2>
             <div style={styles.separator}></div>
             <p style={styles.cardMatter}>
                • Identifies and locates objects in real-time video feeds.<br/>
                • Provides spatial awareness by naming nearby items.<br/>
                • Helps users navigate unfamiliar spaces with safety.<br/>
                • Uses AI bounding boxes to map the immediate environment.
             </p>
          </div>
        </div>

        <div style={styles.card} onClick={() => navigate("/text-to-speech")}>
          <img src={ttsImg} alt="Text To Speech" style={styles.image} />
          <div style={styles.contentBox}>
             <h2 style={styles.cardTitle}>Text To Speech</h2>
             <div style={styles.separator}></div>
             <p style={styles.cardMatter}>
                • Converts digital text into natural human-like voices.<br/>
                • Uses neural networks for correct rhythmic speech flow.<br/>
                • Essential for reading textbooks without needing sight.<br/>
                • Transforms static documents into audible learning tools.
             </p>
          </div>
        </div>

        <div style={styles.card} onClick={() => navigate("/speech-to-text")}>
          <img src={sttImg} alt="Speech To Text" style={styles.image} />
          <div style={styles.contentBox}>
             <h2 style={styles.cardTitle}>Speech To Text</h2>
             <div style={styles.separator}></div>
             <p style={styles.cardMatter}>
                • Transcribes spoken words into accurate digital text.<br/>
                • Assists in live captioning for classroom lectures.<br/>
                • Supports hands-free note-taking via voice dictation.<br/>
                • Turns auditory input into searchable, readable data.
             </p>
          </div>
        </div>

        <div style={styles.card} onClick={() => navigate("/todo")}>
          <img src={todoImg} alt="Todo" style={styles.image} />
          <div style={styles.contentBox}>
             <h2 style={styles.cardTitle}>Todo List</h2>
             <div style={styles.separator}></div>
             <p style={styles.cardMatter}>
                • Organizes daily tasks and academic deadlines.<br/>
                • Supports voice commands to add or manage tasks.<br/>
                • Provides audible reminders for important events.<br/>
                • Empowers students to manage time and productivity.
             </p>
          </div>
        </div>

      </div>

      {/* FEATURES LIST SECTION */}
      <div style={styles.featuresContainer} ref={featuresSection}>
        <h2 style={styles.featuresHeading}>Application Features</h2>
        <div style={styles.featuresGrid}>
          {[
            "Object Detection using TensorFlow.js and COCO-SSD model",
            "Text-to-Speech functionality for document reading",
            "Speech-to-Text for live captioning",
            "Voice-controlled navigation throughout the application",
            "Interactive To-Do list with voice commands",
            "User authentication system",
            "Responsive and accessible interface"
          ].map((feature, index) => (
            <div key={index} style={styles.featureItem}>
              <span style={styles.featureIcon}>✔</span>
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerSocials}>
          <span style={styles.icon}>f</span>
          <span style={styles.icon}>ig</span>
          <span style={styles.icon}>yt</span>
          <span style={styles.icon}>𝕏</span>
          <span style={styles.icon}>in</span>
        </div>
        <div style={styles.footerBrand}>VisionMate</div>
        <div style={styles.footerCopyright}>Copyright © 2026 VisionMate, Inc.</div>
        <div style={styles.footerLinks}>
          <span style={styles.fLink}>Legal Stuff</span> | 
          <span style={styles.fLink}>Privacy Policy</span> | 
          <span style={styles.fLink}>Security</span> | 
          <span style={styles.fLink}>Website Accessibility</span> | 
          <span style={styles.fLink}>Manage Cookies</span>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 60px",
    height: "80px",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#0f172a",
    letterSpacing: "-0.5px",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "35px",
  },
  link: {
    cursor: "pointer",
    fontWeight: "600",
    color: "#475569",
    transition: "color 0.3s ease",
    fontSize: "15px",
  },
  signOutBtn: {
    backgroundColor: "#0f172a", 
    color: "#ffffff",
    border: "none",
    padding: "10px 24px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "14px",
    transition: "background 0.3s ease",
  },
  hero: {
    height: "750px", 
    backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0) 60%, #f8fafc 100%), url(${heroBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  missionContainer: {
    padding: "100px 15%",
    textAlign: "center",
    backgroundColor: "#ffffff",
  },
  sectionTitle: {
    fontSize: "42px",
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: "10px",
  },
  titleUnderline: {
    height: "5px",
    width: "60px",
    backgroundColor: "#3b82f6",
    margin: "0 auto 30px auto",
    borderRadius: "10px",
  },
  missionText: {
    fontSize: "20px",
    lineHeight: "1.8",
    color: "#334155",
    maxWidth: "900px",
    margin: "0 auto",
  },
  cards: {
    padding: "80px 60px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "40px",
    backgroundColor: "#f1f5f9",
  },
  card: {
    background: "#ffffff",
    borderRadius: "24px",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "1px solid rgba(226, 232, 240, 0.8)",
  },
  image: {
    width: "100%",
    height: "240px",
    objectFit: "cover",
  },
  contentBox: {
    padding: "30px",
  },
  cardTitle: {
    color: "#1e293b",
    fontSize: "24px",
    fontWeight: "700",
    textAlign: "center",
  },
  separator: {
    height: "3px",
    width: "35px",
    backgroundColor: "#3b82f6",
    margin: "0 auto 20px auto",
    borderRadius: "5px",
  },
  cardMatter: {
    fontSize: "15px",
    lineHeight: "1.7",
    color: "#475569",
  },
  featuresContainer: {
    padding: "120px 60px",
    backgroundColor: "#0f172a",
    color: "#f8fafc",
  },
  featuresHeading: {
    fontSize: "36px",
    fontWeight: "800",
    textAlign: "center",
    marginBottom: "60px",
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: "25px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  featureItem: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    padding: "24px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    border: "1px solid rgba(255, 255, 255, 0.08)",
  },
  featureIcon: {
    color: "#60a5fa",
    marginRight: "18px",
    fontSize: "22px",
    fontWeight: "bold",
  },
  footer: {
    backgroundColor: "#020617",
    color: "#94a3b8",
    padding: "80px 40px",
    textAlign: "center",
  },
  footerSocials: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginBottom: "40px",
  },
  icon: {
    fontSize: "20px",
    cursor: "pointer",
    color: "#ffffff",
    opacity: 0.7,
  },
  footerBrand: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#ffffff",
  },
  footerCopyright: {
    fontSize: "15px",
    margin: "12px 0 25px 0",
    opacity: 0.6,
  },
  footerLinks: {
    fontSize: "14px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  fLink: {
    cursor: "pointer",
    textDecoration: "underline",
  }
};