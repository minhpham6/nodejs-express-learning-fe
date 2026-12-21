import Header from "./components/Header.jsx"
import Feed from './pages/Feed.jsx'
import SinglePost from "./pages/SinglePost.jsx"
import { Routes, Route } from 'react-router'
import { useState } from "react";

function App() {
    const [posts, setPosts] = useState([
        {id: 1, title: "First Post", author: "Alexander", content: "Lorem Ipsum 1"},
        {id: 2, title: "Second Post", author: "William", content: "Lorem Ipsum 2"},
        {id: 3, title: "Third Post", author: "Robert", content: "Lorem Ipsum 3"},
    ])
    return (
        <>
            <Header/>
            <Routes>
                <Route path="/" element={<Feed posts={posts} setPosts={setPosts}/>} />
                <Route path="/posts/:postId" element={<SinglePost posts={posts}/>} />
            </Routes>
        </>
    );
}

export default App
