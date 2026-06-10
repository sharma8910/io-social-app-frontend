import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { io } from "socket.io-client";

const Profile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  const isOwnProfile = loggedInUser && loggedInUser._id === id;

  useEffect(() => {
    const fetchProfileData = async () => {
      const token = localStorage.getItem("token");
      try {
        const userResponse = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/user/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setUser(userResponse.data);

        const postResponse = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/posts`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const userPosts = postResponse.data.filter(
          (post) => post.userId._id === id
        );
        setPosts(userPosts);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [id]);

  const handleFollowToggle = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/user/${id}/follow`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res.data.isFollowing) {
        setUser((prev) => ({
          ...prev,
          followers: [...(prev.followers || []), loggedInUser._id],
        }));

        const socket = io(import.meta.env.VITE_API_URL || "http://localhost:5000");
        socket.emit("followNotification", {
          senderId: loggedInUser._id,
          senderName: loggedInUser.name,
          receiverId: id,
        });
        setTimeout(() => socket.disconnect(), 1000);
      } else {
        setUser((prev) => ({
          ...prev,
          followers: (prev.followers || []).filter(
            (fid) => fid.toString() !== loggedInUser._id.toString()
          ),
        }));
      }
    } catch (err) {
      console.error("Error toggling follow:", err);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/user/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setUser(res.data.updateUser);
      localStorage.setItem("user", JSON.stringify(res.data.updateUser));
    } catch (err) {
      console.error("Error updating avatar:", err);
      alert(err.response?.data?.message || "Failed to update profile picture");
    } finally {
      setLoading(false);
    }
  };

  const handlePostDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/posts/${postId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      console.error("Error deleting post:", err);
      alert(err.response?.data?.message || "Failed to delete post");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white font-semibold tracking-wider select-none animate-pulse">
        LOADING PROFILE...
      </div>
    );
  }

  const isFollowing = user?.followers?.some(
    (followerId) => followerId.toString() === loggedInUser?._id?.toString()
  );
  const followersCount = user?.followers?.length || 0;
  const followingCount = user?.following?.length || 0;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 h-[calc(100vh-64px)] overflow-y-auto bg-gradient-to-b from-zinc-950 via-black to-zinc-950 px-6 py-8">
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            
            {/* Header Profile Dashboard Card */}
            <div className="relative bg-zinc-950/40 border border-zinc-900 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl pb-8 select-none">
              
              {/* Mesh background block banner */}
              <div className="h-32 bg-gradient-to-r from-pink-600/30 via-purple-600/30 to-blue-600/30 relative">
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
              </div>

              {/* Profile Details Container */}
              <div className="px-6 md:px-8 -mt-12 flex flex-col md:flex-row items-center md:items-end gap-6">
                
                {/* Avatar with Edit overlay */}
                <div className="relative group/avatar shrink-0 z-10">
                  <div className="absolute -inset-0.5 bg-gradient-to-tr from-pink-500 to-purple-600 rounded-full blur opacity-45"></div>
                  {user?.imageUrl ? (
                    <img
                      src={user?.imageUrl}
                      alt={user?.name}
                      className="relative w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-black transition-all group-hover/avatar:brightness-75"
                    />
                  ) : (
                    <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center font-bold text-white text-3xl border-4 border-black">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                  )}

                  {isOwnProfile && (
                    <label className="absolute inset-1 flex items-center justify-center cursor-pointer bg-black/40 text-white rounded-full opacity-0 group-hover/avatar:opacity-100 transition-opacity z-20">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="hidden"
                      />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.8}
                        stroke="currentColor"
                        className="w-5 h-5 text-white"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
                        />
                      </svg>
                    </label>
                  )}
                </div>

                {/* User Information */}
                <div className="flex-1 text-center md:text-left pb-1">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h1 className="text-3xl font-extrabold text-white tracking-tight">{user?.name}</h1>
                      <p className="text-zinc-500 text-xs mt-1 font-light">{user?.email}</p>
                    </div>

                    {!isOwnProfile && (
                      <button
                        onClick={handleFollowToggle}
                        className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all transform active:scale-95 shadow-md ${
                          isFollowing
                            ? "bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-850"
                            : "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-pink-500/10"
                        }`}
                      >
                        {isFollowing ? "Unfollow" : "Follow"}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Counts Dashboard Panels */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 px-6 md:px-8 mt-6">
                <div className="bg-zinc-900/40 border border-zinc-900 px-4 py-2.5 rounded-xl text-zinc-400 text-xs font-semibold flex items-center gap-2">
                  <span className="text-white text-base font-extrabold">{posts.length}</span> Posts
                </div>
                <div className="bg-zinc-900/40 border border-zinc-900 px-4 py-2.5 rounded-xl text-zinc-400 text-xs font-semibold flex items-center gap-2">
                  <span className="text-white text-base font-extrabold">{followersCount}</span> Followers
                </div>
                <div className="bg-zinc-900/40 border border-zinc-900 px-4 py-2.5 rounded-xl text-zinc-400 text-xs font-semibold flex items-center gap-2">
                  <span className="text-white text-base font-extrabold">{followingCount}</span> Following
                </div>
              </div>

            </div>

            {/* Grid Posts Lists */}
            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-extrabold text-white tracking-tight select-none">
                User Posts
              </h2>

              {posts.length === 0 ? (
                <div className="bg-zinc-950/20 border border-zinc-900 rounded-3xl p-12 text-center text-zinc-500 text-sm font-light select-none">
                  No posts uploaded yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {posts.map((post) => (
                    <div
                      key={post._id}
                      className="bg-zinc-950/40 border border-zinc-900/80 rounded-2xl overflow-hidden backdrop-blur-md hover:border-zinc-800 transition-all group relative flex flex-col h-80"
                    >
                      {/* Delete Overlay button */}
                      {isOwnProfile && (
                        <button
                          onClick={() => handlePostDelete(post._id)}
                          className="absolute top-3 right-3 bg-black/60 hover:bg-red-600 text-white rounded-lg p-2 transition-all opacity-0 group-hover:opacity-100 z-20 shadow-md backdrop-blur-sm"
                          title="Delete Post"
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
                              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0M4.5 18.06l-.5-11"
                            />
                          </svg>
                        </button>
                      )}

                      {/* Image Frame */}
                      <div className="overflow-hidden h-52 relative border-b border-zinc-900">
                        <img
                          src={post.imageUrl}
                          alt="user post"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Info Frame */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <p className="text-zinc-300 text-xs font-light leading-relaxed line-clamp-2">{post.caption}</p>
                        <p className="text-[10px] text-zinc-600 font-medium select-none mt-2">
                          {new Date(post.createdAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;