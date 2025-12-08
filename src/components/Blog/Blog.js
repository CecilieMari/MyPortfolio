//blogg side om hva jeg jobber med og prosjekter lite mini innblikk
import React from "react";
import styles from "./Blog.module.css";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Blog() {
    return (
        <div className={styles.blogContainer}>
            {/* Header med samme stil som andre sider */}
            <div className="magazine-header py-4 mb-4">
                <h2
                    className="display-4 fw-light mb-3 lh-sm magazine-title">
                    Blogg</h2>
                <p className="lead text-muted">Her deler jeg hva jeg jobber med og prosjekter jeg er engasjert i.</p>
                <hr className="my-4" style={{ borderTop: "2px solid #222", width: "80px", marginLeft: "0" }} />
            </div>
            {/* Blogginnlegg seksjon */}
            <section className={styles.blogSection}>
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className={styles.blogPost}>
                                <h3 className={styles.blogPostTitle}>Prosjekt: Personlig Portfolio</h3>
                                <p className={styles.blogPostDate}>Publisert: 15. Juni 2024</p>
                                <p className={styles.blogPostExcerpt}>
                                    Jeg har nylig fullført utviklingen av min personlige portfolio ved hjelp av React og Bootstrap. Dette prosjektet har gitt meg muligheten til å vise frem mine ferdigheter innen frontend-utvikling og webdesign. I denne bloggen vil jeg dele noen av utfordringene jeg møtte underveis og hvordan jeg løste dem.
                                </p>
                                <Link to="/blog/personal-portfolio" className={styles.readMoreLink}>
                                    Les mer →
                                </Link>
                            </div>
                            <div className={styles.blogPost}>
                                <h3 className={styles.blogPostTitle}>Fotografering: Fanget Øyeblikk</h3>
                                <p className={styles.blogPostDate}>Publisert: 1. Juni 2024</p>
                                <p className={styles.blogPostExcerpt}>
                                    Fotografering har alltid vært en lidenskap for meg. I mitt siste prosjekt tok jeg turen til Vietnam for å fange de unike øyeblikkene og stemningene i landet. I dette innlegget deler jeg noen av mine favorittbilder og historiene bak dem.
                                </p>
                                <Link to="/blog/photography-vietnam" className={styles.readMoreLink}>
                                    Les mer →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Blog;