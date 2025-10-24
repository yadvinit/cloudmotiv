import React from "react";

export default function AnalysisPanel({ onRefClick }) {
  return (
    <div className="w-1/2 bg-gray-100  p-2">
      <h1 className="text-bold text-4xl text-blue-700">Analysis</h1>
      <p >
        No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results.
        The report explicitly notes that EBITDA improvements stemmed from operational performance
        including volume growth, cost control, and margin improvement across Ocean, Logistics &
        Services, and Terminals segments{" "}
        <span className="ref" onClick={() => onRefClick(1)}>[1]</span>
        <span className="ref" onClick={() => onRefClick(2)}>[2]</span>.
        Gains or losses from asset sales, which could qualify as extraordinary items, are shown
        separately under EBIT and not included in EBITDA. The gain on sale of non-current assets
        was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect
        EBIT, not EBITDA{" "}
        <span className="ref" onClick={() => onRefClick(3)}>[3]</span>. Hence, Q2 2025 EBITDA reflects
        core operating activities without one-off extraordinary adjustments.
        </p>
        <br />
        <h2 >Findings</h2>
        <br />
        <p>
        <span className="text-blue-700 underline">Page 3</span> — Highlights Q2 2025<br />
        EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; no
        mention of extraordinary or one-off items.{" "}
        <span className="ref" onClick={() => onRefClick(1)}>[1]</span>
        <br />
       <span className="text-blue-700 underline">Page 5</span>— Review Q2 2025<br />
        EBITDA rise driven by higher revenue and cost control across all segments; no extraordinary gains
        or losses included.{" "}
        <span className="ref" onClick={() => onRefClick(2)}>[2]</span>
        <br />
        <span className="text-blue-700 underline">Page 15</span> — Condensed Income Statement<br />
        Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported separately below
        EBITDA; therefore, not part of EBITDA.{" "}
        <span className="ref" onClick={() => onRefClick(3)}>[3]</span>
      </p>
        <br />
      <h2>Supporting Evidence</h2>
      <br />
      <p>
        <span className="ref" onClick={() => onRefClick(1)}>[1]</span> A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — <span className="text-blue-700 underline">Page 3</span> →<br />
        “Maersk’s results continued to improve year-on-year … EBITDA of USD 2.3 bn (USD 2.1 bn) … driven by
        volume and other revenue growth in Ocean, margin improvements in Logistics & Services and significant
        top line growth in Terminals.”
      </p>

      <p>
        <span className="ref" onClick={() => onRefClick(2)}>[2]</span> A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — <span className="text-blue-700 underline">Page 5</span> →<br />
        “EBITDA increased to USD 2.3 bn (USD 2.1 bn) … driven by higher revenue and cost management … Ocean’s
        EBITDA … slightly increased by USD 36 m … Logistics & Services contributed significantly with a USD
        71 m increase … Terminals’ EBITDA increased by USD 50 m.”
      </p>

      <p>
        <span className="ref" onClick={() => onRefClick(3)}>[3]</span>A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — <span className="text-blue-700 underline">Page 15</span> →<br />
        “Gain on sale of non-current assets, etc., net 25 (208) … Profit before depreciation, amortisation
        and impairment losses, etc. (EBITDA) 2,298”
        
      </p>
    </div>
  );
}
