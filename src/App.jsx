import Header from "./components/Header.jsx";
import Post from "./components/Post.jsx";
function App() {
  const posts = [
    { id: 1, title: "First Post", author: "Alexander" },
    { id: 2, title: "Second Post", author: "William" },
    { id: 3, title: "Third Post", author: "Robert" }
  ]

  const postItems = posts.map((post) =>
    <Post key={post.id} post={post} />
  )

  return (
      <>
        <Header />
        {postItems}
      </>
  )
}

export default App
