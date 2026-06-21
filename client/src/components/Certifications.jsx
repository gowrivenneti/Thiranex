function Certifications() {
  const certifications = [
    {
      title: "NPTEL Programming in Java 2025",
      issuer: "NPTEL",
      link: "https://drive.google.com/file/d/1PRqfJWeIUjvMvhkldBl5XT_QKDOap1D7/view"
    },
    {
      title: "SmartBridge MERN Stack Internship",
      issuer: "SmartBridge",
      link: "https://drive.google.com/file/d/1fPzVkuZALRT70ff-HGFCZloG-z0l-KaI/view"
    },
    {
      title: "Codinza Full Stack Development",
      issuer: "Codinza, VITB",
      link: "https://drive.google.com/file/d/1_pc6AMlbky0zyFUCmJyIyzsN6ejSC1D-/view"
    }
  ];

  return (
    <section id="certifications" className="certifications">
      <h2>Certifications</h2>

      <div className="cert-grid">
        {certifications.map((cert, index) => (
          <div className="cert-card" key={index}>
            <h3>{cert.title}</h3>

            <p>{cert.issuer}</p>

            <a
              href={cert.link}
              target="_blank"
              rel="noreferrer"
              className="cert-btn"
            >
              View Credential
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Certifications;