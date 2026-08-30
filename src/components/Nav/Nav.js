import React, { useState } from "react";
import styles from "./nav.module.css";
import { Link } from "react-router-dom";

function Nav() {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleNavbar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={styles.navbar}>
      <nav className="navbar navbar-expand-lg">
        <div className={`container-fluid ${styles.contentWrap}`}>

          {/* Logo - alltid synlig, venstre side */}
          <Link className={styles.logo} to="/" onClick={() => setIsCollapsed(true)}>
            Cecilie Mari's
            <span>WEB STUDIO</span>
          </Link>

          <button
            className={`navbar-toggler ${styles.navbarToggle}`}
            type="button"
            onClick={toggleNavbar}
            aria-controls="navbarNav"
            aria-expanded={!isCollapsed}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse ${styles.navCollapse} ${!isCollapsed ? "show" : ""}`}
            id="navbarNav"
          >
            <ul className={`navbar-nav ms-auto ${styles.navList}`}>
              <li className="nav-item">
                <Link
                  className={`nav-link ${styles.navLink}`}
                  to="/about"
                  onClick={() => setIsCollapsed(true)}
                >
                  Meg
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link ${styles.navLink}`}
                  to="/prosjekter"
                  onClick={() => setIsCollapsed(true)}
                >
                  Prosjekter
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link ${styles.navLink}`}
                  to="/kontakt"
                  onClick={() => setIsCollapsed(true)}
                >
                  Kontakt
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link ${styles.navLink}`}
                  to="/blog"
                  onClick={() => setIsCollapsed(true)}
                >
                  Bak kulissene
                </Link>
              </li>
              <li className={`nav-item dropdown ${styles.dropdown}`}>
                {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                <a
                  className={`nav-link dropdown-toggle ${styles.navLink}`}
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ cursor: "pointer" }}
                >
                  Foto
                </a>
                <ul className={`dropdown-menu ${styles.dropdownMenu}`}>
                  <li>
                    <Link
                      className={`dropdown-item ${styles.dropdownItem}`}
                      to="/photo/høsttur"
                      onClick={() => setIsCollapsed(true)}
                    >
                      Høst Tur
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`dropdown-item ${styles.dropdownItem}`}
                      to="/photo/vietnambilder"
                      onClick={() => setIsCollapsed(true)}
                    >
                      Vietnam
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
export default Nav;
