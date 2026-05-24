import React from "react";
import "./Verticals.css";

const data = [
  {
    title: "Energy",
    desc: "Components and fabricated systems for renewables and power infrastructure.",
    img: "/energy.jpg",
  },
  {
    title: "Electronics",
    desc: "Assembly and vertical integration for India's leading consumer electronics brands.",
    img: "/electronics.jpg",
  },
  {
    title: "Aerospace & Defence",
    desc: "Precision components and systems for defence platforms and aerospace applications.",
    img: "/aerospace.jpg",
  },
  {
    title: "Industrials",
    desc: "Precision manufacturing and fabrication for industrial applications.",
    img: "/industrial.jpg",
  },
  {
    title: "Infrastructure",
    desc: "Engineering and manufacturing solutions for infrastructure projects.",
    img: "/infrastructure.jpg",
  },
  {
    title: "Renewables",
    desc: "Integrated systems and components for renewable energy sectors.",
    img: "/renewables.jpg",
  },
];

const Verticals = () => {
  return (
    <section className="verticals">
      <div className="verticals-container">

        <h1 className="verticals-heading">
          SIX VERTICALS. ONE STANDARD.
        </h1>

        <div className="verticals-grid">
          {data.map((item, index) => (
            <div
              className="vertical-card"
              key={index}
              style={{ backgroundImage: `url(${item.img})` }}
            >
              <div className="vertical-overlay"></div>

              <div className="vertical-content">
                <div className="vertical-text">
                  <h2>{item.title}</h2>
                  <p>{item.desc}</p>
                </div>

                <div className="vertical-arrow">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Verticals;