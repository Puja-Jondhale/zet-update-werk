import React from "react";
import "./CapitalGoods.css";
const CapitalGoods = () => {
  return (
    <>
    <section className="capital-banner">

    <img
        src="/capital-goods-banner.jpg"
        alt="capital goods"
        className="capital-banner-img"
    />

    <div className="capital-overlay"></div>

    <div className="capital-content">

        <h1>
        Building The Backbone Of
        <br />
        Modern Infrastructure
        </h1>

        <p>
        Large-scale industrial fabrication, Energy & Resources execution,
        and railway electrification - delivered with end-to-end governance,
        predictable timelines, and uncompromised quality.
        </p>

        <button>
        Talk to Our Team
        <span>→</span>
        </button>

    </div>

    </section>
    <section className="overview-section">

    <div className="overview-container">

        <div className="overview-heading-wrap">

        <h2>OVERVIEW</h2>

        <div className="overview-line"></div>

        </div>

        <div className="overview-content">

        <p>
            Zetwerk Capital Goods is built to execute large, complex
            infrastructure programs with discipline and predictability.
            We deliver end-to-end solutions across heavy fabrication,
            Energy & Resources (Oil & Gas), and railway electrification -
            supporting marquee projects that form the backbone of India’s
            industrial and public infrastructure.
        </p>

        <p>
            Our capabilities span engineering, fabrication, supply,
            and on-site execution, enabling customers to consolidate
            partners and reduce delivery risk. With a strong manufacturing
            footprint and a pan-India execution network, we support both
            large package deliveries and time-bound project rollouts,
            without compromising on safety or quality.
        </p>

        <p>
            Whether it’s structural packages for industrial expansions,
            end-to-end OHE for rail corridors, or complex Energy &
            Resources infrastructure, Zetwerk brings scale, governance,
            and execution certainty to every milestone.
        </p>

        </div>

    </div>

    </section>
    <section className="capital-section-b">

    <div className="capital-b-container">
         {/* TAB MENU */}

        <div className="fabrication-tabs">

        <div className="fabrication-tab active-tab">
            GENERAL FABRICATION
        </div>

        <div className="fabrication-tab">
            ENERGY & RESOURCES
        </div>

        <div className="fabrication-tab">
            RAILWAY ELECTRIFICATION AND INFRASTRUCTURE SOLUTIONS
        </div>

        </div>
        {/* TOP TEXT */}

        <div className="capital-b-top-text">
        <p>
            With pan-India facilities and an extensive partner network,
            Zetwerk delivers scalable, high-volume structural fabrication
            solutions tailored to industrial, commercial, and public
            infrastructure projects.
        </p>
        </div>

        {/* TITLE */}

        <h2>Manufacturing Facilities</h2>

        {/* MAIN CONTENT */}

        <div className="capital-b-grid-wrap">

        {/* LEFT GRID */}

        <div className="capital-b-grid">

            <div className="capital-location-card">
            <span>📍</span>
            <h3>BHILAI 1 & 2</h3>
            </div>

            <div className="capital-location-card">
            <span>📍</span>
            <h3>WARDHA</h3>
            </div>

            <div className="capital-location-card">
            <span>📍</span>
            <h3>VIZAG</h3>
            </div>

            <div className="capital-location-card">
            <span>📍</span>
            <h3>SILVASSA, DAHEJ, HAZIRA</h3>
            </div>

            <div className="capital-location-card">
            <span>📍</span>
            <h3>TRICHY</h3>
            </div>

            <div className="capital-location-card">
            <span>📍</span>
            <h3>PUNE/MUMBAI</h3>
            </div>

        </div>

        {/* RIGHT CAPACITY */}

        <div className="capital-capacity-box">

            <div className="capacity-border"></div>

            <div className="capacity-content">

            <h4>TOTAL INSTALLED CAPACITY</h4>

            <div className="capacity-number">
                25,050<span>MT*</span>
            </div>

            </div>

        </div>

        </div>

        {/* FOOTNOTE */}

        <div className="capital-footnote">
        *SIX MONTHS ENDED SEPTEMBER 30, 2025
        </div>

    </div>

    </section>
    <section className="section-d">

        {/* OUR CUSTOMERS */}

        <div className="section-d-row">

        <div className="section-d-title">
             <h4>Our Customers</h4>
        </div>

        <div className="section-d-logos">

            <img src="/O.svg" alt="logo" />
            <img src="/P.svg" alt="logo" />
            <img src="/Q.svg" alt="logo" />
            <img src="/R.svg" alt="logo" />
            <img src="/S.svg" alt="logo" />

        </div>

    </div>

    {/* CERTIFICATIONS */}

    <div className="section-d-row section-d-light">

        <div className="section-d-title">
            <h4>Certifications</h4>
        </div>

        <div className="section-d-logos">

            <img src="/p1.svg" alt="logo" />
            <img src="/p2.svg" alt="logo" />
            <img src="/p3.svg" alt="logo" />
            <img src="/p4.svg" alt="logo" />
            <img src="/p5.svg" alt="logo" />

        </div>

    </div>

    </section>
     <section className="section-m">
      <div className="section-m-container">

        {/* LEFT SIDE */}
        <div className="section-m-left">
          <h3>
            CONTACT OUR <br />
            MANUFACTURING EXPERT
          </h3>

          <p className="desc">
            Zetwerk is your one-stop solution for complete end-to-end contract
            manufacturing and distribution. We provide:
          </p>

          <ul className="custom-list">
            <li>Robust traceability capabilities to decrease risk and improve compliance.</li>
            <li>Global raw material sourcing to protect cost and supplier resiliency.</li>
            <li>Secondary processing and special processes.</li>
            <li>Assembly, packaging, and distribution.</li>
            <li>Vendor-managed inventory to optimize component availability.</li>
            <li>Supply chain management to lower cost and reduce risk.</li>
            <li>
              End-to-end project management with weekly progress updates—
              keeping timelines transparent and delivery accountable.
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="section-m-right">

          <h2>CONTACT ZETWERK</h2>

          <form>

            <div className="row">
              <div className="field">
                <label>First Name*</label>
                <input type="text" />
              </div>

              <div className="field">
                <label>Last Name*</label>
                <input type="text" />
              </div>
            </div>

            <div className="row">
              <div className="field">
                <label>Email*</label>
                <input type="email" />
              </div>

              <div className="field">
                <label>Company Name*</label>
                <input type="text" />
              </div>
            </div>

            <div className="field full">
              <label>Tell Us About Your Project*</label>
              <textarea rows="4"></textarea>
            </div>

            {/* FILE BOX EXACT */}
            <div className="file-box">
              <p>
                File Upload <br />
                Accepts .pdf, .dwg, .step, .stl, .iges.
              </p>

              <div className="file-input">
                <button type="button">Choose File</button>
                <span>No file chosen</span>
              </div>
            </div>

            {/* CONSENT */}
            <p className="consent-text">
              We need your consent to communicate with you and to store and process
              your personal data.
            </p>

            <div className="checkbox">
              <input type="checkbox" />
              <span>I agree to receive communications from Zetwerk.*</span>
            </div>

            <div className="checkbox">
              <input type="checkbox" />
              <span>I agree to allow Zetwerk to store my data.*</span>
            </div>

            {/* CAPTCHA STYLE */}
            <div className="captcha-box">
              <div className="captcha-left">
                protected by reCAPTCHA
              </div>
              <div className="captcha-right"></div>
            </div>

            <button className="submit-btn">Get a Quote</button>

          </form>
        </div>

      </div>
    </section>
    </>
  );
};
export default CapitalGoods;