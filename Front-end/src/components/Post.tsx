import type { PostType } from "../types/PostType";

type Props = {
  post: PostType;
  onDelete: (id: string) => void;
};

export default function Post({ post, onDelete }: Props) {
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={post.imageUrl} alt="Image" />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{post.title}</h2>
        <p>{post.description}</p>

        <div className="card-actions justify-end">
          <button
            className="btn btn-error"
            onClick={() => onDelete(post.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}