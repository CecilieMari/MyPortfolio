import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import "./masonry.css";
import { vietnamimage } from "../img/vietnam.image.js";
import { Helmet } from 'react-helmet-async';
import styles from "./Photo.module.css";

export default function VietnamBilder() {
  const [active, setActive] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);
  const open = (i) => setActive(i);
  const close = () => setActive(null);
  const next = () => setActive((i) => (i + 1) % vietnamimage.length);
  const prev = () =>
    setActive((i) => (i - 1 + vietnamimage.length) % vietnamimage.length);
  const loadMore = () => setVisibleCount((prev) => prev + 12);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.04 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.28 } },
  };

  const visibleImages = vietnamimage.filter((_, i) => i < visibleCount);

  return (
    <>
      <Helmet>
        <title>Vietnam Foto – Ho Chi Minh-byen 2020 | Cecilie Monsen</title>
        <meta name="description" content="Fotogalleri fra Ho Chi Minh-byen, Vietnam 2020. En visuell reise gjennom byens kontraster, kultur og hverdagsliv." />
        <meta property="og:title" content="Vietnam Foto – Ho Chi Minh-byen 2020" />
        <meta property="og:description" content="Utforsk bilder fra Ho Chi Minh-byen, der gamle Vietnam smelter sammen med moderne gater." />
      </Helmet>
      <div className="container py-4">

        {/* ===== HEADER ===== */}
        <section className={styles.intro}>
          <p className={`${styles.sectionLabel} ${styles.mono}`}>Foto · Reise · 2020</p>
          <h1 className={styles.introTitle}>Ho Chi Minh-byen,<br />2020.</h1>
          <p className={styles.introText}>
            I januar 2020 tilbrakte jeg tre uker alene i Ho Chi Minh-byen. Det
            var en by full av liv — der spor av det gamle Vietnam smelter sammen
            med rytmen fra moderne gater, lys og arkitektur. Hver dag bød på noe
            nytt: skjulte smug, lokale markeder, utsikter fra takterrasser og
            stille øyeblikk av refleksjon midt i kaoset.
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
            const originalIndex = vietnamimage.indexOf(img);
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
        {visibleCount < vietnamimage.length && (
          <div className="text-center my-5">
            <button
              onClick={loadMore}
              className={`${styles.loadMoreBtn} ${styles.mono}`}
            >
              Last mer ({vietnamimage.length - visibleCount} gjenstår)
            </button>
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {active !== null && vietnamimage[active] && (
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
                  src={vietnamimage[active].src}
                  alt={vietnamimage[active].alt}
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
