import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./Blog.module.css";
import "./wordpress-gallery.css";
import "bootstrap/dist/css/bootstrap.min.css";

function BlogPost() {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const cleanWordPressContent = (html) => {
        if (!html) return '';
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        const figures = tempDiv.querySelectorAll('figure');
        figures.forEach(fig => fig.removeAttribute('style'));
        const images = tempDiv.querySelectorAll('img');
        images.forEach(img => {
            img.removeAttribute('style');
            img.removeAttribute('srcset');
            img.removeAttribute('sizes');
        });
        return tempDiv.innerHTML;
    };

    useEffect(() => {
        const WORDPRESS_API_URL = `https://blog.ceciliemmonsen.no/wp-json/wp/v2/posts?slug=${slug}&_embed`;
        fetch(WORDPRESS_API_URL)
            .then(response => {
                if (!response.ok) throw new Error('Kunne ikke hente blogginnlegg');
                return response.json();
            })
            .then(data => {
                if (data.length > 0) setPost(data[0]);
                else setError('Blogginnlegget finnes ikke');
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching post:', error);
                setError(error.message);
                setLoading(false);
            });
    }, [slug]);

    if (loading) {
        return (
            <div className={styles.blogContainer}>
                <div className={`container-fluid ${styles.contentWrap}`}>
                    <p className={`${styles.loading} ${styles.mono}`}>Laster innlegg...</p>
                </div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className={styles.blogContainer}>
                <div className={`container-fluid ${styles.contentWrap}`}>
                    <div className={styles.error}>
                        <p>{error || 'Blogginnlegget finnes ikke'}</p>
                        <Link to="/blog" className={`${styles.backBtn} ${styles.mono}`}>
                            ← Bak kulissene
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.blogContainer}>
            <div className={`container-fluid ${styles.contentWrap}`}>

                {/* ===== TILBAKE-KNAPP ===== */}
                <Link to="/blog" className={`${styles.backBtn} ${styles.mono}`}>
                    ← Bak kulissene
                </Link>

                <article className={styles.blogPostFull}>

                    {/* ===== HEADER ===== */}
                    <header className={styles.postHeader}>
                        <div className={`${styles.postMeta} ${styles.mono}`}>
                            <span className={styles.recDot}></span>
                            {new Date(post.date).toLocaleDateString('nb-NO', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </div>
                        <h1
                            className={styles.blogPostTitleFull}
                            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                        />
                    </header>

                    

                    {/* ===== INNHOLD ===== */}
                    <div
                        className={styles.blogPostContent}
                        dangerouslySetInnerHTML={{ __html: cleanWordPressContent(post.content.rendered) }}
                    />

                    {/* ===== FOOTER ===== */}
                    <footer className={styles.postFooter}>
                        <Link to="/blog" className={`${styles.backBtn} ${styles.mono}`}>
                            ← Alle innlegg
                        </Link>
                    </footer>

                </article>
            </div>
        </div>
    );
}

export default BlogPost;
