import { useState, useEffect } from "react";
import styles from "./Blog.module.css";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Helmet } from 'react-helmet-async';

function Blog() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const WORDPRESS_API_URL = 'https://blog.ceciliemmonsen.no/wp-json/wp/v2/posts?_embed';
        
        fetch(WORDPRESS_API_URL)
            .then(response => {
                if (!response.ok) throw new Error('Kunne ikke hente blogginnlegg');
                return response.json();
            })
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching posts:', error);
                setError(error.message);
                setLoading(false);
            });
    }, []);

    return (
        <>
        <Helmet>
            <title>Bak Kulissene – Blog | Cecilie Monsen</title>
            <meta name="description" content="Følg med bak kulissene på fotoeksperimenter, webprosjekter og tanker rundt design og utvikling." />
            <meta property="og:title" content="Bak Kulissene – Blog" />
            <meta property="og:description" content="Innsikt i kreative prosesser, teknikker og prosjekter." />
        </Helmet>
        <div className={styles.blogContainer}>
          <div className={`container-fluid ${styles.contentWrap}`}>

            {/* ===== HEADER ===== */}
            <section className={styles.intro}>
              <p className={`${styles.sectionLabel} ${styles.mono}`}>Bak kulissene</p>
              <h1 className={styles.introTitle}>Tanker, eksperimenter<br />og prosesser.</h1>
              <p className={styles.introText}>
                Et sted hvor jeg deler det som skjer bak kulissene — fra små
                fotoeksperimenter og nye teknikker, til webprosjekter og tanker
                rundt design og utvikling.
              </p>
            </section>

            {/* ===== INNLEGG ===== */}
            <section className={styles.blogSection}>

              {loading && (
                <div className={styles.loading}>
                  <p className={styles.mono}>Laster innlegg...</p>
                </div>
              )}

              {error && (
                <div className={styles.error}>
                  <p>Kunne ikke laste blogginnlegg. Prøv igjen senere.</p>
                </div>
              )}

              {!loading && !error && posts.length === 0 && (
                <div className={styles.noPosts}>
                  <p>Ingen blogginnlegg ennå. Kom tilbake snart!</p>
                </div>
              )}

              {posts.map((post, index) => (
                <article key={post.id} className={styles.blogPost}>

                  {/* Bilde */}
                  {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                    <Link to={`/blog/${post.slug}`} className={styles.imageLink}>
                      <div className={styles.imageFrame}>
                        <span className={`${styles.corner} ${styles.cornerTl}`}></span>
                        <span className={`${styles.corner} ${styles.cornerBr}`}></span>
                        <div className={`${styles.exif} ${styles.exifTopLeft} ${styles.mono}`}>
                          <span className={styles.recDot}></span>
                          {new Date(post.date).toLocaleDateString('nb-NO', { month: 'short', year: 'numeric' }).toUpperCase()}
                        </div>
                        <div className={`${styles.exif} ${styles.exifBottomRight} ${styles.mono}`}>
                          {String(index + 1).padStart(2, '0')}/{String(posts.length).padStart(2, '0')}
                        </div>
                        <img
                          src={post._embedded['wp:featuredmedia'][0].source_url}
                          alt={post.title.rendered}
                          className={styles.blogPostImage}
                          loading="lazy"
                        />
                      </div>
                    </Link>
                  )}

                  {/* Tekst */}
                  <div className={styles.blogPostContent}>
                    <div className={`${styles.postMeta} ${styles.mono}`}>
                      {new Date(post.date).toLocaleDateString('nb-NO', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>

                    <h2
                      className={styles.blogPostTitle}
                      dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                    />

                    <div
                      className={styles.blogPostExcerpt}
                      dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                    />

                    <Link to={`/blog/${post.slug}`} className={`${styles.readMoreLink} ${styles.mono}`}>
                      Les mer <span className={styles.arrow}>→</span>
                    </Link>
                  </div>

                </article>
              ))}

            </section>
          </div>
        </div>
        </>
    );
}

export default Blog;
