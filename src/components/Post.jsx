import { Link } from 'react-router'

function Post({ post, onEdit, onDelete }) {

    return (
        <article>
            <h3>{post.title}</h3>
            <p>{post.author}</p>
            <p>{post.content}</p>
            <Link to={`/posts/${post.id}`}>View</Link>
            <button onClick={() => onEdit(post)}>Edit</button>
            <button onClick={() => onDelete(post.id) }>Delete</button>
        </article>
    )
}

export default Post