import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PostCard = ({ post, onDelete }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [likes, setLikes] = useState(post.likes.length);
  const [isliked, setisliked] = useState(
    post.likes.some((id) => id.toString() === user?._id?.toString())
  );

  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const isOwner = user && post.userId?._id?.toString() === user._id?.toString();

  const getTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const handleLike = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/posts/${post._id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setisliked(res.data.likes.some((id) => id.toString() === user?._id));
      setLikes(res.data.likes.length);
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/posts/${post._id}/comment`,
        { text: commentText.trim() },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setComments((prev) => [...prev, res.data.comment]);
      setCommentText("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/posts/${post._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (onDelete) {
        onDelete(post._id);
      }
    } catch (err) {
      console.error("Error deleting post:", err);
      alert(err.response?.data?.message || "Failed to delete post");
    }
  };

  return (
    <div className="bg-zinc-950/40 border border-zinc-900/80 backdrop-blur-2xl rounded-2xl overflow-hidden text-white shadow-xl flex flex-col group select-none">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-zinc-950/20">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center font-bold text-sm text-white cursor-pointer shadow-md shadow-pink-500/5 select-none"
            onClick={() => navigate(`/profile/${post.userId?._id}`)}
          >
            {post.userId?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          {/* User Info */}
          <div>
            <h2
              className="font-bold text-sm cursor-pointer hover:text-pink-500 transition-colors"
              onClick={() => navigate(`/profile/${post.userId?._id}`)}
            >
              {post.userId?.name || "Unknown User"}
            </h2>
            <p className="text-[10px] text-zinc-500 font-medium">
              {getTimeAgo(post.createdAt)}
            </p>
          </div>
        </div>

        {/* Options Dropdown menu */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown((prev) => !prev)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900/40 transition-colors text-lg"
          >
            ⋮
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-44 bg-zinc-950 border border-zinc-900 rounded-xl shadow-2xl z-20 py-1 overflow-hidden backdrop-blur-3xl bg-zinc-950/90 animate-fade-in">
              {isOwner ? (
                <button
                  onClick={() => {
                    setShowDropdown(false);
                    handleDelete();
                  }}
                  className="w-full text-left px-4 py-2.5 text-xs text-red-500 hover:bg-red-500/10 hover:text-red-400 transition-all font-semibold flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-3.5 h-3.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                    />
                  </svg>
                  Delete Post
                </button>
              ) : (
                <button
                  onClick={() => {
                    setShowDropdown(false);
                    alert("Reporting features coming soon.");
                  }}
                  className="w-full text-left px-4 py-2.5 text-xs text-zinc-400 hover:bg-zinc-900 transition-colors font-medium"
                >
                  Report Post
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Post Image with Hover Scale */}
      <div className="overflow-hidden h-96 relative border-y border-zinc-900">
        <img
          src={post.imageUrl}
          alt="post"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Caption & Description */}
      <div className="p-4 flex flex-col gap-2">
        <p className="text-zinc-200 text-sm leading-relaxed font-light">
          <span className="font-semibold text-zinc-100 mr-2 hover:text-pink-500 transition-colors cursor-pointer" onClick={() => navigate(`/profile/${post.userId?._id}`)}>
            {post.userId?.name}
          </span>
          {post.caption || "No caption available"}
        </p>
      </div>

      {/* Footer Controls */}
      <div className="flex items-center gap-6 px-4 py-3 bg-zinc-950/20 border-t border-zinc-900/60">
        <button
          onClick={handleLike}
          className="flex items-center gap-1.5 transition text-zinc-400 hover:text-pink-500 font-bold text-xs"
        >
          {isliked ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-pink-500 transform active:scale-125 transition-transform duration-300 shadow-sm shadow-pink-500/30"
            >
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-5 h-5 text-zinc-500 hover:text-pink-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
          )}
          <span>{likes}</span>
        </button>

        <button
          onClick={() => setShowComments((prev) => !prev)}
          className="flex items-center gap-1.5 transition text-zinc-400 hover:text-blue-400 font-bold text-xs"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="w-5 h-5 text-zinc-500 hover:text-blue-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.92 1.786c-.082.1-.012.285.117.269a8.69 8.69 0 002.548-.607c.38-.109.717-.111 1.022.03a8.602 8.602 0 003.384.601z"
            />
          </svg>
          <span>{comments.length}</span>
        </button>
      </div>

      {/* Comments List Drawer Section */}
      {showComments && (
        <div className="px-4 pb-4 border-t border-zinc-900 bg-zinc-950/40 flex flex-col gap-3.5">
          {/* List of comments */}
          <div className="space-y-2.5 mt-3 max-h-48 overflow-y-auto pr-1">
            {comments.length > 0 ? (
              comments.map((comment, index) => (
                <div
                  key={comment._id || index}
                  className="bg-zinc-900/30 border border-zinc-900/80 rounded-2xl p-3 flex gap-3 text-xs"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center font-bold text-white uppercase shadow-inner">
                    {(comment.userId?.name || user?.name || "U").charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-zinc-200">
                        {comment.userId?.name || user?.name || "Anonymous"}
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        {getTimeAgo(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-zinc-400 font-light leading-relaxed break-words">{comment.text}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-zinc-600 text-xs py-4 text-center font-light">
                No comments yet. Write one below!
              </p>
            )}
          </div>

          {/* Form Input comment */}
          <div className="flex gap-2 relative">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 bg-zinc-900/50 border border-zinc-800/80 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 outline-none focus:border-pink-500/40 focus:ring-1 focus:ring-pink-500/20 font-medium transition-all"
            />
            <button
              onClick={handleComment}
              className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-md shadow-pink-500/10 transition-all transform active:scale-95"
            >
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;