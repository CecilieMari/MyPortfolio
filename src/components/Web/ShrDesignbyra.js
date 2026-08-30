import styles from "./Web.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

function ShrDesignbyra() {
  const reels = [
    {
      nummer: "01",
      tittel: "Ryggsmerter",
      beskrivelse: "Reel om ryggsmerter med fokus på trygg veiledning, kroppslig balanse og en helhetlig tilnærming.",
      video: "/image/Ryggsmerter.mp4",
    },
    {
      nummer: "02",
      tittel: "MENO",
      beskrivelse: "Reel om perimenopause produsert for Ninas SoMe-kanaler. Fokus på å gjøre et komplekst helsatema tilgjengelig og gjenkjennelig — med Ninas egen stemme og et enkelt, nært uttrykk.",
      video: "/image/Meno.mp4",
    },
  ];

  return (
    <div className={styles.webContainer}>
      <div className={`container-fluid ${styles.contentWrap}`}>

        <section className={styles.intro}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>03 · Foto &amp; Film</p>
          <h1 className={styles.introTitle}>SHR Designbyrå × Nina</h1>
          <p className={styles.introText}>
            Reels produsert på vegne av SHR Designbyrå for kunden Nina, NEF-coach.
          </p>

          <div className={styles.teknologiList}>
            {["Reels", "Video", "Redigering", "Storytelling", "SoMe"].map((tek) => (
              <span key={tek} className={`${styles.teknologiTag} ${styles.mono}`}>{tek}</span>
            ))}
          </div>
        </section>

        <section className={styles.clientSection}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>Om Kunden</p>
          <h2 className={styles.clientTitle}>NEF coaching</h2>
          <p className={styles.clientText}>
            Nina hjelper kvinner med å finne en varig balanse mellom kropp og sinn gjennom en helhetlig tilnærming.
          </p>
          <p className={styles.clientText}>
            Hun setter opp en spesialtilpasset trenings- og matplan, følger deg opp ukentlig,
            er tilgjengelig på chat hver dag og har månedlige samtaler for å justere mål.
          </p>
          <p className={styles.clientText}>
            Målet er å bygge vaner som faktisk fungerer i hverdagen, slik at du føler deg sterk,
            trygg og i kontroll — uten «alt eller ingenting»-tankesettet.
          </p>
        </section>

        <section className={styles.reelsSection}>
          {reels.map((reel, index) => (
            <div
              key={reel.nummer}
              className={`${styles.reelSplit} ${index % 2 !== 0 ? styles.reelSplitReverse : ""}`}
            >
              <div className={styles.reelVideoFrame}>
                <span className={`${styles.corner} ${styles.cornerTl}`}></span>
                <span className={`${styles.corner} ${styles.cornerTr}`}></span>
                <span className={`${styles.corner} ${styles.cornerBl}`}></span>
                <span className={`${styles.corner} ${styles.cornerBr}`}></span>
                <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
                  <span className={styles.recDot}></span>SHR × NINA
                </div>
                <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
                  {reel.nummer}/02
                </div>

                {reel.video ? (
                  <video
                    className={styles.reelVideo}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    controls
                  >
                    <source src={reel.video} type="video/mp4" />
                  </video>
                ) : (
                  <div className={styles.reelPlaceholder}>
                    <span className={`${styles.mono} ${styles.reelMeta}`}>REEL KOMMER</span>
                  </div>
                )}
              </div>

              <div className={styles.reelText}>
                <div className={`${styles.prosjektNummer} ${styles.mono}`}>
                  {reel.nummer} — INSTAGRAM REEL
                </div>
                <h3 className={styles.reelTittel}>{reel.tittel}</h3>
                <p className={styles.reelBeskrivelse}>{reel.beskrivelse}</p>
              </div>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}

export default ShrDesignbyra;
