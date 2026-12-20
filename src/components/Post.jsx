function Post({ post, onEdit, onDelete }) {
    function handleView() {
        console.log(post);
    }

    return (
        <article>
            <h3>{post.title}</h3>
            <p>{post.author}</p>
            <p>{post.content}</p>
            <button onClick={handleView}>View</button>
            <button onClick={() => onEdit(post)}>Edit</button>
            <button onClick={() => onDelete(post.id) }>Delete</button>
        </article>
    );
}

export default Post;