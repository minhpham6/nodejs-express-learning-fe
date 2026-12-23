import { Link } from "react-router";
import PostImage from "./PostImage.jsx";

function Post({ post, onEdit, onDelete }) {
  return (
    <article>
      <h3>{post.title}</h3>
      <p>{post.creator.name}</p>
      <p>{post.content}</p>
      <Link to={`/posts/${post._id}`}>View</Link>
      <button onClick={() => onEdit(post)}>Edit</button>
      <button onClick={() => onDelete(post._id)}>Delete</button>
    </article>
  );
}

export default Post;
