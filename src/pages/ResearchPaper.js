import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import researchPaperPDF from "../assets/BrowserFingerprinting_Research_Paper.pdf";
import "../styles/Resume.css";
import { FaDownload } from "react-icons/fa";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.mjs",
  import.meta.url
).toString();

const ResearchPaper = () => {
  const [numPages, setNumPages] = useState(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <section className="resume-section">
      <div className="resume-container">
        <h1 className="resume-title">
          Understanding and Mitigating Browser Fingerprinting
        </h1>

        <a
          href={researchPaperPDF}
          download="BrowserFingerprinting_Research_Paper.pdf"
        >
          <button className="download-button">
            <FaDownload /> &nbsp; Download
          </button>
        </a>

        <div className="pdf-viewer">
          <Document
            file={researchPaperPDF}
            onLoadSuccess={onDocumentLoadSuccess}
          >
            {Array.from(new Array(numPages), (_, index) => (
              <Page
                key={`page_${index + 1}`}
                pageNumber={index + 1}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                scale={1.6}
              />
            ))}
          </Document>
        </div>
      </div>
    </section>
  );
};

export default ResearchPaper;
