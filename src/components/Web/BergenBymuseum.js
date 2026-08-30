import styles from "./Web.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

function BergenBymuseum() {
  const reel = {
    nummer: "01",
    tittel: "Gammeldagse leker på Torgallmenningen",
    beskrivelse:
      "Reel produsert for Bergen Bymuseum med fokus på stemning, historiefortelling og synlighet i sosiale medier.",
    video: null,
    url: "https://www.bymuseet.no/",
  };

  return (
    <div className={styles.webContainer}>
      <div className={`container-fluid ${styles.contentWrap}`}>
        <section className={styles.intro}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>04 · Foto &amp; Film</p>
          <h1 className={styles.introTitle}>Bergen Bymuseum</h1>
          <p className={styles.introText}>
            Innhold laget for Bergen Bymuseum. Målet var å formidle museumets uttrykk
            på en kort og engasjerende måte tilpasset Instagram Reels.
          </p>

          <div className={styles.teknologiList}>
            {["Reels", "Video", "Storytelling", "SoMe"].map((tek) => (
              <span key={tek} className={`${styles.teknologiTag} ${styles.mono}`}>
                {tek}
              </span>
            ))}
          </div>
        </section>

        <section className={styles.clientSection}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>Om kunden</p>
          <h2 className={styles.clientTitle}>Bergen Bymuseum</h2>
          <p className={styles.clientText}>
            Stiftelsen Bymuseet i Bergen forvalter ni museer innen kulturhistorie og arkeologi,
            og arbeider for å gjøre Bergens historie levende og tilgjengelig — for både lokale og tilreisende.
          </p>
        </section>

        <section className={styles.reelsSection}>
          <div className={styles.reelSplit}>
            <div className={styles.reelVideoFrame}>
              <span className={`${styles.corner} ${styles.cornerTl}`}></span>
              <span className={`${styles.corner} ${styles.cornerTr}`}></span>
              <span className={`${styles.corner} ${styles.cornerBl}`}></span>
              <span className={`${styles.corner} ${styles.cornerBr}`}></span>
              <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
                <span className={styles.recDot}></span>BERGEN BYMUSEUM
              </div>
              <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
                {reel.nummer}/01
              </div>

              {reel.video ? (
                <video className={styles.reelVideo} muted loop playsInline preload="metadata" controls>
                  <source src={reel.video} type="video/mp4" />
                </video>
              ) : (
                <div className={styles.reelPlaceholder}>
                  <span className={`${styles.mono} ${styles.reelMeta}`}>LEGG INN REEL-FIL</span>
                </div>
              )}
            </div>

            <div className={styles.reelText}>
              <div className={`${styles.prosjektNummer} ${styles.mono}`}>{reel.nummer} — INSTAGRAM REEL</div>
              <h3 className={styles.reelTittel}>{reel.tittel}</h3>
              <p className={styles.reelBeskrivelse}>{reel.beskrivelse}</p>
              <a href={reel.url} target="_blank" rel="noopener noreferrer" className={`${styles.linkBtn} ${styles.mono}`}>
                Se prosjekt <span className={styles.arrow}>→</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default BergenBymuseum;
