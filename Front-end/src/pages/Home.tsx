import { useEffect, useState } from "react";
import Post from "../components/Post";
import { getPosts, deletePostById } from "../services/PostService";
import type { PostType } from "../types/PostType";
import { useNavigate } from "react-router-dom";


export default function Home() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const navigate = useNavigate();

  const loadPosts = async () => {
    const data = await getPosts();
    setPosts(data);
  };

  useEffect(() => {

  const loadPosts = async () => {
    const data = await getPosts();
    setPosts(data);
  };
  loadPosts();
  }, []);

  const handleDeletePost = async (id: string) => {
    await deletePostById(id);
    await loadPosts();
  };

  return (
    
    <div className="flex flex-wrap gap-6 justify-center">
        <button className="btn btn-secondary fixed top-4 right-4" onClick={() => navigate("/CreatePost")}>
          Crear Post
        </button>
      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
          onDelete={handleDeletePost}
        />
      ))}
    </div>
  );
}