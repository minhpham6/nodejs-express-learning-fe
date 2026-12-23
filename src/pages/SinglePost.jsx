import { useParams, Link } from "react-router";
import PostContent from "../components/PostContent.jsx";
import styles from "./SinglePost.module.css";

function SinglePost({ posts }) {
  const { postId } = useParams();
  const post = posts.find((post) => String(post.id) === postId);

  return (
    <main className={styles.page}>
      <Link to="/" className={styles.back}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 12H3m8-8-8 8 8 8" />
        </svg>
        Back to feed
      </Link>
      {post ? (
        <article className="card">
          <PostContent post={post} />
        </article>
      ) : (
        <p className="card">Post not found!</p>
      )}
    </main>
  );
}

export default SinglePost;
