import { Link } from "react-router-dom";
import styles from "./Prosjekter.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Helmet } from 'react-helmet-async';

function Prosjekter() {
  const prosjekter = [
    {
      id: 1,
      nummer: "01",
      tittel: "Holidaze",
      beskrivelse: "Moderne plattform for bestilling av overnatting, bygget med React og Noroff Holidaze API.",
      video: "/video/holidaz.mp4",
      link: "/web/holidaz",
      type: "NETTSIDE",
      synlig: true,
      teknologi: ["React", "API", "Bootstrap", "Responsive Design"]
    },
    {
      id: 2,
      nummer: "02",
      tittel: "Stene Matglede",
      beskrivelse: "To SoMe-filmer laget for Instagram — Villmatkurs og Pastakurs. Varm og appetittvekkende storytelling for en av Bergens mest engasjerte matentusiaster.",
      video: null,
      logo: "/image/Logo%20stene%20matgleder.jpg",
      link: "/web/stenematglede",
      type: "FOTO & FILM",
      synlig: true,
      teknologi: ["Video", "Redigering", "Storytelling", "Instagram"]
    },
    {
      id: 3,
      nummer: "03",
      tittel: "SHR Designbyrå × Nina",
      beskrivelse: "Reels laget på vegne av SHR Designbyrå for kunden Nina, med fokus på balanse mellom kropp og sinn.",
      video: null,
      logo: "/image/nina%20logo.webp",
      link: "/web/shrdesignbyra",
      type: "FOTO & FILM",
      synlig: true,
      teknologi: ["Reels", "Video", "SoMe", "Storytelling"]
    },
    {
      id: 4,
      nummer: "04",
      tittel: "Bergen Bymuseum",
      beskrivelse: "Reel produsert for Bergen Bymuseum med fokus på historiefortelling, stemning og synlighet i sosiale medier.",
      video: null,
      link: "/web/bergenbymuseum",
      type: "FOTO & FILM",
      synlig: false,
      teknologi: ["Reels", "Video", "Storytelling", "SoMe"]
    },
  ];

  return (
    <>
      <Helmet>
        <title>Prosjekter – Cecilie Monsen | Frontend-utvikler Portfolio</title>
        <meta name="description" content="Se mine webutviklingsprosjekter inkludert Holidaze og andre moderne React-applikasjoner." />
        <meta property="og:title" content="Prosjekter – Cecilie Monsen" />
        <meta property="og:description" content="Utvalgte prosjekter som viser min erfaring med webutvikling, design og problemløsning." />
      </Helmet>
      <div className={styles.prosjekterContainer}>
        <div className={`container-fluid ${styles.contentWrap}`}>

          {/* ===== HEADER ===== */}
          <section className={styles.intro}>
            <p className={`${styles.sectionLabel} ${styles.mono}`}>Utvalgt arbeid</p>
            <h1 className={styles.introTitle}>Prosjekter</h1>
            <p className={styles.introText}>
              Utvalgte prosjekter som viser min erfaring med webutvikling, design og problemløsning.
            </p>
          </section>

          {/* ===== PROSJEKT-LISTE ===== */}
          <section className={styles.prosjektListe}>
            {prosjekter.filter((prosjekt) => prosjekt.synlig).map((prosjekt) => (
              <div key={prosjekt.id} className={styles.prosjektItem}>

                {/* Media/preview */}
                <div className={styles.prosjektMedia}>
                  <span className={`${styles.corner} ${styles.cornerTl}`}></span>
                  <span className={`${styles.corner} ${styles.cornerTr}`}></span>
                  <span className={`${styles.corner} ${styles.cornerBl}`}></span>
                  <span className={`${styles.corner} ${styles.cornerBr}`}></span>
                  <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
                    <span className={styles.recDot}></span>PROSJEKT {prosjekt.nummer}
                  </div>
                  <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
                    {prosjekt.teknologi[0]} · {prosjekt.teknologi[1]}
                  </div>

                  {prosjekt.video ? (
                    <video
                      className={styles.prosjektVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    >
                      <source src={prosjekt.video} type="video/mp4" />
                    </video>
                  ) : prosjekt.logo ? (
                    <div className={styles.prosjektPlaceholder}>
                      <img
                        src={prosjekt.logo}
                        alt={`${prosjekt.tittel} logo`}
                        className={styles.prosjektLogo}
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className={styles.prosjektPlaceholder}>
                      <span className={styles.mono}>FOTO &amp; FILM</span>
                    </div>
                  )}
                </div>

                {/* Tekst */}
                <div className={styles.prosjektInfo}>
                  <div className={`${styles.prosjektNummer} ${styles.mono}`}>
                    {prosjekt.nummer} — {prosjekt.type}
                  </div>
                  <h2 className={styles.prosjektTittel}>
                    <Link to={prosjekt.link}>{prosjekt.tittel}</Link>
                  </h2>
                  <p className={styles.prosjektBeskrivelse}>{prosjekt.beskrivelse}</p>

                  <div className={styles.teknologiList}>
                    {prosjekt.teknologi.map((tek) => (
                      <span key={tek} className={`${styles.teknologiTag} ${styles.mono}`}>{tek}</span>
                    ))}
                  </div>

                  <Link to={prosjekt.link} className={`${styles.seMerLink} ${styles.mono}`}>
                    Se prosjekt <span className={styles.arrow}>→</span>
                  </Link>
                </div>

              </div>
            ))}
          </section>

        </div>
      </div>
    </>
  );
}

export default Prosjekter;
