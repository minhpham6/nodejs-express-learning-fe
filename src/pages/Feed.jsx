import { useState, useEffect, useRef } from "react";
import Post from "../components/Post.jsx";
import PostForm from "../components/PostForm.jsx";
import Modal from "../components/Modal.jsx";

import styles from "./Feed.module.css";

function Feed({ posts, setPosts }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [refreshCount, setRefreshCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const activeRequest = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    activeRequest.current = controller;

    async function fetchPosts() {
      try {
        const res = await fetch(
          `http://localhost:3000/feed/posts?page=${currentPage}`,
          { signal },
        );
        if (!res.ok) {
          throw new Error("Failed to fetch posts.");
        }
        const data = await res.json();
        if (signal.aborted) {
          return;
        }

        setTotalPages(data.totalPages);
        // Deleting the last post on a page can put it past the end of the feed.
        const lastPage = Math.max(1, data.totalPages);
        if (currentPage > lastPage) {
          setCurrentPage(lastPage);
          return;
        }

        setPosts(data.posts);
        setIsLoading(false);
      } catch {
        if (!signal.aborted) {
          setLoadError("Could not load posts. Please try again.");
          setIsLoading(false);
        }
      }
    }

    fetchPosts();
    return () => controller.abort();
  }, [currentPage, refreshCount, setPosts]);

  function loadPage(page) {
    activeRequest.current?.abort();
    setIsLoading(true);
    setLoadError("");
    if (page !== undefined) {
      setCurrentPage(page);
    }
    setRefreshCount((count) => count + 1);
  }

  function handleNewPost() {
    setEditingPost(null);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setFormError("");
    setEditingPost(null);
    setIsModalOpen(false);
  }

  async function handleCreatePost(postData) {
    setFormError("");
    const formData = new FormData();
    formData.append("title", postData.title);
    formData.append("content", postData.content);
    formData.append("image", postData.image);

    try {
      const res = await fetch("http://localhost:3000/feed/post", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        throw new Error("Failed to create post.");
      }
      handleCloseModal();
      loadPage(1);
    } catch {
      setFormError("Could not create the post. Please try again.");
    }
  }

  function handleEditPost(post) {
    setEditingPost(post);
    setIsModalOpen(true);
  }

  async function handleUpdatePost(postData) {
    setFormError("");
    const formData = new FormData();
    formData.append("title", postData.title);
    formData.append("content", postData.content);

    if (postData.image) {
      formData.append("image", postData.image);
    }

    try {
      const res = await fetch(
        `http://localhost:3000/feed/post/${editingPost._id}`,
        {
          method: "PUT",
          body: formData,
        },
      );
      if (!res.ok) {
        throw new Error("Failed to update post.");
      }
      handleCloseModal();
      loadPage();
    } catch {
      setFormError("Could not update the post. Please try again.");
    }
  }

  async function handleDeletePost(postId) {
    setDeleteError("");
    try {
      const res = await fetch(`http://localhost:3000/feed/post/${postId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Failed to delete post.");
      }
      loadPage();
    } catch {
      setDeleteError("Could not delete the post. Please try again.");
    }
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
            error={formError}
          />
        </Modal>
      )}

      {deleteError && (
        <p className="card" role="alert">
          {deleteError}
        </p>
      )}
      {isLoading && (
        <p className={`card ${styles.status}`} role="status">
          Loading posts…
        </p>
      )}
      {loadError && (
        <section className={`card ${styles.status}`}>
          <p role="alert">{loadError}</p>
          <button type="button" className="primary" onClick={() => loadPage()}>
            Retry
          </button>
        </section>
      )}
      {!isLoading &&
        !loadError &&
        (posts.length > 0 ? (
          postElements
        ) : (
          <section className={`card ${styles.empty}`}>
            <img src="/empty-feed.svg" alt="" width="150" height="112" />
            <h2>No posts yet</h2>
            <p>Share your first post to get the conversation started.</p>
          </section>
        ))}

      {totalPages > 1 && (
        <nav className={styles.pagination} aria-label="Feed pagination">
          <button
            type="button"
            onClick={() => loadPage(currentPage - 1)}
            disabled={isLoading || currentPage <= 1}
          >
            Previous
          </button>
          <span aria-live="polite">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => loadPage(currentPage + 1)}
            disabled={isLoading || currentPage >= totalPages}
          >
            Next
          </button>
        </nav>
      )}
    </main>
  );
}

export default Feed;
