import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../services/PostService";

export default function CreatePost() {
  const navigate = useNavigate();

  const [imageUrl, setImageUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleCreatePost = async () => {
    try {
      await createPost(title, imageUrl, description);
      navigate("/");
    } catch (error) {
      console.error("Error creando el post", error);
    }
  };

  return (
    <div id="createPost-page">
      <h1 className="mb-8">Create Post</h1>

      <div className="flex flex-col gap-4 max-w-md mx-auto">
        <label>Url de la imagen</label>
        <input
          type="text"
          className="input rounded-xl"
          placeholder="Type here"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <label>Titulo</label>
        <input
          type="text"
          className="input rounded-xl"
          placeholder="Type here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Descripcion</label>
        <input
          type="text"
          className="input rounded-xl"
          placeholder="Type here"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="btn btn-primary" onClick={handleCreatePost}>
          Crear Post
        </button>

        <button className="btn btn-secondary" onClick={() => navigate("/")}>
          Ver Posts
        </button>
      </div>
    </div>
  );
}
