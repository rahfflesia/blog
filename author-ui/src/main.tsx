import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import CreateBlog from "./components/main/blog-components/CreateBlog.tsx";
import BlogGrid from "./components/main/BlogGrid.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<App />}>
        <Route path="/" element={<BlogGrid />}></Route>
        <Route path="/create" element={<CreateBlog />}></Route>
      </Route>
    </Routes>
  </BrowserRouter>,
);
