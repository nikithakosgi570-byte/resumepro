import { useState, useRef } from "react";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import LandingPage from "./LandingPage";

import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import TemplateSelector from "./components/TemplateSelector";

import "./Builder.css";

function App() {

  const [started, setStarted] = useState(false);

  const [template, setTemplate] =
    useState("Modern");

  const [resumeData, setResumeData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      summary: "",
      skills: "",
      education: "",
      experience: "",
      photo: ""
    });

  const resumeRef = useRef();

  const downloadPNG = async () => {

    const canvas =
      await html2canvas(resumeRef.current);

    const link =
      document.createElement("a");

    link.download = "ResumePro.png";

    link.href = canvas.toDataURL();

    link.click();
  };

  const downloadPDF = async () => {

    const canvas =
      await html2canvas(resumeRef.current);

    const imgData =
      canvas.toDataURL("image/png");

    const pdf =
      new jsPDF("p", "mm", "a4");

    const pdfWidth = 210;

    const pdfHeight =
      (canvas.height * pdfWidth) /
      canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save("ResumePro.pdf");
  };

  if (!started) {
    return (
      <LandingPage
        onStart={() => setStarted(true)}
      />
    );
  }

  return (
    <div className="builder-page">

      <h1 className="builder-title">
        ResumePro Builder
      </h1>

      <div className="builder-layout">

        <div className="form-panel">

          <ResumeForm
            resumeData={resumeData}
            setResumeData={setResumeData}
          />

          <TemplateSelector
            template={template}
            setTemplate={setTemplate}
          />

        </div>

        <div className="preview-panel">

          <div ref={resumeRef}>

            <ResumePreview
              resumeData={resumeData}
              template={template}
            />

          </div>

          <div className="download-buttons">

            <button
              className="download-btn"
              onClick={downloadPDF}
            >
              Download PDF
            </button>

            <button
              className="download-btn"
              onClick={downloadPNG}
            >
              Download PNG
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;