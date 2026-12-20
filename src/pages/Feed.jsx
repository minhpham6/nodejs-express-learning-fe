import { useState } from 'react';
import Post from "../components/Post.jsx";
import PostForm from "../components/PostForm.jsx";

function Feed() {
    const [posts, setPosts] = useState([
        { id: 1, title: "First Post", author: "Alexander", content: "Lorem Ipsum 1" },
        { id: 2, title: "Second Post", author: "William", content: "Lorem Ipsum 2" },
        { id: 3, title: "Third Post", author: "Robert", content: "Lorem Ipsum 3" },
    ]);

    const [editingPost, setEditingPost] = useState(null);

    function handleEditPost(post) {
        setEditingPost(post);
    }

    function handleUpdatePost(postData) {
        setPosts(prevPosts =>
            prevPosts.map(post =>
                post.id === editingPost.id ? { ...post, ...postData } : post
            )
        );

        setEditingPost(null);
    }

    function handleCancelEdit() {
        setEditingPost(null);
    }

    function handleDeletePost(postId) {
        if (editingPost?.id === postId) {
            handleEditPost();
        }

        setPosts(prevPosts =>
            prevPosts.filter((post) => post.id !== postId)
        );
    }

    function handleCreatePost(postData) {
        const newPost = {
            id: crypto.randomUUID(),
            author: 'Minh',
            ...postData,
        };

        setPosts((prevPosts) => [newPost, ...prevPosts]);
    }

    const postElements = posts.map((post) => (
        <Post
            key={post.id}
            post={post}
            onDelete={handleDeletePost}
            onEdit={handleEditPost}
        />
    ));

    return (
        <section>
            <PostForm
                key={editingPost?.id ?? "create"}
                onCreate={handleCreatePost}
                onUpdate={handleUpdatePost}
                onCancel={handleCancelEdit}
                editingPost={editingPost}
            />
            {posts.length > 0 ? postElements : <p>No posts found!</p>}
        </section>
    );
}

export default Feed;