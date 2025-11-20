import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axiosClient from "../api/axiosClient";

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [commentText, setCommentText] = useState({}); // postId -> text

  const load = async () => {
    try {
      const res = await axiosClient.get("/api/community/posts");
      setPosts(res.data.posts || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const createPost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    await axiosClient.post("/api/community/posts", { title, body });
    setTitle(""); setBody("");
    load();
  };

  const addComment = async (postId) => {
    const text = (commentText[postId] || "").trim();
    if (!text) return;
    await axiosClient.post(`/api/community/posts/${postId}/comment`, { text });
    setCommentText((p) => ({ ...p, [postId]: "" }));
    load();
  };

  const toggleLike = async (postId) => {
    await axiosClient.post(`/api/community/posts/${postId}/like`);
    load();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      <Navbar />

      <div className="mx-auto max-w-5xl px-6 py-6">
        {/* Write Post */}
        <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-lg">
          <h2 className="mb-3 text-xl font-semibold">Share with the community</h2>
          <form onSubmit={createPost} className="space-y-3">
            <input
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              placeholder="Title (e.g., 'Day 10: cravings were tough, here’s what helped')"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              rows={3}
              placeholder="Write your message…"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <button className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700">
              Post
            </button>
          </form>
        </div>

        {/* Posts */}
        <div className="mt-6 space-y-4">
          {loading ? (
            <div>Loading…</div>
          ) : posts.length === 0 ? (
            <div className="text-sm text-gray-600">No posts yet. Be the first!</div>
          ) : (
            posts.map((p) => (
              <div key={p._id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-xs text-gray-500">
                      by {p.userName || "Anonymous"} • {new Date(p.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleLike(p._id)}
                    className="rounded-md bg-green-50 px-3 py-1 text-sm text-green-700"
                    title="Like / Unlike"
                  >
                    ❤️ {p.likes?.length || 0}
                  </button>
                </div>

                <p className="whitespace-pre-wrap text-gray-800">{p.body}</p>

                {/* Comments */}
                <div className="mt-4 rounded-lg border border-gray-100 bg-gray-50 p-3">
                  <div className="mb-2 text-sm font-semibold text-gray-700">
                    Comments ({p.comments?.length || 0})
                  </div>
                  <div className="space-y-2">
                    {p.comments?.map((c) => (
                      <div key={c._id} className="rounded-md bg-white p-2">
                        <div className="text-sm">
                          <span className="font-medium">{c.userName || "User"}</span>{" "}
                          <span className="text-xs text-gray-500">
                            {new Date(c.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-[15px] text-gray-800">{c.text}</div>
                      </div>
                    ))}
                  </div>

                  {/* Add comment */}
                  <div className="mt-2 flex gap-2">
                    <input
                      className="flex-1 rounded-md border border-gray-300 px-3 py-2"
                      placeholder="Write a comment…"
                      value={commentText[p._id] || ""}
                      onChange={(e) =>
                        setCommentText((prev) => ({ ...prev, [p._id]: e.target.value }))
                      }
                    />
                    <button
                      onClick={() => addComment(p._id)}
                      className="rounded-md bg-green-600 px-3 py-2 text-white hover:bg-green-700"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
