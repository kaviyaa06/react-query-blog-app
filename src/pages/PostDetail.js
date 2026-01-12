import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// 🔹 Fetch single post
const fetchPost = async (id) => {
  const res = await axios.get(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  return res.data;
};

function PostDetail() {
  const { id } = useParams();

  // ✅ React Query v5 syntax
  const {
    data: post,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPost(id),
  });

  if (isLoading) return <p>Loading post...</p>;
  if (isError) return <p>Something went wrong while loading the post.</p>;

  return (
    <div className="app-container">
      <div className="form-box">
        <h1>{post.title}</h1>
        <p>{post.body}</p>

        <br />

        <Link to="/" className="btn-primary">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default PostDetail;
