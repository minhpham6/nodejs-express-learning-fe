import { useState, useEffect } from "react";
import Post from "../components/Post.jsx";
import PostForm from "../components/PostForm.jsx";
import Modal from "../components/Modal.jsx";

import styles from "./Feed.module.css";

function Feed({ posts, setPosts }) {
  const [editingPost, setEditingPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/feed/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch posts.");
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data.posts);
      })
      .catch((error) => console.log(error));
  }, [setPosts]);

  function handleNewPost() {
    setEditingPost(null);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setEditingPost(null);
    setIsModalOpen(false);
  }

  function handleCreatePost(postData) {
    const formData = new FormData();
    formData.append("title", postData.title);
    formData.append("content", postData.content);
    formData.append("image", postData.image);

    fetch("http://localhost:3000/feed/post", {
      method: "POST",
      body: formData,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to create post");
        }
        return res.json();
      })
      .then((data) => {
        setPosts((prevPosts) => [data.post, ...prevPosts]);
        handleCloseModal();
      })
      .catch((error) => console.log(error));
  }

  function handleEditPost(post) {
    setEditingPost(post);
    setIsModalOpen(true);
  }

  function handleUpdatePost(postData) {
    const formData = new FormData();
    formData.append("title", postData.title);
    formData.append("content", postData.content);

    if (postData.image) {
      formData.append("image", postData.image);
    }

    fetch(`http://localhost:3000/feed/post/${editingPost._id}`, {
      method: "PUT",
      body: formData,
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to update post.");
        }
        return res.json();
      })
      .then((data) => {
        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post._id === data.post._id ? data.post : post,
          ),
        );

        handleCloseModal();
      })
      .catch((err) => {
        console.log(err);
      });
  }

  function handleDeletePost(postId) {
    if (editingPost?._id === postId) {
      handleCloseModal();
    }

    setPosts((prevPosts) => prevPosts.filter((post) => post._id !== postId));
  }

  const postElements = posts.map((post) => (
    <Post
      key={post._id}
      post={post}
      onDelete={handleDeletePost}
      onEdit={handleEditPost}
    />
  ));

  return (
    <main className={styles.feed}>
      <div className={styles.toolbar}>
        <h1>Feed</h1>
        <button className="primary" onClick={handleNewPost}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v16M4 12h16" />
          </svg>
          New Post
        </button>
      </div>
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

      {posts.length > 0 ? (
        postElements
      ) : (
        <section className={`card ${styles.empty}`}>
          <img src="/empty-feed.svg" alt="" width="150" height="112" />
          <h2>No posts yet</h2>
          <p>Share your first post to get the conversation started.</p>
        </section>
      )}
    </main>
  );
}

export default Feed;
