import { api } from "../api.js";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import PostContent from "../components/PostContent.jsx";
import styles from "./SinglePost.module.css";

function SinglePost() {
  const { postId } = useParams();
  const [result, setResult] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    api("/feed/post/" + encodeURIComponent(postId), { signal })
      .then(({ post }) => {
        if (!signal.aborted) setResult({ postId, post });
      })
      .catch((error) => {
        if (!signal.aborted) setResult({ postId, error: error.message });
      });
    return () => controller.abort();
  }, [postId]);

  if (result?.postId !== postId)
    return <main role="status">Loading post...</main>;
  const { post, error } = result;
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
        <p role="alert" className="card">
          {error}
        </p>
      )}
    </main>
  );
}

export default SinglePost;
