import Header from "./components/Header.jsx";
import Feed from "./pages/Feed.jsx";
import SinglePost from "./pages/SinglePost.jsx";
import { Routes, Route } from "react-router";
import { useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Feed posts={posts} setPosts={setPosts} />} />
        <Route path="/posts/:postId" element={<SinglePost posts={posts} />} />
      </Routes>
    </>
  );
}

export default App;
