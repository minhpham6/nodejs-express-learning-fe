function Post({ post, onDelete }) {
    function handleView() {
        console.log(post);
    }
    function handleEdit() {
        console.log(post.title);
    }

    return (
        <article>
            <h3>{post.title}</h3>
            <p>{post.author}</p>
            <p>{post.content}</p>
            <button onClick={handleView}>View</button>
            <button onClick={handleEdit}>Edit</button>
            <button onClick={() => onDelete(post.id) }>Delete</button>
        </article>
    );
}

export default Post;