import { useState } from 'react';

function PostForm({ onCreate }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        onCreate({ title, content });
        setTitle('');
        setContent('');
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
            <button type="submit">Create Post</button>
        </form>
    );
}

export default PostForm;