import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "./masonry.css";
import { høstTurImages } from "../img/høstTur.image.js";
import { Helmet } from 'react-helmet-async';
import styles from "./Photo.module.css";

export default function HøstTur() {
  const [active, setActive] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);
  const open = (i) => setActive(i);
  const close = () => setActive(null);
  const next = () => setActive((i) => (i + 1) % høstTurImages.length);
  const prev = () =>
    setActive((i) => (i - 1 + høstTurImages.length) % høstTurImages.length);
  const loadMore = () => setVisibleCount((prev) => prev + 12);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.28 } },
  };

  const visibleImages = høstTurImages.filter((_, i) => i < visibleCount);

  return (
    <>
      <Helmet>
        <title>Høst Tur Foto | Cecilie Monsen Fotografi</title>
        <meta name="description" content="Fotogalleri fra høstens stemning. En stille utforskning av naturen, lys og årstidens farger." />
        <meta property="og:title" content="Høst Tur Foto" />
        <meta property="og:description" content="En stille utforskning av naturen og høstens stemning." />
      </Helmet>
      <div className="container py-4">

        {/* ===== HEADER ===== */}
        <section className={styles.intro}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>Foto · Natur</p>
          <h1 className={styles.introTitle}>Høst tur</h1>
          <p className={styles.introText}>
            Denne serien er en stille utforskning av naturen og årstidens
            stemning. Jeg har alltid elsket høsten — den dempede varmen,
            teksturene, luften som føles både rolig og levende. Hvert bilde,
            enten det er stillestående eller i bevegelse, fanger et flyktig
            øyeblikk: lys gjennom løv, pust i den kalde luften, et hint av
            forandring.
          </p>
          <hr className={styles.introRule} />
        </section>

        {/* Masonry gallery */}
        <motion.div
          className="masonry"
          variants={containerVariants}
          initial="hidden"
          animate="show"
          key={visibleCount}
        >
          {visibleImages.map((img, i) => {
            const originalIndex = høstTurImages.indexOf(img);
            return (
              <motion.figure
                key={originalIndex}
                className={`img-card ${
                  img.size ? `size-${img.size.toLowerCase()}` : ""
                }`}
                variants={itemVariants}
                whileTap={{ scale: 0.99 }}
                onClick={() => open(originalIndex)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
              </motion.figure>
            );
          })}
        </motion.div>

        {/* Last mer knapp */}
        {visibleCount < høstTurImages.length && (
          <div className="text-center my-5">
            <button
              onClick={loadMore}
              className={`${styles.loadMoreBtn} ${styles.mono}`}
            >
              Last mer ({høstTurImages.length - visibleCount} gjenstår)
            </button>
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {active !== null && høstTurImages[active] && (
            <motion.div
              className="lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            >
              <motion.div
                className="lightbox-content"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={høstTurImages[active].src}
                  alt={høstTurImages[active].alt}
                  className="modal-image"
                />
                <div className="lightbox-ui">
                  <button className={`${styles.lightboxBtn} ${styles.mono}`} onClick={prev}>‹</button>
                  <button className={`${styles.lightboxBtnOutline} ${styles.mono}`} onClick={close}>Lukk</button>
                  <button className={`${styles.lightboxBtn} ${styles.mono}`} onClick={next}>›</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
