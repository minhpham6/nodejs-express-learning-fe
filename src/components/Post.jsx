import { Link } from "react-router";
import PostContent from "./PostContent.jsx";
import styles from "./Post.module.css";

function Post({ post, isOwner, busy, onEdit, onDelete }) {
  return (
    <article className="card">
      <PostContent post={post} />
      <footer className={styles.actions}>
        <Link to={`/posts/${post._id}`} className={styles.view}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 12Q12 -4 22 12Q12 28 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          View
        </Link>
        {isOwner && (
          <>
            <button disabled={busy} onClick={() => onEdit(post)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4" />
              </svg>
              Edit
            </button>
            <button
              disabled={busy}
              className={styles.delete}
              onClick={() => onDelete(post._id)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
              </svg>
              Delete
            </button>
          </>
        )}
      </footer>
    </article>
  );
}

export default Post;
