import styles from "./home.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

function Home() {
  return (
    <>
      <Helmet>
        <title>Cecilie Mari's – Frontend-utvikler & Webdesigner i Vestland</title>
        <meta name="description" content="Jeg er Cecilie Monsen, frontend-utvikler og webdesigner med base i Vestland. Se min portfolio og ta kontakt for moderne, brukervennlig webutvikling." />
        <meta property="og:title" content="Cecilie Mari's – Frontend-utvikler & Webdesigner" />
        <meta property="og:description" content="Frontend-utvikler og webdesigner med base i Vestland." />
      </Helmet>
      <div className={styles.homeContainer}>

        {/* ===== VIDEO HERO MED VIEWFINDER ===== */}
        <section className={styles.heroFrame}>
          <video
            className={styles.fullWidthVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src="/video/may-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className={styles.vignette}></div>

          <span className={`${styles.corner} ${styles.cornerTl}`}></span>
          <span className={`${styles.corner} ${styles.cornerTr}`}></span>
          <span className={`${styles.corner} ${styles.cornerBl}`}></span>
          <span className={`${styles.corner} ${styles.cornerBr}`}></span>

          <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
            <span className={styles.recDot}></span>REC · BERGEN, NO
          </div>
          <div className={`${styles.exif} ${styles.exifTopRight} ${styles.mono}`}>
            24FPS · MAI
          </div>

          <div className={styles.heroOverlayText}>
            <h1 className={styles.heroTitle}>Nettsider og innhold

<br />som jobber for bedriften din.</h1>
          </div>

          <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
            CUT 01/03
          </div>
        </section>

        {/* Presentasjonstekst under video */}
        <section className={styles.heroTextSection}>
          <div className={`container-fluid ${styles.contentWrap}`}>
            <div className="row">
              <div className="col-md-12 text-center">
                <p className={`${styles.sectionLabel} ${styles.mono}`}>Frontend-utvikler &amp; Webdesigner</p>
                <p className={styles.heroDescription}>
                  Jeg skaper moderne, brukervennlige nettsider — og fanger
                  bilder og film med samme blikk for lys og stemning.
                </p>
                <div className={styles.heroCta}>
                  <Link to="/kontakt" className={`${styles.btn} ${styles.btnPrimary}`}>
                    Book en uforpliktende samtale
                  </Link>
                  <Link to="/prosjekter" className={`${styles.btn} ${styles.btnSecondary}`}>
                    Se arbeid
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sosiale lenker */}
        <section className={styles.introSection}>
          <div className={`container-fluid ${styles.contentWrap}`}>
            <div className="row">
              <div className={styles.sosialLinks}>
                <a
                  href="https://www.linkedin.com/in/cecilie-monsen-b471662b7"
                  className={styles.socialLink}
                >
                  <img src="/image/linkedin-icon.png" alt="LinkedIn" />
                </a>
                <a
                  href="https://www.instagram.com/ceciliemarim/"
                  className={styles.socialLink}
                >
                  <img src="/image/instagram-icon.png" alt="Instagram" />
                </a>
                <a
                  href="mailto:ceciliemarimonse@gmail.com?subject=Henvendelse fra portfolio&body=Hei Cecilie,"
                  className={styles.socialLink}
                >
                  <img src="/image/email-icon.png" alt="Email" />
                </a>
              </div>
            </div>
          </div>
        </section>

               {/* ===== TRE MÅTER Å JOBBE SAMMEN ===== */}
        <section className={styles.infoSection}>
          <div className={`container-fluid ${styles.contentWrap}`}>
            <p className={`${styles.sectionLabel} ${styles.mono}`}>Hva kan jeg hjelpe med</p>
            <h2 className={styles.servicesTitle}>Tre måter å jobbe sammen</h2>

            <div className={styles.paths}>
              <div className={styles.path}>
                <div className={`${styles.pathTag} ${styles.mono}`}>01 · NETTSIDE</div>
                <h3 className={styles.pathTitle}>En nettside som jobber for deg</h3>
                <p className={styles.pathText}>
                  Skreddersydde, responsive nettsider i WordPress eller fra grunnen —
                  bygget for å se bra ut og faktisk konvertere besøkende til kunder.
                </p>
                <ul className={styles.pathList}>
                  <li>
                    <span>Design &amp; struktur</span>
                    <span className={styles.mono}>SKREDDERSYDD</span>
                  </li>
                  <li>
                    <span>Bygget i WordPress eller kode</span>
                    <span className={styles.mono}>FLEKSIBELT</span>
                  </li>
                  <li>
                    <span>Optimalisert for mobil &amp; SEO</span>
                    <span className={styles.mono}>INKLUDERT</span>
                  </li>
                </ul>
                 <Link to="/kontakt" className={`${styles.btn} ${styles.btnSecondary}`}>
                   Book en samtale
                </Link>
              </div>

              <div className={styles.path}>
                <div className={`${styles.pathTag} ${styles.mono}`}>02 · VEDLIKEHOLD</div>
                <h3 className={styles.pathTitle}>Allerede en nettside? Den trenger ikke bygges på nytt</h3>
                <p className={styles.pathText}>
                  Mange trenger bare litt hjelp innimellom — nye bilder, oppdatert
                  tekst, ny side eller en generell opprydding. Jeg hjelper med
                  løpende oppdateringer på eksisterende nettsider.
                </p>
                <ul className={styles.pathList}>
                  <li>
                    <span>Nye sider, tekst &amp; bilder</span>
                    <span className={styles.mono}>LØPENDE</span>
                  </li>
                  <li>
                    <span>Justeringer av layout &amp; design</span>
                    <span className={styles.mono}>SMÅ/STORE</span>
                  </li>
                  <li>
                    <span>Opprydding &amp; forbedringer</span>
                    <span className={styles.mono}>FAST/TIME</span>
                  </li>
                </ul>
                <Link to="/kontakt" className={`${styles.btn} ${styles.btnSecondary}`}>
                  Få hjelp til din side
                </Link>
              </div>

              <div className={styles.path}>
                <div className={`${styles.pathTag} ${styles.mono}`}>03 · FOTO &amp; FILM</div>
                <h3 className={styles.pathTitle}>Innhold som får merkevaren til å skinne</h3>
                <p className={styles.pathText}>
                  Produktbilder, merkevarefilm og innhold til sosiale medier — fanget
                  med samme følelse for lys og stemning som du ser i mitt eget arbeid.
                </p>
                <ul className={styles.pathList}>
                  <li>
                    <span>Produkt- &amp; merkevarefoto</span>
                    <span className={styles.mono}>STUDIO/UTE</span>
                  </li>
                  <li>
                    <span>Kort film til nett &amp; sosiale medier</span>
                    <span className={styles.mono}>15–60S</span>
                  </li>
                  <li>
                    <span>Redigering &amp; levering</span>
                    <span className={styles.mono}>INKLUDERT</span>
                  </li>
                </ul>
                <Link to="/photo/vietnambilder" className={`${styles.btn} ${styles.btnSecondary}`}>
                  Se portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* ===== SLIK JOBBER VI ===== */}
<section className={styles.processSection}>
  <div className={`container-fluid ${styles.contentWrap}`}>
    <p className={`${styles.sectionLabel} ${styles.mono}`}>Slik jobber vi</p>
    <h2 className={styles.servicesTitle}>Fra idé til ferdig levering</h2>

    <div className={styles.roll}>
      <div className={styles.frame}>
        <div className={`${styles.frameNumber} ${styles.mono}`}>01 — Idé</div>
        <h3 className={styles.frameTitle}>En uforpliktende samtale</h3>
        <p className={styles.frameText}>
          Vi snakker om hva du trenger, hvem du er, og hva nettsiden eller
          innholdet skal oppnå.
        </p>
      </div>
      <div className={styles.frame}>
        <div className={`${styles.frameNumber} ${styles.mono}`}>02 — Design</div>
        <h3 className={styles.frameTitle}>Forslag &amp; tilbakemelding</h3>
        <p className={styles.frameText}>
          Jeg lager et design eller en plan for opptak, og vi justerer sammen
          til det føles riktig.
        </p>
      </div>
      <div className={styles.frame}>
        <div className={`${styles.frameNumber} ${styles.mono}`}>03 — Levering</div>
        <h3 className={styles.frameTitle}>Ferdig &amp; klart til bruk</h3>
        <p className={styles.frameText}>
          Du får en nettside du kan eie selv, eller innhold klart til å
          publiseres — med kort opplæring om ønskelig.
        </p>
      </div>
    </div>
  </div>
</section>

{/* ===== TILBAKEMELDINGER ===== 
<section className={styles.testimonialSection}>
  <div className={`container-fluid ${styles.contentWrap}`}>
    <p className={`${styles.sectionLabel} ${styles.mono}`}>Hva kundene sier</p>
    <h2 className={styles.servicesTitle}>Tilbakemeldinger fra samarbeid</h2>

    <div className={styles.testimonials}>
      <div className={styles.testimonial}>
        <div className={`${styles.frameTag} ${styles.mono}`}>01</div>
        <p className={styles.quote}>
          «Cecilie forsto hva vi ønsket nesten før vi hadde sagt det selv.
          Nettsiden ble akkurat den følelsen vi var ute etter.»
        </p>
        <div className={`${styles.who} ${styles.mono}`}>— KUNDENAVN, BEDRIFT</div>
      </div>

      <div className={`${styles.testimonial} ${styles.placeholder}`}>
        <div className={`${styles.frameTag} ${styles.mono}`}>02</div>
        <p className={styles.quote}>
          «Plass til din neste tilbakemelding — spør en tidligere kunde om en
          kort setning om samarbeidet.»
        </p>
        <div className={`${styles.who} ${styles.mono}`}>— LEGG TIL SITAT</div>
      </div>
    </div>
  </div>
</section> */}


                {/* Bilde med tekst seksjon */}
        <section className={styles.imageTextSection}>
          <div className={`container-fluid ${styles.contentWrap}`}>
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className={styles.photoFrame}>
                  <span className={`${styles.corner} ${styles.cornerTl}`}></span>
                  <span className={`${styles.corner} ${styles.cornerBr}`}></span>
                  <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>35MM · F/2.8</div>
                  <img
                    src="/image/vietnam/001-vietnam.jpg"
                    alt="Kontor med mange papirer og mapper og en sykkel foran"
                    className={`img-fluid ${styles.portfolioImage}`}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className={styles.textContainer}>
                  <p className={`${styles.sectionLabel} ${styles.mono}`}>Bak kamera &amp; koden</p>
                  <h3 className={styles.textTitle}>
                    Alt starter med en idé.
                  </h3>
                  <p className={styles.textContent}>
                    Jeg liker å utforske hvordan en idé kan vokse til noe visuelt
                    og meningsfullt — gjennom lys, farger, form og kode. For meg
                    handler det om å kombinere det estetiske med det
                    funksjonelle, og skape noe som både inspirerer og føles ekte.
                  </p>
                  <p className={styles.textContent}>
                    Basert i Bergen, med utdanning innen front-end og en
                    lidenskap for foto og film.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>


      </div>
    </>
  );
}
export default Home;
