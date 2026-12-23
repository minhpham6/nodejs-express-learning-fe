import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import PostContent from "../components/PostContent.jsx";
import styles from "./SinglePost.module.css";

function SinglePost() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3000/feed/post/${postId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch post.");
        }

        return res.json();
      })
      .then((data) => {
        setPost(data.post);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setIsLoading(false);
      });
  }, [postId]);

  if (isLoading) {
    return <p>Loading...</p>;
  }
  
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
