import type { Post } from '../Types/postTypes';
import { useFetch } from '../hooks/useFetch';

export const Posts = () => {
  const { data, loading } = useFetch('http://localhost:3000/posts');

  if (loading) return <p>Loading Posts...</p>;

  return (
    <div>
      <h2>Posts</h2>
      {data.map((post: Post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
};
