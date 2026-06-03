import "./App.css";

function LandingPage({ onStart }) {
  return (
    <div className="hero">

      <div className="floating resume-doc">📄</div>
      <div className="floating profile-card">👤</div>
      <div className="floating skill-card">ATS Score</div>
      <div className="floating education-card">Portfolio</div>
      <div className="floating experience-card">Projects</div>
      <div className="floating ats-card">CV</div>

      <div className="glass-card">

        <div className="badge">
          AI POWERED RESUME BUILDER
        </div>

        <h1 className="logo">
          RESUME PRO
        </h1>

        <p className="subtitle">
          Create ATS-Friendly Professional Resumes with
          <br />
          stunning templates in minutes.
        </p>

        <div className="buttons">

          <button
            className="primary-btn"
            onClick={onStart}
          >
            Get Started
          </button>

        </div>

        <div className="features">
          <div className="feature">
            Build • Customize • Export
          </div>
        </div>

      </div>

    </div>
  );
}

export default LandingPage;