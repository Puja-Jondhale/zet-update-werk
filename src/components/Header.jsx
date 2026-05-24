import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Header.css";

const Header = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scrolled ? "header scrolled" : "header"}>
      <header className="header">
        <div className="nav-container">

          {/* LOGO */}
          <div className="logo">
            <Link to="/">
              <img src="/logo1.webp" alt="logo" />
            </Link>
          </div>

          {/* DESKTOP NAV */}
          <nav className="nav">
            <ul>

              <li onClick={() => toggleMenu("industries")}>
                INDUSTRIES
                <span className={activeMenu === "industries" ? "rotate arrow" : "arrow"}>▾</span>

                {activeMenu === "industries" && (
                  <div className="dropdown">
                    <Link to="/electronics">Electronics</Link>
                    <Link to="/AerospaceandDefence">Aerospace and defence</Link>
                    <Link to="/Energytransition">Energy transition</Link>
                    <Link to="/capitalgoods">Capital Goods</Link>
                    <Link to="/productandtechnology">Product and technology</Link>
                    <Link to="/commodities">Commodities</Link>
                    <Link to="/precisionmanufacturing">Precision Manufacturing</Link>
                  </div>
                )}
              </li>

              <li onClick={() => toggleMenu("people")}>
                PEOPLE
                <span className={activeMenu === "people" ? "rotate arrow" : "arrow"}>
                  ▾
                </span>

                {activeMenu === "people" && (
                  <div className="dropdown">

                    <Link
                      to="/leadership"
                      className="dropdown-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      Our Team
                    </Link>

                    <Link
                      to="/board"
                      className="dropdown-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      Board & Advisors
                    </Link>

                    <Link
                      to="/lifeatZetwerk"
                      className="dropdown-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      Life at Zetwerk
                    </Link>

                    <Link
                      to="/careers"
                      className="dropdown-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      Careers
                    </Link>

                  </div>
                )}
              </li>

              <li onClick={() => toggleMenu("resources")}>
                RESOURCES
                <span className={activeMenu === "resources" ? "rotate arrow" : "arrow"}>▾</span>

                {activeMenu === "resources" && (
                  <div className="dropdown">
                    <Link
                      to="/PressRelease"
                      className="dropdown-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      Press Release
                    </Link>

                    <Link
                      to="/MediaCenter"
                      className="dropdown-link"
                      onClick={() => setActiveMenu(null)}
                    >
                      Media Center
                    </Link>
                  </div>
                )}
              </li>

              {/* INVESTOR RELATIONS */}
              <li onClick={() => toggleMenu("Policies")}>
                <span className={activeMenu === "Policies"}></span>
                <Link
                  to="/Policies"
                  className="nav-link"
                  onClick={() => setActiveMenu(null)}
                >
                  INVESTOR RELATIONS
                </Link>
              </li>
            </ul>
          </nav>

          {/* BUTTON */}
          <button className="cta-btn">
            Get a Quote Now →
          </button>

          {/* MOBILE MENU */}
          <div className="hamburger" onClick={() => setMenuOpen(true)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* MOBILE MENU SAME AS BEFORE */}
        <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
          <div className="close-btn" onClick={() => setMenuOpen(false)}>✕</div>

          <ul className="mobile-nav">

            <li onClick={() => toggleMenu("industries")}>
              INDUSTRIES
              <span className={activeMenu === "industries" ? "rotate" : ""}>▾</span>
            </li>

            {
              activeMenu === "industries" && (
                <div className="mobile-sub">
                  <Link to="/electronics">Electronics</Link>
                  <Link to="/AerospaceandDefence">Aerospace and defence</Link>
                  <Link to="/Energytransition">Energy transition</Link>
                  <Link to="/capitalgoods">Capital Goods</Link>
                  <Link to="/productandtechnology">Product and technology</Link>
                  <Link to="/commodities">Commodities</Link>
                  <Link to="/precisionmanufacturing">Precision Manufacturing</Link>
                </div>
              )}

            <li onClick={() => toggleMenu("people")}>
              PEOPLE
              <span className={activeMenu === "people" ? "rotate" : ""}>▾</span>
            </li>

            {activeMenu === "people" && (
              <div className="mobile-sub">

                <Link to="/leadership">
                  Our Team
                </Link>

                <Link to="/board">
                  Board & Advisors
                </Link>

                <Link to="/lifeatZetwerk">
                  Life at Zetwerk
                </Link>

                <Link to="/careers">
                  Careers
                </Link>

              </div>
            )}


            <li onClick={() => toggleMenu("resources")}>
              RESOURCES
              <span className={activeMenu === "resources" ? "rotate" : ""}>▾</span>
            </li>

            {activeMenu === "resources" && (
              <div className="mobile-sub">
                <Link
                  to="/PressRelease"
                  className="dropdown-link"
                  onClick={() => setActiveMenu(null)}
                >
                  Press Release
                </Link>
                <Link
                  to="/MediaCenter"
                  className="dropdown-link"
                  onClick={() => setActiveMenu(null)}
                >
                  Media Center
                </Link>
              </div>
            )}
            {/* INVESTOR RELATIONS */}
            <li>
              <Link
                to="/Policies"
                className="nav-link"
                onClick={() => setActiveMenu(null)}
              >
                INVESTOR RELATIONS
              </Link>
            </li>

          </ul>

          <button className="mobile-cta">Get a Quote Now →</button>

          <div className="mobile-links">
            <p>CSR POLICY</p>
            <p>WHISTLE BLOWER POLICY</p>
            <p>DISCLOSURE</p>
          </div>

          <div className="social-icons">
            <FaXTwitter />
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaYoutube />
          </div>
        </div>
      </header>
    </header>
  );
};

export default Header;