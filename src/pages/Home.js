import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";

// Fetch all posts
const fetchPosts = async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
  return res.data;
};

// Delete a post
const deletePost = async (id) => {
  await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
};

function Home() {
  const queryClient = useQueryClient();

  // ✅ React Query v5 useQuery
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  // ✅ React Query v5 useMutation
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: (_, id) => {
      // remove from UI immediately (because API is fake)
      queryClient.setQueryData(["posts"], (oldData) =>
        oldData.filter((post) => post.id !== id)
      );
    },
  });

  if (isLoading) return <p>Loading posts...</p>;
  if (error) return <p>Error fetching posts</p>;

  return (
    <div>
      <h1>All Blog Posts</h1>

      {data.map((post) => (
        <div key={post.id} className="post-card">
          <Link to={`/post/${post.id}`}>
            <h3>{post.title}</h3>
          </Link>

          <button
            onClick={() => deleteMutation.mutate(post.id)}
            className="btn-delete"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
