import { useParams, Link } from "react-router"

function SinglePost({ posts }) {
    const { postId } = useParams()
    const post = posts.find(post => String(post.id) === postId)

    return (
        <section>
            {post ?
                <article>
                    <h3>{post.title}</h3>
                    <p>{post.author}</p>
                    <p>{post.content}</p>
                </article> : <p>Post not found!</p>
            }
            <Link to="/">Back to feed</Link>
        </section>
    )
}

export default SinglePost