import { useState } from 'react'
import Post from "../components/Post.jsx"
import PostForm from "../components/PostForm.jsx"
import Modal from "../components/Modal.jsx"

function Feed({ posts, setPosts }) {
    const [editingPost, setEditingPost] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    function handleNewPost() {
        setEditingPost(null)
        setIsModalOpen(true)
    }

    function handleCloseModal() {
        setEditingPost(null)
        setIsModalOpen(false)
    }

    function handleCreatePost(postData) {
        const newPost = {
            id: crypto.randomUUID(),
            author: 'Minh',
            ...postData,
        }

        setPosts((prevPosts) => [newPost, ...prevPosts])

        handleCloseModal()
    }

    function handleEditPost(post) {
        setEditingPost(post)
        setIsModalOpen(true)
    }

    function handleUpdatePost(postData) {
        setPosts(prevPosts =>
            prevPosts.map(post =>
                post.id === editingPost.id ? {...post, ...postData} : post
            )
        )

        handleCloseModal()
    }

    function handleDeletePost(postId) {
        if (editingPost?.id === postId) {
            handleCloseModal()
        }

        setPosts(prevPosts =>
            prevPosts.filter((post) => post.id !== postId)
        )
    }

    const postElements = posts.map((post) => (
        <Post
            key={post.id}
            post={post}
            onDelete={handleDeletePost}
            onEdit={handleEditPost}
        />
    ))

    return (
        <section>
            <button onClick={handleNewPost}>New Post</button>
            {isModalOpen && (
                <Modal onClose={handleCloseModal}>
                    <PostForm
                        onCreate={handleCreatePost}
                        onUpdate={handleUpdatePost}
                        onCancel={handleCloseModal}
                        editingPost={editingPost}
                    />
                </Modal>
            )}

            {posts.length > 0 ? postElements : <p>No posts found!</p>}
        </section>
    )
}

export default Feed