import React from "react";
import "./Careers.css";
const Careers = () => {

{/* ================= SECTION D ================= */}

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
export default Careers;