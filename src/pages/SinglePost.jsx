import {useParams, Link} from "react-router"
import PostImage from "../components/PostImage.jsx"

function SinglePost({posts}) {
    const {postId} = useParams()
    const post = posts.find(post => String(post.id) === postId)

    return (
        <section>
            {post ?
                <article>
                    <h3>{post.title}</h3>
                    <p>{post.author}</p>
                    <PostImage image={post.image} alt={post.title}/>
                    <p>{post.content}</p>
                </article> : <p>Post not found!</p>
            }
            <Link to="/">Back to feed</Link>
        </section>
    )
}

export default SinglePost