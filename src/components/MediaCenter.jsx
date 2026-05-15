 import React from "react";
 import "./MediaCenter.css";

const MediaCenter = () => {
 
 {/* ================= MEDIA CENTER SECTION ================= */}

    const mediaData = [
    {
        image: "/Amrit-Acharya (2).png",
        name: "Amrit Acharya",
        role1: "Co-founder &",
        role2: "Chief Executive Officer",
    },

    {
        image: "/Srinath-Ramakkrushnan.png",
        name: "Srinath Ramakkrushnan",
        role1: "Co-founder &",
        role2: "Chief Operating Officer",
    },

    {
        image: "/zetwerk_files/Ankit-Fatehpuria.png",
        name: "Ankit Fatehpuria",
        role1: "Chief Financial Officer",
        role2: "",
    },

    {
        image: "/zetwerk_files/Rahul-Sharma.png",
        name: "Rahul Sharma",
        role1: "Managing Director, Precision",
        role2: "Business (Electronics)",
    },

    {
        image: "/Vishal-Chaudhary.png",
        name: "Vishal Chaudhary",
        role1: "Managing Director, Aerospace & Defence",
        role2: "",
    },
    ];

   return (
    <>

    <section className="media-section">

    <div className="media-container">

        {/* HEADING */}
        <h2 className="media-heading">
        Media Center
        </h2>

        {/* GRID */}
        <div className="media-grid">

        {mediaData.map((item, index) => (

            <div className="media-card" key={index}>

            {/* IMAGE */}
            <div className="media-image-wrap">

                <img
                src={item.image}
                alt={item.name}
                className="media-image"
                />

            </div>

            {/* NAME */}
            <h3 className="media-name">
                {item.name}
            </h3>

            {/* ROLE */}
            <p className="media-role">
                {item.role1}
                <br />
                {item.role2}
            </p>

            {/* BUTTON */}
            <button className="media-btn">
                Download Profile ↓
            </button>

            </div>

        ))}

        </div>

    </div>

    </section>
 
 {/* ================= SECTION D ================= */}

    <section className="media-contact-section">

    <div className="media-contact-container">

        {/* LEFT SIDE */}
        <div className="media-contact-left">

        {/* LOGO */}
        <img
            src="/zetwerk-maximize-manufacturing.svg"
            alt="Zetwerk"
            className="media-contact-logo"
        />

        {/* TEXT */}
        <p className="media-contact-download-text">
            Download the logo pack (.zip) containing PNG formats.
        </p>

        {/* BUTTON */}
        <button className="media-contact-btn">
            Download .ZIP ↓
        </button>

        </div>

        {/* CENTER LINE */}
        <div className="media-contact-line"></div>

        {/* RIGHT SIDE */}
        <div className="media-contact-right">

        {/* BG VECTOR */}
        <img
            src="/zet-vector-blue.svg"
            alt="vector"
            className="media-contact-vector"
        />

        {/* CONTENT */}
        <div className="media-contact-content">

            <p>
            For all media queries related to
            Zetwerk please write to:
            </p>

            <a href="/">
            press@zetwerk.com
            </a>

        </div>

        </div>

    </div>

    </section>
    </>
   );
};
export default MediaCenter;