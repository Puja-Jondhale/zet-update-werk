import React, { useState, useEffect, useRef } from "react";
import "./Electronics.css";
import { BsTypeH4 } from "react-icons/bs";

const Electronics = () => {
  const [showSectionB, setShowSectionB] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowSectionB(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="electronics-hero">
        <div className="hero-bg"></div>
        <div className="overlay"></div>

        <div className="hero-content">
          <h3>
            From Prototype To Podium: Your Partner <br />
            In Electronics Manufacturing.
          </h3>

          <p>Built for speed, quality, and scale.</p>

          <button className="hero-btn">
            Talk to our Team →
          </button>
        </div>
      </section>

      {/* ================= SECTION B ================= */}
      <section className="section-b" ref={sectionRef}>
        
        {showSectionB && (
          <>
            {/* 1️⃣ TABS */}
            <div className="tabs-container fade-in">
              <div className="tabs">
                <span className="active">OVERVIEW</span>
                <span>TRUSTED BY INDUSTRY LEADERS</span>
                <span>THE ZETWERK ADVANTAGE</span>
                <span>WHY ZETWERK ELECTRONICS</span>
              </div>
            </div>

           {/* CONTENT */}
            <div className="section-b-content">

              <h2>
                Zetwerk Electronics: Your Partner in World-Class
                Electronics Manufacturing
              </h2>

              <p>
                Zetwerk Electronics is a contract manufacturing company that delivers
                end-to-end Electronics Manufacturing Services (EMS) with precision,
                scale, and reliability. From concept to production, we power innovation
                across industries, helping global and Indian brands bring high-quality
                electronic products to market faster.
              </p>

            </div>
          </>
        )}

      </section>

         {/* ================= TRUSTED SECTION ================= */}
<section className="trusted-section">

  {/* HEADING */}
  <div className="trusted-heading">
    <h2>TRUSTED BY INDUSTRY LEADERS</h2>
  </div>

  {/* GRID */}
  <div className="trusted-grid">

    {/* CARD 1 */}
    <div className="trusted-card">
      <img
        src="/hearables-wearables.svg"
        alt="Hearables"
        className="trusted-icon"
      />

      <h3>Hearables and Wearables</h3>

      <p>
        Smartwatches, earbuds, speakers,
        and more.
      </p>
    </div>

    {/* CARD 2 */}
    <div className="trusted-card">
      <img
        src="/telecom.svg"
        alt="Telecom"
        className="trusted-icon"
      />

      <h3>Telecom</h3>

      <p>
        Phones, POS machines, and GPONs.
      </p>
    </div>

    {/* CARD 3 */}
    <div className="trusted-card">
      <img
        src="/tv-displays.svg"
        alt="TV"
        className="trusted-icon"
      />

      <h3>TV and Displays</h3>

      <p>
        LED TVs and IFPDs.
      </p>
    </div>

    {/* CARD 4 */}
    <div className="trusted-card">
      <img
        src="/consumer-durables.svg"
        alt="Consumer"
        className="trusted-icon"
      />

      <h3>Consumer Durables</h3>

      <p>
        Appliances and PCBA components.
      </p>
    </div>

    {/* CARD 5 */}
    <div className="trusted-card">
      <img
        src="/it-hardware.svg"
        alt="IT"
        className="trusted-icon"
      />

      <h3>IT hardware</h3>

      <p>
        Laptops, desktops, motherboards,
        and more.
      </p>
    </div>

    {/* CARD 6 */}
    <div className="trusted-card">
      <img
        src="/auto-mobility.svg"
        alt="Auto"
        className="trusted-icon"
      />

      <h3>Auto & Mobility</h3>

      <p>
        EV chargers, fleet tracking,
        and automotive components.
      </p>
    </div>

    {/* CARD 7 */}
    <div className="trusted-card">
      <img
        src="/aerospace-defense.svg"
        alt="Aerospace"
        className="trusted-icon"
      />

      <h3>Aerospace & Defense</h3>

      <p>
        Airborne telemetry, flight
        controllers, and RF PCBAs.
      </p>
    </div>

    {/* CARD 8 */}
    <div className="trusted-card">
      <img
        src="/industrial.svg"
        alt="Industrial"
        className="trusted-icon"
      />

      <h3>Industrial</h3>

      <p>
        Smart meters, power supplies,
        and motor controllers.
      </p>
    </div>

  </div>
</section>

     {/* ================= COMPREHENSIVE SECTION ================= */}
<section className="comprehensive-section">

  <div className="comprehensive-wrapper">

    {/* ================= LEFT SIDE ================= */}
    <div className="comprehensive-left">

      {/* HEADING */}
      <h4 className="comprehensive-heading">
        COMPREHENSIVE SOLUTIONS FOR EVERY
        <br />
        STAGE OF THE PRODUCT LIFECYCLE:
      </h4>

      {/* GRID */}
      <div className="comprehensive-grid">

        {/* ITEM 1 */}
        <div className="comprehensive-item">

          <div className="comprehensive-dot"></div>

          <div className="comprehensive-content">

            <h4>Design</h4>

            <p>
              Develop advanced electronic
              <br />
              components and assemblies
            </p>

          </div>

        </div>

        {/* ITEM 2 */}
        <div className="comprehensive-item">

          <div className="comprehensive-dot"></div>

          <div className="comprehensive-content">

            <h4>Manufacture</h4>

            <p>
              High-volume low-mix and
              <br />
              low-volume high-mix
              <br />
              precision-driven production
            </p>

          </div>

        </div>

        {/* ITEM 3 */}
        <div className="comprehensive-item">

          <div className="comprehensive-dot"></div>

          <div className="comprehensive-content">

            <h4>Test</h4>

            <p>
              Stringent quality checks for
              <br />
              flawless performance
            </p>

          </div>

        </div>

        {/* ITEM 4 */}
        <div className="comprehensive-item">

          <div className="comprehensive-dot"></div>

          <div className="comprehensive-content">

            <h4>Distribute</h4>

            <p>
              Efficient supply chain &
              <br />
              logistics management
            </p>

          </div>

        </div>

        {/* ITEM 5 */}
        <div className="comprehensive-item repair-box">

          <div className="comprehensive-dot"></div>

          <div className="comprehensive-content">

            <h4>Repair</h4>

            <p>
              Expert after-sales support
              <br />
              and servicing
            </p>

          </div>

        </div>

      </div>

    </div>

    {/* ================= RIGHT SIDE ================= */}
    <div className="comprehensive-right">

      <img
        src="/electronic-product-cycle.png"
        alt="Lifecycle"
        className="comprehensive-image"
      />

    </div>

  </div>

</section>

      {/* ================= ZETWERK ADVANTAGE SECTION ================= */}
<section className="zetwerk-section">

  <div className="zetwerk-container">

    {/* ================= HEADING ================= */}
    <div className="zetwerk-heading">

      <h2>THE ZETWERK ADVANTAGE</h2>

      <p>
        Global Scale. Local Precision.
        Your trusted partner in Electronics.
      </p>

    </div>

    {/* ================= TITLE ================= */}
    <h3 className="zetwerk-title">
      CUSTOMER PLANNING AND
      <br />
      DEVELOPMENT
    </h3>

    {/* ================= CONTENT ================= */}
    <div className="zetwerk-content">

      {/* LEFT IMAGE */}
      <div className="zetwerk-left">

        <img
          src="/customer-planning.svg"
          alt="Customer Planning"
          className="zetwerk-left-image"
        />

      </div>

      {/* RIGHT IMAGE */}
      <div className="zetwerk-right">

        <img
          src="/customer-development.svg"
          alt="Customer Development"
          className="zetwerk-right-image"
        />

        <p className="zetwerk-note">
          IPO refers to initial procurement and
          management of materials...
        </p>

      </div>

    </div>

  </div>

</section>

      {/* ================= SECTION E ================= */}
      <section className="section-f">
          <div className="section-f-container">

          {/* CARD 1 */}
          <div className="section-f-card">
            <img src="/warehousing.jpg" alt="Warehousing" />

            <div className="card-overlay">
              <div className="card-content">
                <div className="icon">⚙️</div>
                <h3>Optimized Logistics Warehousing</h3>
                <p>
                  With Just-in-Time (JIT) delivery, duty-free bonded imports, and
                  temperature-controlled warehouses, we streamline inventory
                  management, reduce costs, and improve cash flow.
                </p>
              </div>
            </div>

            <h3 className="card-title">Optimized Logistics Warehousing</h3>
          </div>

          {/* CARD 2 */}
          <div className="section-f-card">
            <img src="/scalable-manufacturing.jpg" alt="Manufacturing" />

            <div className="card-overlay">
              <div className="card-content">
                <div className="icon">⚙️</div>
                <h3>Agile & Scalable Manufacturing</h3>
                <p>
                  High-mix, high-flex manufacturing from prototype to production.
                  Ensuring traceability and efficiency with strong QA systems.
                </p>
              </div>
            </div>

            <h3 className="card-title">Agile & Scalable Manufacturing</h3>
          </div>

          {/* CARD 3 */}
          <div className="section-f-card">
            <img src="/global-manufacturing-supply-chain.jpg" alt="Supply Chain" />

            <div className="card-overlay">
              <div className="card-content">
                <div className="icon">⚙️</div>
                <h3>Global Manufacturing & Supply Chain</h3>
                <p>
                  Operating across India, ASEAN, Europe & NA with optimized
                  procurement, reduced lead time, and risk diversification.
                </p>
              </div>
            </div>

            <h3 className="card-title">Global Manufacturing & Supply Chain</h3>
          </div>

        </div>
      </section>

      {/* ================= SECTION G ================= */}
    <section className="WhyChoose-g">
      <div className="WhyChoose-container">

        <h2 className="section-g-heading">
          Why Choose Zetwerk Electronics?
        </h2>

        <div className="WhyChoose-grid">

          {/* ITEM 1 */}
          <div className="section-g-item">
            <img
              src="/img-1.svg"
              alt="manufacturing"
              className="section-g-icon"
            />

            <h3>
              High-Mix, High-Flex <br />
              Manufacturing
            </h3>

            <p>
              Agile production for all volume
              requirements.
            </p>
          </div>

          {/* ITEM 2 */}
          <div className="section-g-item">
            <img
              src="/img-2.svg"
              alt="quality"
              className="section-g-icon"
            />

            <h3>Quality Assurance</h3>

            <p>
              Certified to global standards for
              flawless performance.
            </p>
          </div>

          {/* ITEM 3 */}
          <div className="section-g-item">
            <img
              src="/img-3.svg"
              alt="solutions"
              className="section-g-icon"
            />

            <h3>End-to-End Solutions</h3>

            <p>
              Design, manufacturing, and supply
              chain management in one place.
            </p>
          </div>

          {/* ITEM 4 */}
          <div className="section-g-item section-g-last">
            <img
              src="/img-4.svg"
              alt="global"
              className="section-g-icon"
            />

            <h3>
              Global Reach, Local
              Expertise
            </h3>

            <p>
              Serving clients across India, the U.S.,
              Mexico, Vietnam, and beyond.
            </p>
          </div>

        </div>

      </div>
    </section>

    {/* ================= SECTION H ================= */}
    <section className="section-h">

      {/* ===== OUR CUSTOMERS ===== */}
      <div className="section-h-row">
        <div className="section-h-left">
          <h2>Our Customers</h2>
        </div>

        <div className="section-h-right">
          <img src="/acer.svg" alt="acer" />
          <img src="/boat.svg" alt="boat" />
          <img src="/noise.svg" alt="noise" />
        </div>
      </div>

      {/* ===== CERTIFICATIONS ===== */}
      <div className="section-h-row">
        <div className="section-h-left">
          <h2>Certifications</h2>
        </div>

        <div className="section-h-right">
          <img src="/1.svg" alt="iso9001" />
          <img src="/2.svg" alt="iso14001" />
          <img src="/3.svg" alt="iso45001" />
          <img src="/4.svg" alt="esda" />
          <img src="/5.svg" alt="iatf" />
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

export default Electronics;