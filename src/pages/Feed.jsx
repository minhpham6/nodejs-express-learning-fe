import { useState, useEffect } from "react";
import Post from "../components/Post.jsx";
import PostForm from "../components/PostForm.jsx";
import Modal from "../components/Modal.jsx";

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
    fetch("http://localhost:3000/feed/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: postData.title,
        content: postData.content,
      }),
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
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post._id === editingPost._id ? { ...post, ...postData } : post,
      ),
    );

    handleCloseModal();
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
  );
}

export default Feed;
