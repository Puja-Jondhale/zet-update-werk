// Policies.jsx
import React from "react";
import "./Policies.css";
import {
  Download,
  ChevronDown,
  MessageCircleMore,
} from "lucide-react";

const policiesData = [
  "Archival Policy",
  "Code Of Conduct For BoD And SMPs",
  "Code Of Practices - Fair Disclosure Of UPSI",
  "Dividend Distribution Policy",
  "Insider Trading Policy",
  "Nomination And Remuneration Policy",
];

export default function Policies() {
  return (
    <div className="policies-page">


      {/* PAGE CONTENT */}
      <section className="policies-section">

        <h1 className="policies-heading">
          Policies
        </h1>

        <div className="policies-grid">

          {policiesData.map((item, index) => (
            <div className="policy-card" key={index}>

              <h3>{item}</h3>

              <button className="download-btn">
                <span>Download PDF</span>

                <Download size={20} strokeWidth={1.8} />
              </button>

            </div>
          ))}

        </div>

        <div className="view-more-wrapper">
          <button className="view-more-btn">
            View More
          </button>
        </div>

      </section>

      {/* CHAT BUTTON */}
      <div className="chat-button">
        <MessageCircleMore size={28} />
      </div>

    </div>
  );
}