import React from "react";
import "./PrecisionManufacturing.css";

const PrecisionManufacturing = () => {

  /* SECTION D DATA */

  const cards = [
    {
      image: "/s1.jpg",
      text:
        "Metal Fabrication for enclosures, cabinets, and racks. Heavy and medium duty fabrication for automotive chassis and frames, and Light fabrication for robotic chassis.",
    },
    {
      image: "/s2.jpg",
      text:
        "Aluminum Extrusions for Heat sinks, EV charger body frames, profiles for architectural, industrial and automotive chassis, frames, and custom parts.",
    },
    {
      image: "/s3.jpg",
      text:
        "Die Castings for Pump, motor and sensor housings, Ornamental and decorative pieces, and various Automotive and industrial components.",
    },
    {
      image: "/s4.jpg",
      text:
        "Metal Forgings for gears, sprockets, shafts, and camshaft among many other high volume automotive and industrial components.",
    },
    {
      image: "/s5.jpg",
      text:
        "Sheet Metal Stamping for custom precision sheet metal stampings from coiled or blanked sheet metal. Produce sheet metal parts in short runs or high volumes using processes like bending, cutting, and welding.",
    },
    {
      image: "/s6.jpg",
      text:
        "Metal Injection Molding for components ranging in size, weight, and volume. We produce parts ranging from a few grams to a few kilograms.",
    },
  ];

  /* SECTION E DATA */

  const features = [
    {
      icon: "/101.svg",
      title: "Global Reach & Flexible Manufacturing",
      desc:
        'Leverage our extensive network of factories and operations centers to "Buy local and source global" with our ZETWERK supply chain service.',
    },
    {
      icon: "/102.svg",
      title: "Cost-Effective Production",
      desc:
        "Optimize your costs by manufacturing parts with reliable suppliers in India, Vietnam, and Mexico.",
    },
    {
      icon: "/103.svg",
      title: "Quality & Compliance",
      desc:
        "Ensure the highest quality standards with our ISO 9001-certified process and factory certifications.",
    },
    {
      icon: "/104.svg",
      title: "Optimized Supply Chain & Logistics",
      desc:
        "Our team designs efficient supply chains that minimize tariffs and optimize landed costs.",
    },
    {
      icon: "/105.svg",
      title: "Agile & Reliable Delivery",
      desc:
        "Enjoy rapid lead times with vendor-managed inventory and Just-In-Time delivery options.",
    },
  ];

  return (
    <>
      {/* SECTION A */}

      <section className="sectionA">
        <div className="sectionA-overlay"></div>

        <header className="sectionA-navbar">
          <div className="sectionA-logo">
            <img src="/logo-white.svg" alt="logo" />
          </div>
        </header>

        <div className="sectionA-content">
          <h1>
            Your Global Partner In Precision
            <br />
            Manufacturing
          </h1>

          <button className="learn-btn">
            Learn More <span>→</span>
          </button>
        </div>
      </section>

      {/* SECTION B */}

      <section className="section-b">
        <div className="section-b-tabs">
          <span>OVERVIEW</span>
          <span>MANUFACTURING PROCESS</span>
          <span>PRECISION CAPABILITIES</span>
          <span>WHY ZETWERK</span>
          <span>JIT MANUFACTURING</span>
          <span>ZETWERK ADVANTAGE</span>
        </div>

        <div className="section-b-content">
          <h2>
            Zetwerk: Your End-to-End Precision Manufacturing Partner
          </h2>

          <p>
            Zetwerk is a global manufacturing solutions provider,
            delivering a comprehensive range of services to meet
            diverse customer needs.
          </p>
        </div>
      </section>

      {/* SECTION C */}

      <section className="section-c">
        <div className="section-c-container">
          <h5 className="section-c-heading">
            ANY MANUFACTURING PROCESS,
            <br />
            ANY PART, ANY SIZE
          </h5>

          <div className="section-c-grid">

            <div className="section-c-card">
              <img
                src="/c1.svg"
                alt="Production"
                className="section-c-icon"
              />

              <h3>Processes - Production & Tooling</h3>

              <p>
                High Pressure Die Casting (HPDC), LPDC,
                investment casting, sand & gravity casting,
                precision machining and many more.
              </p>
            </div>

            <div className="section-c-card section-c-border">
              <img
                src="/c2.svg"
                alt="Services"
                className="section-c-icon"
              />

              <h3>Finished Parts - Full Range of Services</h3>

              <p>
                Secondary operations including CNC machining,
                drilling, tapping, heat treating, testing,
                assembly and packaging.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION D */}

      <section className="section-d">
        <div className="section-d-container">

          <h2 className="section-d-heading">
            Precision Capabilities
          </h2>

          <div className="section-d-grid">
            {cards.map((item, index) => (
              <div className="section-d-card" key={index}>
                <img src={item.image} alt="" />
                <p>{item.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION E */}

      <section className="section-e">
        <div className="section-e-container">

          <h2 className="section-e-heading">
            WHY CHOOSE ZETWERK?
          </h2>

          <div className="section-e-grid">

            {features.map((item, index) => (
              <div className="section-e-card" key={index}>

                <img
                  src={item.icon}
                  alt={item.title}
                  className="section-e-icon"
                />

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

              </div>
            ))}

          </div>

        </div>
      </section>

    {/* ================= SECTION F ================= */}

<section className="section-f">

  <div className="section-f-container">

    {/* HEADING */}
    <h5 className="section-f-heading">
      JUST-IN-TIME MANUFACTURING
    </h5>

    {/* GRID */}
    <div className="section-f-grid">

      {/* CARD 1 */}
      <div className="section-f-card">

        <div className="section-f-icon-wrap">
          <img
            src="/i1.svg"
            alt="icon"
            className="section-f-icon"
          />
        </div>

        <p>
          We manage your pipeline from manufacturing to warehousing
          and transportation to your facilities.
        </p>

      </div>

      {/* CARD 2 */}
      <div className="section-f-card">

        <div className="section-f-icon-wrap">
          <img
            src="/i2.svg"
            alt="icon"
            className="section-f-icon"
          />
        </div>

        <p>
          Warehouse locations in Houston(Texas), 2x
          Morrisville(Pennsylvania), Los Angeles(California),
          Monterrey(Mexico), 3 in Washington(2x Kent, 1x Wapato)
          and at several locations in India.
        </p>

      </div>

      {/* CARD 3 */}
      <div className="section-f-card">

        <div className="section-f-icon-wrap">
          <img
            src="/i3.svg"
            alt="icon"
            className="section-f-icon"
          />
        </div>

        <p>
          We have large flexible factories in India and Mexico for
          quickly establishing assembly and production setup.
        </p>

      </div>

      {/* CARD 4 */}
      <div className="section-f-card">

        <div className="section-f-icon-wrap">
          <img
            src="/i4.svg"
            alt="icon"
            className="section-f-icon"
          />
        </div>

        <p>
          We can quickly establish warehouse closer to your
          facilities to manage inventory per your requirements.
        </p>

      </div>

    </div>

    {/* BOTTOM LINE */}
    <div className="section-f-bottom-line"></div>

  </div>

</section>


   <section className="section-i">
  <div className="section-i-container">

    {/* TOP LINE */}
    <div className="section-i-top-line"></div>

    {/* GRID */}
    <div className="section-i-grid">

      {/* ITEM 1 */}
      <div className="section-i-item">

        <div className="section-i-heading-wrap">
          <span className="section-i-dot"></span>

          <h3>
            MANUFACTURING AND
            <br />
            STOCK MANAGEMENT
          </h3>
        </div>

        <p>
          We will manufacture components from
          across the globe and stock it to manage lead
          time risks.
        </p>

      </div>

      {/* ITEM 2 */}
      <div className="section-i-item">

        <div className="section-i-heading-wrap">
          <span className="section-i-dot"></span>

          <h3>
            MANUFACTURING AND
            <br />
            ASSEMBLY
          </h3>
        </div>

        <p>
          We manage your production pipeline from
          manufacturing to special processes,
          painting and assembly.
        </p>

      </div>

      {/* ITEM 3 */}
      <div className="section-i-item">

        <div className="section-i-heading-wrap">
          <span className="section-i-dot"></span>

          <h3>GLOBAL LOGISTICS</h3>
        </div>

        <p>
          We will stock and manage inventory of your
          products in a secure warehouse.
        </p>

      </div>

      {/* ITEM 4 */}
      <div className="section-i-item">

        <div className="section-i-heading-wrap">
          <span className="section-i-dot"></span>

          <h3>
            INVENTORY
            <br />
            MANAGEMENT
          </h3>
        </div>

        <p>
          We will stock and manage inventory of your
          raw material and finished goods in a secure
          warehouse.
        </p>

      </div>

      {/* ITEM 5 */}
      <div className="section-i-item">

        <div className="section-i-heading-wrap">
          <span className="section-i-dot"></span>

          <h3>
            JUST-IN-TIME(JIT)
            <br />
            DELIVERIES
          </h3>
        </div>

        <p>
          Packaging and delivery to your facility with
          rapid turnaround.
        </p>

      </div>

    </div>

  </div>
</section>
<section className="section-g">
  <div className="section-g-container">

    {/* HEADING */}
    <h2 className="section-g-heading">
      The Zetwerk Advantage
    </h2>

    {/* CARDS */}
    <div className="section-g-grid">

      {/* CARD 1 */}
      <div className="section-g-card">
        <img src="/n1.svg" alt="icon" className="section-g-icon" />

        <h3>ONE-STOP SOLUTION</h3>

        <p>
          From design and engineering to manufacturing and delivery,
          we provide a seamless, end-to-end manufacturing experience.
        </p>
      </div>

      {/* CARD 2 */}
      <div className="section-g-card">
        <img src="/n2.svg" alt="icon" className="section-g-icon" />

        <h3>UNMATCHED EXPERTISE</h3>

        <p>
          Our team of seasoned professionals brings deep industry
          knowledge and a commitment to exceeding expectations.
        </p>
      </div>

      {/* CARD 3 */}
      <div className="section-g-card">
        <img src="/n3.svg" alt="icon" className="section-g-icon" />

        <h3>CUSTOMER-CENTRIC APPROACH</h3>

        <p>
          We prioritize your unique requirements, working closely to
          deliver customized solutions that drive success.
        </p>
      </div>

    </div>

    <div className="section-g-bottom-line"></div>

  </div>
</section>
<section className="section-h">

  {/* TOP CTA BOX */}
  <div className="section-h-cta-wrap">
    <div className="section-h-cta">

      {/* LEFT TEXT */}
      <div className="section-h-left">
        <h2>
          Partner with Zetwerk and
          experience precision
          manufacturing at its best.
        </h2>
      </div>

      {/* RIGHT CONTENT */}
      <div className="section-h-right">

        <p>
          Contact us today to explore how we can support
          your production needs.
        </p>

        <button className="section-h-btn">
          Contact Us
          <span>→</span>
        </button>

      </div>

    </div>
  </div>


  {/* QUALITY EXPERTISE */}
  <div className="section-h-quality">

    <h2 className="section-h-quality-title">
      Quality Expertise
    </h2>

    <div className="section-h-grid">

      {/* ITEM 1 */}
      <div className="section-h-item">
        <img src="/b1.svg" alt="icon" className="section-h-icon" />

        <h3>FMEA</h3>

        <p>
          Failure Mode and
          Effects Analysis
        </p>
      </div>

      {/* ITEM 2 */}
      <div className="section-h-item">
        <img src="/b2.svg" alt="icon" className="section-h-icon" />

        <h3>APQP</h3>

        <p>
          Advanced Product
          Quality Planning
        </p>
      </div>

      {/* ITEM 3 */}
      <div className="section-h-item">
        <img src="/b3.svg" alt="icon" className="section-h-icon" />

        <h3>SPC</h3>

        <p>
          Statistical
          Process Control
        </p>
      </div>

      {/* ITEM 4 */}
      <div className="section-h-item">
        <img src="/b4.svg" alt="icon" className="section-h-icon" />

        <h3>MSA</h3>

        <p>
          Measurement
          System Analysis
        </p>
      </div>

      {/* ITEM 5 */}
      <div className="section-h-item">
        <img src="/b5.svg" alt="icon" className="section-h-icon" />

        <h3>PPAP</h3>

        <p>
          Production Part
          Approval Process
        </p>
      </div>

    </div>

  </div>

</section>
<section className="section-j">

  {/* =========================
      OUR CUSTOMERS
  ========================= */}

  <div className="section-j-customers">

    <div className="section-j-container">

      {/* TITLE */}
      <div className="section-j-title-wrap">
        <h2>Our Customers</h2>
      </div>

      {/* LOGOS */}
      <div className="section-j-logos">

        <div className="section-j-logo-item boat-logo">
          <img src="/boat.svg" alt="boat" />
        </div>

        <div className="section-j-logo-item acer-logo">
          <img src="/acer.svg" alt="acer" />
        </div>

        <div className="section-j-logo-item noise-logo">
          <img src="/noise.svg" alt="noise" />
        </div>

      </div>

    </div>

  </div>


  {/* =========================
      CERTIFICATIONS
  ========================= */}

  <div className="section-j-certifications">

    <div className="section-j-container">

      {/* TITLE */}
      <div className="section-j-title-wrap">
        <h2>Certifications</h2>
      </div>

      {/* CERTIFICATION LOGOS */}
      <div className="section-j-cert-grid">

        <div className="section-j-cert-item">
          <img src="/x1.svg" alt="ISO 9001" />
        </div>

        <div className="section-j-cert-item">
          <img src="/x2.svg" alt="ISO 14001" />
        </div>

        <div className="section-j-cert-item">
          <img src="/x3.svg" alt="ISO 45001" />
        </div>

        <div className="section-j-cert-item">
          <img src="/x4.svg" alt="ASD" />
        </div>

        <div className="section-j-cert-item">
          <img src="/x5.svg" alt="IATF" />
        </div>

      </div>

    </div>

  </div>

</section>
 <section className="section-k">
      <div className="section-k-container">

        {/* LEFT SIDE */}
        <div className="section-k-left">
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
        <div className="section-k-right">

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

export default PrecisionManufacturing;