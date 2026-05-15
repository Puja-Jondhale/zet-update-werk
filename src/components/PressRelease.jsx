import React from "react";
import "./PressRelease.css";

const PressRelease = () => {
        const pressData = [
    {
        image: "/r1.jpg",
        date: "Jan 26 2025",
        title: "Zetwerk Appoints Unimacts CEO Vadim",
    },

    {
        image: "/r2.jpg",
        date: "March 15 2025",
        title:
        "Zetwerk inaugurates its largest electronics manufacturing facility near Chennai",
    },

    {
        image: "/r3.jpg",
        date: "June 11 2025",
        title:
        "Zetwerk Electronics Expands Footprint with New Facility in Devanahalli, Bengaluru",
    },

    {
        image: "/r4.jpg",
        date: "August 12 2025",
        title:
        "Zetwerk acquires Majority stakes in KRYFS",
    },

    {
        image: "/r5.jpg",
        date: "October 16 2025",
        title:
        "Zetwerk offers BIS-compliant manufacturing for household and commercial electrical appliances from its Noida facility",
    },

    {
        image: "/r6.jpg",
        date: "November 26 2025",
        title:
        "Danaher President Jai Shankar Krishnan joins Zetwerk board as Independent Director ahead of IPO",
    },

    {
        image: "/r7.jpg",
        date: "August 12 2025",
        title:
        "Hon’ble Union Minister Ashwini Vaishnaw Inaugurates Zetwerk Electronics’ Advanced Manufacturing Facility in Bengaluru",
    },
    ];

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

{/* ================= PRESS HERO ================= */}

    <section className="press-hero">

    {/* BACKGROUND IMAGE */}
    <img
        src="/press-banner-1.jpg"
        alt="Press Banner"
        className="press-hero-bg"
    />

    {/* DARK OVERLAY */}
    <div className="press-overlay"></div>

    {/* CONTENT */}
    <div className="press-content">

        <h1 className="press-title">
        Press
        </h1>

        <p className="press-text">
        Stay up to date with our latest company updates and important
        announcements.
        </p>

    </div>

    </section>

    {/* ================= PRESS RELEASE SECTION ================= */}


    <section className="press-release-section">

    <div className="press-release-container">

        {/* TOP LABEL */}
        <p className="press-small-title">
        NEWSROOM
        </p>

        {/* MAIN HEADING */}
        <h2 className="press-main-heading">
        Press Releases
        </h2>

        {/* GRID */}
        <div className="press-release-grid">

        {pressData.map((item, index) => (

            <div className="press-card" key={index}>

            {/* IMAGE */}
            <div className="press-card-image">

                <img src={item.image} alt="" />

            </div>

            {/* META */}
            <div className="press-meta">

                <button className="press-badge">
                Press
                </button>

                <span className="press-date">
                {item.date}
                </span>

            </div>

            {/* TITLE */}
            <h3 className="press-card-title">
                {item.title}
            </h3>

            </div>

        ))}

        </div>

    </div>

    </section>

    {/* ================= MEDIA CENTER SECTION ================= */}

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
export default PressRelease;