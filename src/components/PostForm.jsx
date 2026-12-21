import {useState} from 'react'
import PostImage from "./PostImage.jsx"

function PostForm({onCreate, onUpdate, onCancel, editingPost}) {
    const [title, setTitle] = useState(editingPost?.title ?? '')
    const [content, setContent] = useState(editingPost?.content ?? '')
    const [image, setImage] = useState(null)

    const isTitleValid = title.trim().length >= 5
    const isContentValid = content.trim().length >= 5
    const isImageValid = !!(image ?? editingPost?.image)

    const isFormValid =
        isTitleValid && isContentValid && isImageValid

    function handleImageChange(event) {
        const file = event.target.files[0]
        if (!file) {
            return
        }

        setImage(file)
    }

    function handleSubmit(event) {
        event.preventDefault()
        if (!isFormValid) {
            return
        }
        const postData = {
            title: title.trim(),
            content: content.trim(),
            image: image ?? editingPost?.image ?? null,
        }
        if (editingPost) {
            onUpdate(postData)
        } else {
            onCreate(postData)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />

            <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
            />

            <PostImage
                image={image ?? editingPost?.image}
                alt="Preview"
            />

            <textarea
                cols={30} rows={10}
                value={content}
                onChange={e => setContent(e.target.value)}
            />

            <button type="submit" disabled={!isFormValid}>
                {editingPost ? 'Update Post' : 'Create Post'}
            </button>

            <button type="button" onClick={onCancel}>Cancel</button>
        </form>
    )
}

export default PostForm