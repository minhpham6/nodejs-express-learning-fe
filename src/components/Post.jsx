import {Link} from 'react-router'
import PostImage from "./PostImage.jsx"

function Post({post, onEdit, onDelete}) {

    return (
        <article>
            <h3>{post.title}</h3>
            <p>{post.author}</p>
            <PostImage image={post.image} alt={post.title}/>
            <p>{post.content}</p>
            <Link to={`/posts/${post.id}`}>View</Link>
            <button onClick={() => onEdit(post)}>Edit</button>
            <button onClick={() => onDelete(post.id)}>Delete</button>
        </article>
    )
}

export default Post