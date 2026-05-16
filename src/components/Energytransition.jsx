import React from "react";
import "./Energytransition.css";
const Energytransition = () => {
  return (
    <>
{/* ================= ENERGY SECTION A ================= */}

    <section className="energy-hero">

    {/* BACKGROUND IMAGE */}

    <img
        src="/energy-transition-banner.jpg"
        alt=""
        className="energy-hero-bg"
    />

    {/* DARK OVERLAY */}

    <div className="energy-hero-overlay"></div>

    {/* CONTENT */}

    <div className="energy-hero-content">

        <h1>
        Full-Stack Energy. Delivered
        <br />
        End To End.
        </h1>

        <p>
        From solar and wind to EV charging and power infrastructure,
        Zetwerk delivers integrated solutions with execution
        certainty—at scale.
        </p>

        <button className="energy-hero-btn">
        Talk to our team
        <span>→</span>
        </button>

    </div>

    </section>
    {/* ================= ENERGY SECTION B ================= */}

        <section className="energy-section-b">

        <div className="energy-section-b-container">

            {/* TOP MENU */}

            <div className="energy-section-b-menu">

            <div className="energy-section-b-menu-item active">
                OVERVIEW
            </div>

            <div className="energy-section-b-menu-item">
                PRODUCTS
            </div>

            <div className="energy-section-b-menu-item">
                KEY STRENGTHS & COMPETITIVE ADVANTAGE
            </div>

            <div className="energy-section-b-menu-item">
                CUSTOMER
            </div>

            </div>

            {/* BORDER */}

            <div className="energy-section-b-line"></div>

            {/* CONTENT */}

            <div className="energy-section-b-content">

            <h2>
                The Energy Transition Business Unit is dedicated
                to driving the global shift towards renewable energy.
            </h2>

            <p>
                With a strong presence in solar, wind, energy storage,
                and EV infrastructure, we deliver innovative and
                high-quality solutions for a sustainable future.
                Our expertise spans across manufacturing, supply chain
                management, and turnkey project execution, ensuring
                seamless integration of renewable energy solutions
                worldwide.
            </p>

            </div>

        </div>

        </section>
        {/* ================= ENERGY SECTION C ================= */}

    <section className="energy-section-c">

    <div className="energy-section-c-container">

        {/* TITLE */}

        <h2 className="energy-section-c-title">
        CATEGORIES
        </h2>

        {/* MAIN LAYOUT */}

        <div className="energy-section-c-wrapper">

        {/* ================= LEFT SIDE ================= */}

        <div className="energy-section-c-left">

            {/* ITEM 1 */}

            <div className="energy-category-item active">

            <div className="energy-category-left">

                <img
                src="/solar-solutions.png"
                alt=""
                className="energy-category-icon"
                />

                <h3>
                SOLAR SOLUTIONS
                </h3>

            </div>

            </div>

            {/* ITEM 2 */}

            <div className="energy-category-item">

            <div className="energy-category-left">

                <img
                src="/wind-energy-solutions.png"
                alt=""
                className="energy-category-icon"
                />

                <h3>
                WIND ENERGY SOLUTIONS
                </h3>

            </div>

            </div>

            {/* ITEM 3 */}

            <div className="energy-category-item">

            <div className="energy-category-left">

                <img
                src="/battery-backs.png"
                alt=""
                className="energy-category-icon"
                />

                <h3>
                EV CHARGERS & BATTERY PACKS
                </h3>

            </div>

            </div>

            {/* ITEM 4 */}

            <div className="energy-category-item">

            <div className="energy-category-left">

                <img
                src="/energy-storage-system.png"
                alt=""
                className="energy-category-icon"
                />

                <h3>
                BATTERY ENERGY STORAGE SYSTEM
                </h3>

            </div>

            </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="energy-section-c-right">

            {/* SOLAR PIPES */}

            <div className="energy-right-block">

            <h4>
                SOLAR PIPES
            </h4>

            <ul>
                <li>
                Proven supply experience across large-scale solar projects.
                </li>

                <li>
                Built with S355J quality grade steel for long-term durability.
                </li>

                <li>
                Manufactured to ASTM standards (ASTM A123, ASTM B6,
                ASTM B960, ASTM A972).
                </li>

                <li>
                Manufactured at scale to support utility-scale project requirements.
                </li>

                <li>
                Lead time: 14–16 weeks.
                </li>
            </ul>

            </div>

            {/* SOLAR MODULES */}

            <div className="energy-right-block">

            <h4>
                SOLAR MODULES
            </h4>

            <p className="energy-right-description">
                Our advanced solar modules leverage cutting-edge technology
                to maximize efficiency and Performance.
            </p>

            <div className="energy-module-box">

                <h5>
                ORION – N-Type TOPCon Bifacial Dual Glass Module
                </h5>

                <ul>
                <li>570-580Wp output</li>
                <li>22% module efficiency</li>
                <li>Optimized temperature co-efficient of -0.3 %/°C</li>
                <li>Superior performance in diverse climates</li>
                </ul>

            </div>

            <div className="energy-module-box">

                <h5>
                NOVA – P-Type MonoPERC Bifacial Module
                </h5>

                <ul>
                <li>525-555W output</li>
                <li>20% module efficiency</li>
                <li>Optimized temperature coefficient of -0.334%/°C</li>
                <li>Enhanced performance under low-light conditions</li>
                </ul>

            </div>

            <p className="energy-right-description">
                We are setting up a Solar PV module manufacturing facility
                in collaboration with Pennar Industries. This initiative aims
                to expand market share in India’s renewable energy sector by
                leveraging combined expertise in sales, supply chain management,
                and efficient manufacturing for both Zetwerk and Pennar.
            </p>

            </div>

            {/* SOLAR EQUIPMENTS */}

            <div className="energy-right-block">

            <h4>
                SOLAR EQUIPMENT'S
            </h4>

            <p className="energy-right-description">
                We are a leading supplier to tracker companies and EPCs,
                delivering over 5 GW of products worldwide, including:
            </p>

            <div className="energy-equipment-grid">

                <ul>
                <li>Gearboxes, transmissions, and drivelines</li>
                <li>Specialty fasteners</li>
                <li>Torque tube and torque beam assemblies</li>
                <li>Rail assemblies and kitting solutions</li>
                </ul>

                <ul>
                <li>Electrical cabinets/enclosures</li>
                <li>Ground screws</li>
                <li>Slewing drives, bearings, dampers</li>
                </ul>

            </div>

            </div>

        </div>

        </div>

    </div>

    </section>
    {/* ================= ENERGY SECTION D ================= */}

    <section className="energy-section-d">

    <div className="energy-section-d-container">

        {/* TITLE */}

        <h2 className="energy-section-d-title">
        Key strengths & Competitive
        <br />
        advantage
        </h2>

        {/* DESCRIPTION */}

        <p className="energy-section-d-description">
        With a strong presence in solar, wind, energy storage,
        and EV infrastructure, we deliver innovative and high-quality
        solutions for a sustainable future. Our expertise spans
        across manufacturing, supply chain management, and turnkey
        project execution, ensuring seamless integration of renewable
        energy solutions worldwide.
        </p>

        {/* GRID */}

        <div className="energy-section-d-grid">

        {/* CARD 1 */}

        <div className="energy-section-d-card">

            <img
            src="/a.png"
            alt=""
            className="energy-section-d-icon"
            />

            <h3>
            Nationwide Presence
            </h3>

        </div>

        {/* CARD 2 */}

        <div className="energy-section-d-card">

            <img
            src="/b.png"
            alt=""
            className="energy-section-d-icon"
            />

            <h3>
            Experienced Professional
            </h3>

        </div>

        {/* CARD 3 */}

        <div className="energy-section-d-card">

            <img
            src="/c.png"
            alt=""
            className="energy-section-d-icon"
            />

            <h3>
            Technical Expertise With A
            <br />
            Focused Approach
            </h3>

        </div>

        {/* CARD 4 */}

        <div className="energy-section-d-card">

            <img
            src="/d.png"
            alt=""
            className="energy-section-d-icon"
            />

            <h3>
            Vertically Integrated Supply
            </h3>

        </div>

        {/* CARD 5 */}

        <div className="energy-section-d-card">

            <img
            src="/e.png"
            alt=""
            className="energy-section-d-icon"
            />

            <h3>
            Strong Financial Capabilities
            </h3>

        </div>

        {/* CARD 6 */}

        <div className="energy-section-d-card">

            <img
            src="/f.png"
            alt=""
            className="energy-section-d-icon"
            />

            <h3>
            Innovative Solutions In EV
            </h3>

        </div>

        </div>

    </div>

    </section>
    {/* ================= ENERGY SECTION E ================= */}

    <section className="energy-section-e">

    {/* ================= CUSTOMERS ================= */}

    <div className="energy-section-e-top">

        <div className="energy-section-e-container">

        {/* LEFT TITLE */}

        <div className="energy-section-e-left">
            <h3>Our Customers</h3>
        </div>

        {/* RIGHT LOGOS */}

        <div className="energy-section-e-right">

            <div className="energy-logo-slider">

            <div className="energy-logo-track">

                {/* FIRST SET */}

                <img src="/a1.svg" alt="" />
                <img src="/a2.svg" alt="" />
                <img src="/a3.svg" alt="" />
                <img src="/a4.svg" alt="" />
                <img src="/a5.svg" alt="" />
                <img src="/a6.svg" alt="" />
                <img src="/a7.svg" alt="" />
                <img src="/a8.svg" alt="" />
                <img src="/a9.svg" alt="" />
                <img src="/a10.svg" alt="" />           

            </div>

            </div>

        </div>

        </div>

    </div>

    {/* ================= CERTIFICATIONS ================= */}

    <div className="energy-section-e-bottom">

        <div className="energy-section-e-container">

        {/* LEFT TITLE */}

        <div className="energy-section-e-left">

            <h3>
            Certifications
            </h3>

        </div>

        {/* RIGHT LOGOS */}

        <div className="energy-section-e-right">


            <div className="energy-certification-track">

                {/* FIRST SET */}

                <img src="/11.svg" alt="" />
                <img src="/12.svg" alt="" />
                <img src="/13.svg" alt="" />
                <img src="/14.svg" alt="" />
                <img src="/15.svg" alt="" />
                <img src="/16.svg" alt="" />
                <img src="/17.svg" alt="" />

            </div>

        </div>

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
export default Energytransition;
