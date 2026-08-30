import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerMain}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>Neste opptak</p>
          <h2 className={styles.footerTitle}>Har du et prosjekt i tankene?</h2>
          <p className={styles.footerText}>
            Send meg en kort melding om hva du tenker på — så finner vi ut om
            jeg er riktig person for jobben.
          </p>
          <Link to="/kontakt" className={styles.btnPrimary}>
          Ta kontakt
          </Link>
        </div>

        <div className={styles.footerCol}>
          <span className={`${styles.colLabel} ${styles.mono}`}>Studio</span>
          <Link to="/">Tjenester</Link>
          <Link to="/prosjekter">Arbeid</Link>
          <Link to="/about">Om</Link>
        </div>

        <div className={styles.footerCol}>
          <span className={`${styles.colLabel} ${styles.mono}`}>Følg med</span>
          <a href="https://www.instagram.com/ceciliemarim/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/cecilie-monsen-b471662b7" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.threads.net/@ceciliemarim" target="_blank" rel="noreferrer">Threads</a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span className={styles.mono}>© 2026 CECILIE MARI'S WEB STUDIO</span>
        <span className={styles.mono}>BERGEN, NORGE</span>
      </div>
    </footer>
  );
}
export default Footer;
