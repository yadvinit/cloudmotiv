import React, { useState } from "react";
import PdfPanel from "./components/PdfPanel";
import AnalysisPanel from "./components/AnalysisPanel";
import "./App.css";

export default function App() {
  const [highlightText, setHighlightText] = useState("");

  const handleReferenceClick = (ref) => {
    if (ref === 3) {
      setHighlightText("Gain on sale of non-current assets");
    }
    else if(ref===2){
      setHighlightText("EBITDA rise driven by higher revenue");
    }
    else if(ref===1){
       setHighlightText("EBITDA increase USD 2.3 bn");
    } else {
      setHighlightText("");
    }
  };

  return (
    <div className="flex h-screen font-family: 'Inter', sans-serif;">
      <PdfPanel highlightText={highlightText} />
      <AnalysisPanel onRefClick={handleReferenceClick} />
    </div>
  );
}
