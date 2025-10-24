import React, { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function PdfPanel({ highlightText }) {
  const [numPages, setNumPages] = useState(null);
  const [container, setContainer] = useState(null);
  const [error, setError] = useState(null);

  const onLoad = ({ numPages }) => {
    setNumPages(numPages);
    setError(null);
  };

  const onError = (error) => {
    console.error("PDF loading error:", error);
    setError(error.message);
  };

  useEffect(() => {
    if (highlightText && container) {
      const textLayers = container.querySelectorAll(".react-pdf__Page__textContent");
      let firstMatch = null;
      
      textLayers.forEach((layer) => {
        layer.querySelectorAll("span").forEach((span) => {
          if (span.textContent.includes(highlightText)) {
            span.style.background = "rgba(255, 255, 0, 0.3)";
            if (!firstMatch) {
              firstMatch = span;
            }
          } else {
            span.style.background = "";
          }
        });
      });
      
      if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [highlightText, container]);

  return (
    <div className="w-1/2 overflow-auto m-2 bg-white p-2" ref={setContainer}>
      
      <Document
        file="/m.pdf"
        onLoadSuccess={onLoad}
        onLoadError={onError}
        renderMode="canvas"
      >
        {Array.from(new Array(numPages), (_, i) => (
          <Page key={i + 1} pageNumber={i + 1} width={600} />
        ))}
      </Document>
    </div>
  );
}
