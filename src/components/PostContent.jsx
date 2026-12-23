import PostImage from "./PostImage.jsx";
import styles from "./PostContent.module.css";

function PostContent({ post }) {
  const name = post.creator?.name || post.author || "";
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const date = post.createdAt ? new Date(post.createdAt) : null;

  return (
    <div className={styles.body}>
      <header className={styles.author}>
        <span className={styles.avatar} aria-hidden="true">
          {initials}
        </span>
        <div>
          <strong>{name}</strong>
          {date && !Number.isNaN(date.getTime()) && (
            <time dateTime={date.toISOString()}>
              {date.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          )}
        </div>
      </header>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      {typeof post.image === "string" && post.image ? (
        <img src={post.image} alt={post.title} />
      ) : (
        <PostImage image={post.image} alt={post.title} />
      )}
    </div>
  );
}

export default PostContent;
