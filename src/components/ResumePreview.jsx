function ResumePreview({
  resumeData,
  template
}) {

  const getBackground = () => {

    switch(template) {

      case "Modern":
        return "#ffffff";

      case "Creative":
        return "#fff7ed";

      case "Corporate":
        return "#e0f2fe";

      case "Executive":
        return "#ecfeff";

      case "Minimal":
        return "#fafafa";

      default:
        return "#ffffff";
    }
  };

  return (
    <div
      className="resume-sheet"
      style={{
        background: getBackground()
      }}
    >

      {resumeData.photo && (

        <div
          style={{
            textAlign:"center",
            marginBottom:"20px"
          }}
        >

          <img
            src={resumeData.photo}
            alt="Profile"
            className="resume-photo"
          />

        </div>

      )}

      <h1>
        {resumeData.fullName || "Your Name"}
      </h1>

      <p>
        {resumeData.email}
      </p>

      <p>
        {resumeData.phone}
      </p>

      {resumeData.linkedin && (
        <p>
          LinkedIn: {resumeData.linkedin}
        </p>
      )}

      {resumeData.github && (
        <p>
          GitHub: {resumeData.github}
        </p>
      )}

      <hr style={{ margin:"15px 0" }} />

      <h2>Professional Summary</h2>

      <p>
        {resumeData.summary ||
          "Write your professional summary here"}
      </p>

      <br />

      <h2>Skills</h2>

      <p>
        {resumeData.skills ||
          "Add your skills"}
      </p>

      <br />

      <h2>Education</h2>

      <p>
        {resumeData.education ||
          "Add your education"}
      </p>

      <br />

      <h2>Experience</h2>

      <p>
        {resumeData.experience ||
          "Add your work experience"}
      </p>

      <br />

      <hr style={{ margin:"15px 0" }} />

      <h2>Selected Template</h2>

      <p
        style={{
          fontWeight:"bold",
          fontSize:"20px"
        }}
      >
        {template}
      </p>

    </div>
  );
}

export default ResumePreview;