import Style from "./Aboutme.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Helmet } from 'react-helmet-async';
import { Link } from "react-router-dom";

function Aboutme() {
  return (
    <>
      <Helmet>
        <title>Om Meg – Cecilie Monsen | Frontend-utvikler & Webdesigner</title>
        <meta name="description" content="Lær mer om Cecilie Monsen, en kreativ frontend-utvikler og webdesigner med lidenskap for design, utvikling og visuell historiefortelling." />
        <meta property="og:title" content="Om Meg – Cecilie Monsen" />
        <meta property="og:description" content="En kreativ sjel med lidenskap for design, utvikling og visuell historiefortelling." />
      </Helmet>
      <div className={Style.aboutmeContainer}>
        <div className={`container-fluid ${Style.contentWrap}`}>

          {/* ===== INTRO MED BILDE ===== */}
          <section className={Style.intro}>
            <div>
              <p className={`${Style.sectionLabel} ${Style.mono}`}>Om meg</p>
              <h1 className={Style.introTitle}>Fra håndverk<br />til frontend.</h1>
              <p className={Style.introText}>
                En kreativ sjel med lidenskap for design, utvikling og visuell
                historiefortelling. Utforsk min reise fra grafisk design og
                håndverk til frontend-utvikling.
              </p>
            </div>
            <div className={Style.portraitFrame}>
              <span className={`${Style.corner} ${Style.cornerTl}`}></span>
              <span className={`${Style.corner} ${Style.cornerTr}`}></span>
              <span className={`${Style.corner} ${Style.cornerBl}`}></span>
              <span className={`${Style.corner} ${Style.cornerBr}`}></span>
              <div className={`${Style.exif} ${Style.exifTopLeft} ${Style.mono}`}>
                <span className={Style.recDot}></span>BERGEN, NO
              </div>
              <div className={`${Style.exif} ${Style.exifBottomRight} ${Style.mono}`}>
                35MM · F/1.8
              </div>
              <img
                src="/image/_MG_5613.jpg"
                alt="Speilbilde av en person og kamera i et vindu"
                className={Style.portraitImg}
                loading="lazy"
              />
            </div>
          </section>

          {/* ===== TRE FERDIGHETER ===== */}
          <section className={Style.skillsSection}>
            <div className={Style.roll}>
              <div className={Style.frame}>
                <div className={`${Style.frameNumber} ${Style.mono}`}>01 — Håndverk</div>
                <h3 className={Style.frameTitle}>Skredder &amp; grafisk design</h3>
                <p className={Style.frameText}>
                  Fagbrev som skredder og årsstudium i grafisk design lærte meg
                  presisjon — at detaljer og struktur er det som skiller "ok" fra "riktig".
                </p>
                <p className={Style.frameMeans}>
                  For deg betyr det: <span>nøyaktig håndverk, ingen slurv i detaljene.</span>
                </p>
              </div>
              <div className={Style.frame}>
                <div className={`${Style.frameNumber} ${Style.mono}`}>02 — Design</div>
                <h3 className={Style.frameTitle}>Designhøyskole, Danmark</h3>
                <p className={Style.frameText}>
                  Ett år med fordypning i designprosess og konseptutvikling —
                  fra idé og skisse til ferdig resultat, med fokus på følelsen et uttrykk gir.
                </p>
                <p className={Style.frameMeans}>
                  For deg betyr det: <span>et helhetlig design som føles som merkevaren din.</span>
                </p>
              </div>
              <div className={Style.frame}>
                <div className={`${Style.frameNumber} ${Style.mono}`}>03 — Frontend</div>
                <h3 className={Style.frameTitle}>Frontend-utvikling</h3>
                <p className={Style.frameText}>
                  Den tekniske kompetansen som setter alt sammen — rene,
                  funksjonelle nettsider som faktisk fungerer like bra som de ser ut.
                </p>
                <p className={Style.frameMeans}>
                  For deg betyr det: <span>en nettside som er pen og fungerer i praksis.</span>
                </p>
              </div>
            </div>
          </section>

          {/* ===== FOTOGRAFI OG INSPIRASJON ===== */}
          <section className={Style.split}>
            <div className={Style.mediaFrame}>
              <span className={`${Style.corner} ${Style.cornerTl}`}></span>
              <span className={`${Style.corner} ${Style.cornerBr}`}></span>
              <div className={`${Style.exif} ${Style.exifTopLeft} ${Style.mono}`}>
                <span className={Style.recDot}></span>NATUR · VIDEO
              </div>
              <video
                className={Style.mediaContent}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src="/video/soppvideo.mp4" type="video/mp4" />
              </video>
            </div>
            <div className={Style.splitText}>
              <p className={`${Style.sectionLabel} ${Style.mono}`}>Bak kamera</p>
              <h2 className={Style.splitTitle}>Fotografi &amp; inspirasjon</h2>
              <p className={Style.splitBody}>
                Utenfor design og kode finner jeg stor glede i fotografering og
                det å fange øyeblikk fra hverdagen. Jeg elsker å utforske
                naturens skiftende årstider, og hvordan lys, stemning og
                detaljer kan fortelle små historier.
              </p>
              <p className={Style.splitBody}>
                Ofte deler jeg bilder og korte videoer fra hverdagen eller reiser
                på Instagram — som en måte å kombinere min interesse for visuell
                historiefortelling og kreativ utforskning.
              </p>
            </div>
          </section>

          {/* ===== DESIGN OG UTVIKLING ===== */}
          <section className={`${Style.split} ${Style.splitReverse}`}>
            <div className={Style.splitText}>
              <p className={`${Style.sectionLabel} ${Style.mono}`}>Bakgrunn</p>
              <h2 className={Style.splitTitle}>Design &amp; utvikling</h2>
              <p className={Style.splitBody}>
                Jeg har gått ett år ved Den Skandinaviske Designhøyskole i
                Danmark, hvor jeg fordypet meg i designprosesser og
                konseptutvikling. Der lærte jeg hvordan man tenker helhetlig om
                design — fra idé og skisse til ferdig resultat.
              </p>
              <p className={Style.splitBody}>
                I dag kombinerer jeg den erfaringen med min tekniske kompetanse
                som frontend-utvikler, og jobber med å skape rene, funksjonelle
                og estetiske brukeropplevelser.
              </p>
            </div>
            <div className={Style.mediaFrame}>
              <span className={`${Style.corner} ${Style.cornerTl}`}></span>
              <span className={`${Style.corner} ${Style.cornerBr}`}></span>
              <div className={`${Style.exif} ${Style.exifTopLeft} ${Style.mono}`}>
                PORTRETT · 2024
              </div>
           <img
  src="/image/_MG_6357 (1).CR2.jpg"  // ← oppdater til riktig filnavn
  alt="Portrett av Cecilie Mari Monsen"
  className={Style.mediaContent}
  loading="lazy"
/>
            </div>
          </section>

          {/* ===== VIETNAM + CTA ===== */}
          <section className={Style.split}>
            <div className={Style.mediaFrame}>
              <span className={`${Style.corner} ${Style.cornerTl}`}></span>
              <span className={`${Style.corner} ${Style.cornerBr}`}></span>
              <div className={`${Style.exif} ${Style.exifTopLeft} ${Style.mono}`}>
                VIETNAM · 2020
              </div>
              <img
                src="/image/07.jpg"
                alt="To jenter som kjører motorsykkel gjennom Vietnam"
                className={Style.mediaContent}
                loading="lazy"
              />
            </div>
            <div className={Style.splitText}>
              <p className={`${Style.sectionLabel} ${Style.mono}`}>Tilgjengelig for nye prosjekter</p>
              <h2 className={Style.splitTitle}>La oss jobbe sammen</h2>
              <p className={Style.splitBody}>
                Har du et prosjekt du tror jeg kan passe til — enten det er en
                ny nettside, oppdatering av en eksisterende, eller foto og film
                til merkevaren din — så ta gjerne kontakt.
              </p>
              <div className={Style.ctaRow}>
                <Link to="/kontakt" className={`${Style.btn} ${Style.btnPrimary} ${Style.mono}`}>
                  Ta kontakt
                </Link>
                <a
                  href="https://www.instagram.com/ceciliemarim/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${Style.btn} ${Style.btnSecondary} ${Style.mono}`}
                >
                  Instagram
                </a>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
export default Aboutme;
