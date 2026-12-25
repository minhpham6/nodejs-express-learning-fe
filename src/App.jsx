import Header from "./components/Header.jsx";
import Feed from "./pages/Feed.jsx";
import SinglePost from "./pages/SinglePost.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import { Routes, Route, Navigate } from "react-router";
import { useAuth } from "./AuthContext.js";

function App() {
  const { isAuthenticated, user } = useAuth();
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Feed key={user?._id || "guest"} />} />
        <Route path="/posts/:postId" element={<SinglePost />} />
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <AuthPage key="login" />
            )
          }
        />
        <Route
          path="/signup"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <AuthPage key="signup" signup />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;
