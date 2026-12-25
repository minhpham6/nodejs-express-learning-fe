import { useAuth } from "../AuthContext.js";
import { api } from "../api.js";
import { useState, useEffect, useRef } from "react";
import Post from "../components/Post.jsx";
import PostForm from "../components/PostForm.jsx";
import Modal from "../components/Modal.jsx";

import styles from "./Feed.module.css";

function Feed() {
  const { user, isAuthenticated, authApi } = useAuth();
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [refreshCount, setRefreshCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const activeRequest = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    activeRequest.current = controller;

    async function fetchPosts() {
      try {
        const data = await api(`/feed/posts?page=${currentPage}`, { signal });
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
      } catch (error) {
        if (!signal.aborted) {
          setLoadError(error.message);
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

  function handleEditPost(post) {
    setEditingPost(post);
    setIsModalOpen(true);
  }

  async function handleSave({ title, content, image }) {
    if (busy || !isAuthenticated) return;
    setBusy(true);
    setFormError("");
    const body = new FormData();
    body.append("title", title);
    body.append("content", content);
    if (image) body.append("image", image);
    try {
      await authApi(
        editingPost ? "/feed/post/" + editingPost._id : "/feed/post",
        {
          method: editingPost ? "PUT" : "POST",
          body,
        },
      );
      handleCloseModal();
      loadPage(editingPost ? currentPage : 1);
    } catch (error) {
      setFormError(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDeletePost(postId) {
    if (
      busy ||
      !isAuthenticated ||
      !window.confirm("Delete this post? This cannot be undone.")
    )
      return;
    setBusy(true);
    setDeleteError("");
    try {
      await authApi("/feed/post/" + postId, { method: "DELETE" });
      loadPage();
    } catch (error) {
      setDeleteError(error.message);
    } finally {
      setBusy(false);
    }
  }

  const postElements = posts.map((post) => (
    <Post
      key={post._id}
      post={post}
      isOwner={Boolean(user && user._id === post.creator?._id)}
      busy={busy}
      onDelete={handleDeletePost}
      onEdit={handleEditPost}
    />
  ));

  return (
    <main className={styles.feed}>
      <div className={styles.toolbar}>
        <h1>Feed</h1>
        {isAuthenticated && (
          <button disabled={busy} className="primary" onClick={handleNewPost}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 4v16M4 12h16" />
            </svg>
            New Post
          </button>
        )}
      </div>
      {busy && !isModalOpen && <p role="status">Deleting post...</p>}
      {isAuthenticated && isModalOpen && (
        <Modal
          onClose={(event) =>
            busy ? event.preventDefault() : handleCloseModal()
          }
        >
          <PostForm
            onSave={handleSave}
            busy={busy}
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
            {isAuthenticated && (
              <p>Share your first post to get the conversation started.</p>
            )}
          </section>
        ))}

      {totalPages > 1 && (
        <nav className={styles.pagination} aria-label="Feed pagination">
          <button
            type="button"
            onClick={() => loadPage(currentPage - 1)}
            disabled={busy || isLoading || currentPage <= 1}
          >
            Previous
          </button>
          <span aria-live="polite">
            Page {currentPage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => loadPage(currentPage + 1)}
            disabled={busy || isLoading || currentPage >= totalPages}
          >
            Next
          </button>
        </nav>
      )}
    </main>
  );
}

export default Feed;
