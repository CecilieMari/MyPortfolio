import styles from "./Web.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

function StenematGlede() {
  const reels = [
    {
      nummer: "01",
      tittel: "Villmatkurs",
      beskrivelse: "En kveld ute i naturen — bær, urter og ville råvarer fra skogen rundt Bergen. Filmen fanger stemningen og inviterer til å oppleve det selv.",
      url: "https://www.instagram.com/reel/DYEhAkaIySc/",
      video: "/image/VID_20260514_115818_414_bsl.mp4",
    },
    {
      nummer: "02",
      tittel: "Pastakurs",
      beskrivelse: "Håndlaget pasta fra grunnen av, italiensk matkultur med norske råvarer. En varm og appetittvekkende film for et av Stene Matgledes mest populære kurs.",
      url: "https://www.instagram.com/reel/DYWOqMAIYlZ/",
      video: "/image/VID_20260614_062751_489_bsl.mp4",
    },
  ];

  return (
    <div className={styles.webContainer}>
      <div className={`container-fluid ${styles.contentWrap}`}>

        {/* ===== HEADER ===== */}
        <section className={styles.intro}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>02 · Foto &amp; Film</p>
          <h1 className={styles.introTitle}>Stene Matglede</h1>
          <p className={styles.introText}>
            To SoMe-filmer laget for Instagram — ett for Villmatkurs og ett
            for Pastakurs. Kort, varm og appetittvekkende storytelling for en av
            Bergens mest engasjerte matentusiaster.
          </p>
          <div className={styles.linkRow} style={{ marginTop: "20px" }}>
            <a
              href="https://www.stenematglede.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.linkBtn} ${styles.mono}`}
            >
              stenematglede.com <span className={styles.arrow}>→</span>
            </a>
          </div>
          <div className={styles.teknologiList}>
            {["Video", "Redigering", "Storytelling", "Instagram", "SoMe"].map((tek) => (
              <span key={tek} className={`${styles.teknologiTag} ${styles.mono}`}>{tek}</span>
            ))}
          </div>
        </section>

        {/* ===== OM KUNDEN ===== */}
        <section className={styles.clientSection}>
          <div className={styles.clientInfo}>
            <p className={`${styles.sectionLabel} ${styles.mono}`}>Om kunden</p>
            <h2 className={styles.clientTitle}>Anne Lill Stene</h2>
            <p className={styles.clientText}>
              Kokk med fagbrev, mesterbrev og fagteknikar i lokal matkultur —
              og en ekte matentusiast med hjerte for kortreiste råvarer, sesong
              og det å formidle matglede. Siden 2013 har hun bygget opp Stene
              Matglede i Bergen med catering, matkurs og lunsj på hjul.
            </p>
          </div>
        </section>

        {/* ===== TO REELS — SPLIT LAYOUT ===== */}
        <section className={styles.reelsSection}>
          {reels.map((reel, index) => (
            <div
              key={reel.nummer}
              className={`${styles.reelSplit} ${index % 2 !== 0 ? styles.reelSplitReverse : ""}`}
            >
              {/* Video i viewfinder */}
              <div className={styles.reelVideoFrame}>
                <span className={`${styles.corner} ${styles.cornerTl}`}></span>
                <span className={`${styles.corner} ${styles.cornerTr}`}></span>
                <span className={`${styles.corner} ${styles.cornerBl}`}></span>
                <span className={`${styles.corner} ${styles.cornerBr}`}></span>
                <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
                  <span className={styles.recDot}></span>STENE MATGLEDE
                </div>
                <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
                  {reel.nummer}/02
                </div>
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
              </div>

              {/* Tekst */}
              <div className={styles.reelText}>
                <div className={`${styles.prosjektNummer} ${styles.mono}`}>
                  {reel.nummer} — INSTAGRAM REEL
                </div>
                <h3 className={styles.reelTittel}>{reel.tittel}</h3>
                <p className={styles.reelBeskrivelse}>{reel.beskrivelse}</p>
                <a
                 href={reel.url}
  target="_blank"
  rel="noopener noreferrer"
  className={`${styles.linkBtn} ${styles.mono}`}
>
  Se på Instagram <span className={styles.arrow}>→</span>
</a>
              </div>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}

export default StenematGlede;
