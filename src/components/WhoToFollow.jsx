import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const WhoToFollow = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/user`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setUsers(res.data);
      } catch (error) {
        console.error("Error fetching suggestions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleFollowToggle = async (targetUser) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/user/${targetUser._id}/follow`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers((prevUsers) =>
        prevUsers.map((u) => {
          if (u._id === targetUser._id) {
            if (res.data.isFollowing) {
              const socket = io(import.meta.env.VITE_API_URL || "http://localhost:5000");
              socket.emit("followNotification", {
                senderId: loggedInUser._id,
                senderName: loggedInUser.name,
                receiverId: targetUser._id,
              });
              setTimeout(() => socket.disconnect(), 1000);

              return { ...u, followers: [...(u.followers || []), loggedInUser._id] };
            } else {
              return {
                ...u,
                followers: (u.followers || []).filter(
                  (fid) => fid.toString() !== loggedInUser._id.toString()
                ),
              };
            }
          }
          return u;
        })
      );
    } catch (err) {
      console.error("Error toggling follow:", err);
    }
  };

  if (loading) {
    return (
      <div className="bg-zinc-950/40 border border-zinc-900/80 backdrop-blur-2xl rounded-2xl p-5 text-zinc-500 text-xs text-center select-none w-80">
        Loading suggestions...
      </div>
    );
  }

  if (users.length === 0) {
    return null;
  }

  return (
    <div className="bg-zinc-950/40 border border-zinc-900/80 backdrop-blur-2xl rounded-2xl p-5 text-white w-80 shrink-0 hidden lg:block self-start select-none shadow-xl">
      <h3 className="font-extrabold text-xs uppercase tracking-wider text-zinc-400 mb-4">
        Who to Follow
      </h3>
      <div className="flex flex-col gap-4">
        {users.map((item) => {
          const isFollowing = item.followers?.some(
            (id) => id.toString() === loggedInUser?._id?.toString()
          );

          return (
            <div key={item._id} className="flex items-center justify-between gap-3">
              <div
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => navigate(`/profile/${item._id}`)}
              >
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-zinc-900 group-hover:border-pink-500/50 transition-all duration-300 shadow-md shadow-black/40"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center font-bold text-sm text-white shadow-md">
                    {item.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="max-w-[120px] truncate">
                  <p className="font-bold text-xs text-zinc-200 group-hover:text-pink-500 transition-colors truncate">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-zinc-500 truncate font-light mt-0.5">
                    {item.email}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleFollowToggle(item)}
                className={`text-[10px] font-bold px-3.5 py-1.5 rounded-full transition-all transform active:scale-95 shadow-md ${
                  isFollowing
                    ? "bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800/80"
                    : "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white shadow-pink-500/10 hover:shadow-pink-500/20"
                }`}
              >
                {isFollowing ? "Unfollow" : "Follow"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WhoToFollow;
