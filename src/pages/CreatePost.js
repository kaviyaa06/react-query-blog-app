import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// 🔹 Create post API
const createPost = async (newPost) => {
  const res = await axios.post(
    "https://jsonplaceholder.typicode.com/posts",
    newPost
  );
  return res.data;
};

function CreatePost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // ✅ React Query v5 mutation
  const mutation = useMutation({
    mutationFn: createPost,

    onSuccess: (data) => {
      // 🔥 Add new post instantly to cache (because API is fake)
      queryClient.setQueryData(["posts"], (oldPosts) => {
        return oldPosts ? [data, ...oldPosts] : [data];
      });

      navigate("/");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !body) {
      alert("Please fill in both title and body");
      return;
    }

    mutation.mutate({ title, body });
  };

  return (
    <div className="app-container">
      <h1>Create New Post</h1>

      <div className="form-box">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            rows="5"
            placeholder="Write your post here..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />

          <button
            type="submit"
            className="btn-primary"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Creating..." : "Create Post"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
