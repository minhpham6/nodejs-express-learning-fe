import {useState} from 'react';

function PostForm({onCreate, onUpdate, onCancel, editingPost}) {
    const [title, setTitle] = useState(editingPost?.title ?? '');
    const [content, setContent] = useState(editingPost?.content ?? '');

    function handleSubmit(event) {
        event.preventDefault();
        if (editingPost) {
            onUpdate({title, content});
        } else {
            onCreate({title, content});
            setTitle('');
            setContent('');
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <textarea
                cols={30} rows={10}
                value={content}
                onChange={e => setContent(e.target.value)}
            />
            <button type="submit">
                {editingPost ? 'Update Post' : 'Create Post'}
            </button>
            {editingPost && <button type="button" onClick={onCancel}>Cancel</button>}
        </form>
    );
}

export default PostForm;