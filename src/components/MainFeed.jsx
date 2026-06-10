import React, { useEffect, useState } from "react";
import PostCard from "./PostCard";
import axios from "axios";

const MainFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/posts`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setPosts(res.data);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleDeletePost = (deletedPostId) => {
    setPosts((prev) => prev.filter((post) => post._id !== deletedPostId));
  };

  if (loading) {
    return (
      <div className="flex-1 h-[calc(100vh-64px)] overflow-y-auto p-6 flex flex-col gap-6 max-w-2xl mx-auto">
        <div className="h-6 w-32 bg-zinc-800 rounded-lg animate-pulse mb-2"></div>
        {[1, 2].map((i) => (
          <div key={i} className="bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4 flex flex-col gap-4 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-zinc-850 rounded-full"></div>
              <div className="flex flex-col gap-1.5">
                <div className="h-3.5 w-24 bg-zinc-800 rounded"></div>
                <div className="h-2 w-12 bg-zinc-800 rounded"></div>
              </div>
            </div>
            <div className="h-64 bg-zinc-900/60 rounded-xl"></div>
            <div className="h-4 bg-zinc-800 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex-1 h-[calc(100vh-64px)] overflow-y-auto p-6 scroll-smooth">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        {/* Welcome Section */}
        <div className="flex flex-col select-none mb-1">
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Explore Feed
          </h2>
          <p className="text-zinc-500 text-xs mt-1 font-light">
            Hey {user?.name || "there"}, check out what's happening right now.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="bg-zinc-950/20 border border-zinc-900 rounded-2xl p-12 text-center text-zinc-500 font-light select-none">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-12 h-12 text-zinc-700 mx-auto mb-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            No posts yet. Be the first to share a memory!
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} onDelete={handleDeletePost} />
          ))
        )}
      </div>
    </div>
  );
};

export default MainFeed;