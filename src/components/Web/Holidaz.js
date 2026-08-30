import styles from "./Web.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

function Holidaz() {
  return (
    <div className={styles.webContainer}>
      <div className={`container-fluid ${styles.contentWrap}`}>

        {/* ===== HEADER ===== */}
        <section className={styles.intro}>
          <div>
            <p className={`${styles.sectionLabel} ${styles.mono}`}>01 · Prosjekt</p>
            <h1 className={styles.introTitle}>Holidaze</h1>
            <p className={styles.introText}>
              Holidaze er en moderne plattform for bestilling av overnatting, bygget
              med React og Noroff Holidaze API. Nettsiden lar brukere bla gjennom og
              booke overnattingssteder, mens registrerte verter kan opprette,
              redigere og administrere sine egne oppføringer. Målet med prosjektet
              var å utvikle en fullverdig frontend-applikasjon som integrerer
              brukerautentisering, dynamiske API-data og responsivt design.
            </p>

            {/* Teknologi-tags */}
            <div className={styles.teknologiList}>
              {["React", "Noroff API", "Bootstrap", "Responsive Design", "Autentisering"].map((tek) => (
                <span key={tek} className={`${styles.teknologiTag} ${styles.mono}`}>{tek}</span>
              ))}
            </div>

            {/* Lenker */}
            <div className={styles.linkRow}>
              <a
                href="https://github.com/CecilieMari/Project-Exam-2.git"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.linkBtn} ${styles.mono}`}
              >
                GitHub <span className={styles.arrow}>→</span>
              </a>
              <a
                href="https://project-exam-holidaze.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.linkBtn} ${styles.linkBtnPrimary} ${styles.mono}`}
              >
                Live demo <span className={styles.arrow}>→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ===== VIDEO I VIEWFINDER ===== */}
        <section className={styles.videoSection}>
          <div className={styles.videoFrame}>
            <span className={`${styles.corner} ${styles.cornerTl}`}></span>
            <span className={`${styles.corner} ${styles.cornerTr}`}></span>
            <span className={`${styles.corner} ${styles.cornerBl}`}></span>
            <span className={`${styles.corner} ${styles.cornerBr}`}></span>
            <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
              <span className={styles.recDot}></span>HOLIDAZE · REACT
            </div>
            <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
              PROJECT EXAM 2
            </div>
            <video
              className={styles.fullWidthVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/video/holidaz.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Holidaz;
