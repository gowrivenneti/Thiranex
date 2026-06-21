import profile from "../assets/image/Image (1).png";
import resume from "../assets/resume/Venneti_Lakshmi_Gowri_23PA1A12N3.pdf";
import { FaDownload,FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";  
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I'm Lakshmi Gowri 👋</h1>
          <h2>Full Stack Developer</h2>

          <p>
            Building scalable and user-friendly web applications
            using React, Node.js, Express.js, and MongoDB.
          </p>

          <div className="hero-buttons">
            <button><a href="#projects" style={{ textDecoration: "none", color: "white", fontSize: "1rem", fontFamily: "Georgia, 'Times New Roman', Times, serif" }}>View Projects</a></button>
            <button className="resume-btn" onClick={() => window.open(resume, "_blank")} style={{ textDecoration: "none", color: "white", fontSize: "1rem", fontFamily: "Georgia, 'Times New Roman', Times, serif" }}>
              <FaDownload /> Resume
            </button>
            <div className="social-icons">
  <a
    href="https://github.com/gowrivenneti"
    target="_blank"
    rel="noreferrer"
  >
    <FaGithub />
  </a>

  <a
    href="https://linkedin.com/in/lakshmi-gowri-venneti-685057330/"
    target="_blank"
    rel="noreferrer"
  >
    <FaLinkedin />
  </a>

  <a href="mailto:lakshmigowrivenneti@gmail.com" target="_blank" rel="noreferrer">
    <FaEnvelope />
  </a>
</div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={profile}
            alt="Profile"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;