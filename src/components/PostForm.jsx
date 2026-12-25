import { imageUrl } from "../api.js";
import { useState } from "react";
import PostImage from "./PostImage.jsx";

import styles from "./PostForm.module.css";

function PostForm({ onSave, busy, onCancel, editingPost, error }) {
  const [title, setTitle] = useState(editingPost?.title ?? "");
  const [content, setContent] = useState(editingPost?.content ?? "");
  const [image, setImage] = useState(null);

  const isTitleValid = title.trim().length >= 5;
  const isContentValid = content.trim().length >= 5;
  const isImageValid = !!(image ?? editingPost?.imageUrl);

  const isFormValid = isTitleValid && isContentValid && isImageValid;

  function handleImageChange(event) {
    const file = event.target.files[0];
    setImage(file ?? null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (busy || !isFormValid) {
      return;
    }
    const postData = {
      title: title.trim(),
      content: content.trim(),
      image,
    };
    onSave(postData);
  }

  return (
    <form aria-busy={busy} className={styles.form} onSubmit={handleSubmit}>
      <h2 id="post-heading">{editingPost ? "Edit Post" : "New Post"}</h2>
      {error && <p role="alert">{error}</p>}
      <label>
        Title
        <input
          disabled={busy}
          type="text"
          placeholder="Add a title (at least 5 characters)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>

      <label>
        Image (JPEG, PNG or WebP, up to 5 MB)
        <input
          disabled={busy}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleImageChange}
        />
      </label>

      {image ? (
        <PostImage image={image} alt="Preview" />
      ) : editingPost?.imageUrl ? (
        <img src={imageUrl(editingPost.imageUrl)} alt="Preview" />
      ) : null}

      <label>
        Content
        <textarea
          disabled={busy}
          rows={5}
          placeholder="What's on your mind? (at least 5 characters)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </label>

      <div className={styles.actions}>
        <button
          type="button"
          disabled={busy}
          className={styles.cancel}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="primary"
          disabled={busy || !isFormValid}
        >
          {busy
            ? image
              ? "Uploading..."
              : "Saving..."
            : editingPost
              ? "Update Post"
              : "Create Post"}
        </button>
      </div>
    </form>
  );
}

export default PostForm;
