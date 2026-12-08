import { useNavigate } from "react-router";
import "./blogGrid.css";
import BlogCard from "./grid-components/BlogCard";

export default function BlogGrid() {
  const navigate = useNavigate();

  function createNewBlog() {
    navigate("/create");
  }

  return (
    <div className="blog-wrapper">
      <div className="blog-header">
        <h2>Your blogs</h2>
        <button onClick={createNewBlog}>Create new blog</button>
      </div>
      <div className="blog-grid">
        <BlogCard />
        <BlogCard />
        <BlogCard />
        <BlogCard />
        <BlogCard />
        <BlogCard />
      </div>
    </div>
  );
}
