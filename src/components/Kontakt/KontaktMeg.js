import { useState } from "react";
import styles from "./KontaktMeg.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Helmet } from 'react-helmet-async';

function KontaktMeg() {
  const [kopiert, setKopiert] = useState(false);

  const kopierEpost = () => {
    navigator.clipboard.writeText("ceciliemarimonsen@gmail.com");
    setKopiert(true);
    setTimeout(() => setKopiert(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Kontakt Meg – Cecilie Monsen | Frontend-utvikler</title>
        <meta name="description" content="Ta kontakt med Cecilie Monsen for samarbeid, prosjekter eller spørsmål. E-post, LinkedIn og Instagram." />
        <meta property="og:title" content="Kontakt Meg – Cecilie Monsen" />
        <meta property="og:description" content="Ta kontakt for samarbeid, prosjekter eller spørsmål." />
      </Helmet>
      <div className={styles.kontaktContainer}>
        <div className={`container-fluid ${styles.contentWrap}`}>

          {/* ===== INTRO MED PORTRETT ===== */}
          <section className={styles.intro}>
            <div>
              <p className={`${styles.sectionLabel} ${styles.mono}`}>Ta kontakt</p>
              <h1 className={styles.introTitle}>Kontakt meg</h1>
              <p className={styles.introText}>
                Har du et prosjekt eller en idé du ønsker å diskutere? Jeg er
                alltid interessert i nye muligheter og kreative samarbeid. Ta
                gjerne kontakt, så kan vi utforske mulighetene sammen.
              </p>
            </div>
            <div className={styles.portraitFrame}>
              <span className={`${styles.corner} ${styles.cornerTl}`}></span>
              <span className={`${styles.corner} ${styles.cornerTr}`}></span>
              <span className={`${styles.corner} ${styles.cornerBl}`}></span>
              <span className={`${styles.corner} ${styles.cornerBr}`}></span>
              <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
                <span className={styles.recDot}></span>BERGEN, NO
              </div>
              <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
                CECILIE M.
              </div>
              <img src="/image/bilde cv.jpg" alt="Cecilie" className={styles.portraitImg} />
            </div>
          </section>

          {/* ===== KONTAKTKORT ===== */}
          <section className={styles.contactSection}>
            <div className={styles.roll}>

              {/* E-POST — klikk for å kopiere */}
              <div
                className={styles.frame}
                onClick={kopierEpost}
                style={{ cursor: "pointer" }}
              >
                <div className={`${styles.frameNumber} ${styles.mono}`}>01 · E-POST</div>
                <h3 className={styles.frameTitle}>E-post</h3>
                <p className={styles.frameText}>ceciliemarimonsen@gmail.com</p>
                <span className={`${styles.readMore} ${styles.mono} ${kopiert ? styles.kopiert : ""}`}>
                  {kopiert
                    ? "✓ KOPIERT!"
                    : <>Kopier e-post <span className={styles.arrow}>→</span></>
                  }
                </span>
              </div>

              <a
                href="https://www.linkedin.com/in/cecilie-monsen-b471662b7"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.frame}
              >
                <div className={`${styles.frameNumber} ${styles.mono}`}>02 · LINKEDIN</div>
                <h3 className={styles.frameTitle}>LinkedIn</h3>
                <p className={styles.frameText}>Cecilie Monsen</p>
                <span className={`${styles.readMore} ${styles.mono}`}>
                  Se profil <span className={styles.arrow}>→</span>
                </span>
              </a>

              <a
                href="https://www.instagram.com/ceciliemarim/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.frame}
              >
                <div className={`${styles.frameNumber} ${styles.mono}`}>03 · INSTAGRAM</div>
                <h3 className={styles.frameTitle}>Instagram</h3>
                <p className={styles.frameText}>@ceciliemarim</p>
                <span className={`${styles.readMore} ${styles.mono}`}>
                  Følg meg <span className={styles.arrow}>→</span>
                </span>
              </a>

            </div>
          </section>

          {/* ===== FERDIGHETER ===== */}
          <section className={styles.skillsSection}>
            <p className={`${styles.sectionLabel} ${styles.mono}`}>Verktøykasse</p>
            <h2 className={styles.skillsTitle}>Ferdigheter</h2>

            <div className={styles.skillsTags}>
              {[
                "HTML", "CSS", "JavaScript", "React", "React Router",
                "Bootstrap", "CSS Modules", "Responsive Design", "GitHub",
                "Fotografi", "Video", "Adobe Photoshop", "Adobe XD", "Design",
                "Canva", "WordPress", "SEO", "SquareSpace", "Storytelling",
              ].map((skill) => (
                <span key={skill} className={`${styles.skillTag} ${styles.mono}`}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}

export default KontaktMeg;
