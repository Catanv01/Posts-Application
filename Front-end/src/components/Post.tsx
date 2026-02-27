import type { PostType } from "../types/PostType";

type Props = {
  post: PostType;
  onDelete: (id: string) => void;
};

export default function Post({ post, onDelete }: Props) {
  return (
    <div className="card bg-base-200 w-72 shadow-lg border border-base-300">
      <figure className="h-48 overflow-hidden">
        <img
          src={post.imageUrl}
          alt="Image"
          className="w-full h-full object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{post.title}</h2>
        <p>{post.description}</p>

        <div className="card-actions justify-end">
          <button className="btn btn-error" onClick={() => onDelete(post.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
