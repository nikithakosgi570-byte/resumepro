function ResumeForm({
  resumeData,
  setResumeData
}) {

  const handleChange = (e) => {
    setResumeData({
      ...resumeData,
      [e.target.name]: e.target.value
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setResumeData({
        ...resumeData,
        photo: reader.result
      });
    };

    reader.readAsDataURL(file);
  };

  const generateAISummary = () => {

    const generatedSummary = `
Motivated professional skilled in ${
      resumeData.skills || "multiple technologies"
    } with experience in ${
      resumeData.experience || "various projects"
    }. Strong problem-solving abilities, excellent communication skills, and a passion for delivering high-quality solutions. Dedicated to continuous learning and professional growth.
`;

    setResumeData({
      ...resumeData,
      summary: generatedSummary
    });
  };

  return (
    <div>

      <h2>Upload Profile Photo</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
      />

      <br />
      <br />

      <h2>Resume Details</h2>

      <input
        type="text"
        name="fullName"
        value={resumeData.fullName}
        onChange={handleChange}
        placeholder="Full Name"
      />

      <input
        type="email"
        name="email"
        value={resumeData.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <input
        type="text"
        name="phone"
        value={resumeData.phone}
        onChange={handleChange}
        placeholder="Phone Number"
      />

      <input
        type="text"
        name="linkedin"
        value={resumeData.linkedin || ""}
        onChange={handleChange}
        placeholder="LinkedIn Profile"
      />

      <input
        type="text"
        name="github"
        value={resumeData.github || ""}
        onChange={handleChange}
        placeholder="GitHub Profile"
      />

      <textarea
        name="summary"
        value={resumeData.summary}
        onChange={handleChange}
        placeholder="Professional Summary"
      />

      <textarea
        name="skills"
        value={resumeData.skills}
        onChange={handleChange}
        placeholder="Skills"
      />

      <textarea
        name="education"
        value={resumeData.education}
        onChange={handleChange}
        placeholder="Education"
      />

      <textarea
        name="experience"
        value={resumeData.experience}
        onChange={handleChange}
        placeholder="Experience"
      />

      <button
        type="button"
        onClick={generateAISummary}
        style={{
          marginTop: "15px",
          padding: "15px 25px",
          borderRadius: "12px",
          border: "none",
          cursor: "pointer",
          background:
            "linear-gradient(135deg,#7c3aed,#2563eb)",
          color: "white",
          fontSize: "16px"
        }}
      >
        ✨ Generate AI Summary
      </button>

    </div>
  );
}

export default ResumeForm;