import { useState, useEffect } from "react";
import styles from "./Blog.module.css";

function Comments({ postId }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState({
        author_name: '',
        author_email: '',
        content: ''
    });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Hent kommentarer fra WordPress
        fetch(`https://blog.ceciliemmonsen.no/wp-json/wp/v2/comments?post=${postId}`)
            .then(response => response.json())
            .then(data => {
                setComments(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching comments:', error);
                setLoading(false);
            });
    }, [postId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage('');

        try {
            const response = await fetch('https://blog.ceciliemmonsen.no/wp-json/wp/v2/comments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    post: postId,
                    author_name: newComment.author_name,
                    author_email: newComment.author_email,
                    content: newComment.content
                })
            });

            if (response.ok) {
                const comment = await response.json();
                setComments([...comments, comment]);
                setNewComment({ author_name: '', author_email: '', content: '' });
                setMessage('Kommentar sendt! Den vil vises etter godkjenning.');
            } else {
                setMessage('Kunne ikke sende kommentar. Prøv igjen.');
            }
        } catch (error) {
            console.error('Error posting comment:', error);
            setMessage('Kunne ikke sende kommentar. Prøv igjen.');
        }

        setSubmitting(false);
    };

    return (
        <div className={styles.commentsSection}>
            <h3 className={styles.commentsTitle}>Kommentarer ({comments.length})</h3>

            {/* Vis eksisterende kommentarer */}
            <div className={styles.commentsList}>
                {loading && <p>Laster kommentarer...</p>}
                
                {!loading && comments.length === 0 && (
                    <p className={styles.noComments}>Ingen kommentarer ennå. Vær den første til å kommentere!</p>
                )}

                {comments.map(comment => (
                    <div key={comment.id} className={styles.comment}>
                        <div className={styles.commentHeader}>
                            <strong>{comment.author_name}</strong>
                            <span className={styles.commentDate}>
                                {new Date(comment.date).toLocaleDateString('nb-NO', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </span>
                        </div>
                        <div 
                            className={styles.commentContent}
                            dangerouslySetInnerHTML={{ __html: comment.content.rendered }}
                        />
                    </div>
                ))}
            </div>

            {/* Kommentarskjema */}
            <div className={styles.commentForm}>
                <h4>Legg igjen en kommentar</h4>
                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label htmlFor="author_name">Navn *</label>
                        <input
                            type="text"
                            id="author_name"
                            value={newComment.author_name}
                            onChange={(e) => setNewComment({...newComment, author_name: e.target.value})}
                            required
                            disabled={submitting}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="author_email">E-post *</label>
                        <input
                            type="email"
                            id="author_email"
                            value={newComment.author_email}
                            onChange={(e) => setNewComment({...newComment, author_email: e.target.value})}
                            required
                            disabled={submitting}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="content">Kommentar *</label>
                        <textarea
                            id="content"
                            rows="5"
                            value={newComment.content}
                            onChange={(e) => setNewComment({...newComment, content: e.target.value})}
                            required
                            disabled={submitting}
                        />
                    </div>

                    <button type="submit" disabled={submitting} className={styles.submitButton}>
                        {submitting ? 'Sender...' : 'Send kommentar'}
                    </button>

                    {message && <p className={styles.message}>{message}</p>}
                </form>
            </div>
        </div>
    );
}

export default Comments;
