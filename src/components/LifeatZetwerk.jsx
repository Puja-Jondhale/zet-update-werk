import React from "react";
import "./LifeatZetwerk.css";

const LifeatZetwerk = () => {
    
     const jobsData = [
    {
        title: "Senior Executive - EHS",
        location: "Bangalore",
        company: "Smile Electronics Limited",
    },

    {
        title: "Regional Sales Manager - Ferrous",
        location: "Mumbai",
        company: "Terra91 International Private Limited",
    },

    {
        title: "Manager - Banking Operations",
        location: "Bangalore",
        company: "Zetwerk Corporate",
    },

    {
        title: "Assistant Manager - Hedging",
        location: "Bangalore",
        company: "Terra91 International Private Limited",
    },

    {
        title: "Manager - NPI",
        location: "Bangalore",
        company: "Smile Electronics Limited",
    },

    {
        title: "Industrial Engineer- Costing",
        location: "Bangalore",
        company: "Smile Electronics Limited",
    },

    {
        title: "Senior Manager CSO",
        location: "Bangalore",
        company: "Zetwerk Corporate",
    },

    {
        title: "Head - Estimations (Energy Transition)",
        location: "Bangalore",
        company: "Energy Transition",
    },

    {
        title: "Global Delivery Head – Solar PV Modules",
        location: "Bangalore",
        company: "Solar PV Module",
    },

    {
        title: "Sales Manager - Lending",
        location: "Delhi,Mumbai",
        company: "Terra91 International Private Limited",
    },
    ];

     return (
    <>
        <section className="life-hero">

        {/* BACKGROUND IMAGE */}
        <img
            src="/download.jpeg"
            alt="Life at Zetwerk"
            className="life-hero-bg"
        />

        {/* DARK OVERLAY */}
        <div className="life-overlay"></div>

        {/* CONTENT */}
        <div className="life-content">

            {/* SEARCH BAR */}
            <div className="life-search-wrap">

            <input
                type="text"
                placeholder="Search for jobs by keyword"
                className="life-search-input"
            />

            <button className="life-search-btn">
                Find Jobs →
            </button>

            </div>

            {/* WATCH VIDEO */}
            <div className="life-video">

            <span className="life-dot"></span>

            <p>Watch Full video</p>

            </div>

        </div>

        </section>
        {/* ================= SECTION A ================= */}

        <section className="life-section-a">

        <div className="life-section-a-container">

            <h2 className="life-section-a-heading">
            More Than Just Your Work Title
            </h2>

            <p className="life-section-a-text">
            Be part of our culture that embraces inclusivity, appreciates and
            nurtures people beyond work. A workplace where you can grow,
            belong, and thrive.
            </p>

        </div>

        </section>

        {/* ================= SECTION B ================= */}

        <section className="life-gallery">

        <div className="life-gallery-container">

            {/* HEADING */}
            <h2 className="life-gallery-heading">
            Life at Zetwerk
            </h2>

            {/* GALLERY GRID */}
            <div className="life-gallery-grid">

            {/* LEFT COLUMN */}
            <div className="life-gallery-left">

                <img src="/z1.jpg" alt="" className="gallery-img tall-img" />

                <img src="/z2.jpg" alt="" className="gallery-img small-img" />

                <img src="/z3.jpg" alt="" className="gallery-img small-img" />

            </div>

            {/* CENTER COLUMN */}
            <div className="life-gallery-center">

                <img src="/z4.jpg" alt="" className="gallery-img center-img" />

                <img src="/z5.jpg" alt="" className="gallery-img small-img" />

            </div>

            {/* RIGHT COLUMN */}
            <div className="life-gallery-right">

                {/* VIDEO IMAGE */}
                <div className="video-wrap large-video">

                <img src="/z6.jpg" alt="" className="gallery-img" />

                {/* PLAY BUTTON */}
                <div className="play-btn">
                    ▶
                </div>

                </div>

                {/* VIDEO IMAGE */}
                <div className="video-wrap small-video">

                <img src="/z7.jpg" alt="" className="gallery-img" />

                {/* PLAY BUTTON */}
                <div className="play-btn small-play">
                    ▶
                </div>

                </div>

            </div>

            </div>

        </div>

        </section>

    {/* ================= SECTION C ================= */}

        <section className="zetbytes-section">

        <div className="zetbytes-container">

            {/* HEADING */}
            <h2 className="zetbytes-heading">
            ZETBYTES - Founders Edition
            </h2>

            {/* VIDEO GRID */}
            <div className="zetbytes-grid">

            {/* CARD 1 */}
            <div className="zetbytes-card">

                <img src="/y1.jpg" alt="" className="zetbytes-img" />

                <div className="zetbytes-play">
                ▶
                </div>

            </div>

            {/* CARD 2 */}
            <div className="zetbytes-card">

                <img src="/y2.jpg" alt="" className="zetbytes-img" />

                <div className="zetbytes-play">
                ▶
                </div>

            </div>

            {/* CARD 3 */}
            <div className="zetbytes-card">

                <img src="/y3.jpg" alt="" className="zetbytes-img" />

                <div className="zetbytes-play">
                ▶
                </div>

            </div>

            {/* CARD 4 */}
            <div className="zetbytes-card">

                <img src="/y4.jpg" alt="" className="zetbytes-img" />

                <div className="zetbytes-play">
                ▶
                </div>

            </div>

            {/* CARD 5 */}
            <div className="zetbytes-card">

                <img src="/y5.jpg" alt="" className="zetbytes-img" />

                <div className="zetbytes-play">
                ▶
                </div>

            </div>

            </div>

        </div>

        </section>

    {/* ================= SECTION D ================= */}

   



        <section className="career-section">

        <div className="career-container">

            {/* HEADING */}
            <h2 className="career-heading">
            Current Open Positions
            </h2>

            {/* FILTER BAR */}
            <div className="career-filter-bar">

            <div className="career-open-jobs">
                Open Jobs
            </div>

            <div className="career-dropdowns">

                <select>
                <option>All Departments</option>
                </select>

                <select>
                <option>All Locations</option>
                </select>

            </div>

            </div>

            {/* LINE */}
            <div className="career-top-line"></div>

            {/* JOB LIST */}
            <div className="career-jobs">

            {jobsData.map((job, index) => (

                <div className="career-job-row" key={index}>

                <div className="career-job-title">
                    {job.title}
                </div>

                <div className="career-job-location">
                    {job.location}
                </div>

                <div className="career-job-company">
                    {job.company}
                </div>

                <button className="career-apply-btn">
                    Apply Now →
                </button>

                </div>

            ))}

            </div>

            {/* VIEW MORE */}
            <div className="career-view-more-wrap">

            <button className="career-view-more">
                View More →
            </button>

            </div>

        </div>

        </section>
    </>
     );
};

export default LifeatZetwerk;