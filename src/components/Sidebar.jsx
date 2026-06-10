import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const Sidebar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const socketRef = useRef(null);

  const [unreadMessages, setUnreadMessages] = useState(() => {
    return parseInt(localStorage.getItem("unreadMessages") || "0", 10);
  });
  const [notifications, setNotifications] = useState(() => {
    return JSON.parse(localStorage.getItem("notifications") || "[]");
  });
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (!user) return;

    const socketUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
    socketRef.current = io(socketUrl);

    socketRef.current.emit("register", user._id);

    socketRef.current.on("receiveMessage", (message) => {
      if (window.location.pathname !== "/messages") {
        setUnreadMessages((prev) => {
          const newCount = prev + 1;
          localStorage.setItem("unreadMessages", newCount.toString());
          return newCount;
        });
        showToast("New message received.");
      }
    });

    socketRef.current.on("newFollowNotification", (data) => {
      const newNotif = {
        id: Date.now(),
        text: `${data.senderName} started following you.`,
        read: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setNotifications((prev) => {
        const updated = [newNotif, ...prev];
        localStorage.setItem("notifications", JSON.stringify(updated));
        return updated;
      });

      showToast(`${data.senderName} followed you.`);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [user?._id]);

  const showToast = (text) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleNav = (item) => {
    if (item === "Profile") {
      navigate(`/profile/${user._id}`);
    } else if (item === "Home") {
      navigate("/");
    } else if (item === "Messages") {
      setUnreadMessages(0);
      localStorage.setItem("unreadMessages", "0");
      navigate("/messages");
    } else if (item === "Notifications") {
      setShowNotifDropdown((prev) => !prev);
      setNotifications((prev) => {
        const updated = prev.map((n) => ({ ...n, read: true }));
        localStorage.setItem("notifications", JSON.stringify(updated));
        return updated;
      });
    } else {
      alert(`${item} features coming soon!`);
    }
  };

  const clearAllNotifications = (e) => {
    e.stopPropagation();
    setNotifications([]);
    localStorage.setItem("notifications", "[]");
  };

  const menuItems = [
    {
      name: "Home",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      )
    },
    {
      name: "Explore",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
        </svg>
      )
    },
    {
      name: "Messages",
      badge: unreadMessages > 0 ? unreadMessages : null,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
        </svg>
      )
    },
    {
      name: "Notifications",
      badge: notifications.filter((n) => !n.read).length > 0 ? notifications.filter((n) => !n.read).length : null,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0M3.124 7.5A8.969 8.969 0 015.292 3m13.416 0a8.969 8.969 0 012.168 4.5" />
        </svg>
      )
    },
    {
      name: "Saved",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
        </svg>
      )
    },
    {
      name: "Profile",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
      )
    },
    {
      name: "Settings",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.43l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.991l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.645-.869l.214-1.28z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="relative w-64 h-[calc(100vh-64px)] bg-black border-r border-zinc-900 flex flex-col justify-between p-4 z-30 select-none">
      <div className="flex flex-col gap-1.5 relative">
        {menuItems.map((item, index) => {
          const isActiveItem = item.name === "Notifications" && showNotifDropdown;
          const isCurrentRoute = 
            (item.name === "Home" && window.location.pathname === "/") ||
            (item.name === "Messages" && window.location.pathname === "/messages") ||
            (item.name === "Profile" && window.location.pathname.startsWith("/profile"));

          return (
            <button
              key={index}
              onClick={() => handleNav(item.name)}
              className={`w-full px-4 py-3 rounded-xl transition-all duration-300 flex items-center justify-between group transform active:scale-[0.98] ${
                isActiveItem || isCurrentRoute
                  ? "bg-gradient-to-r from-pink-500/10 to-purple-500/10 text-pink-500 border border-pink-500/10"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span className={`transition-transform duration-300 group-hover:scale-105 ${
                  isActiveItem || isCurrentRoute ? "text-pink-500" : "text-zinc-500 group-hover:text-zinc-300"
                }`}>
                  {item.icon}
                </span>
                <span className="text-sm font-semibold tracking-wide">{item.name}</span>
              </div>
              {item.badge && (
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full shrink-0 shadow-lg shadow-pink-500/20 animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Notifications Dropdown Drawer */}
        {showNotifDropdown && (
          <div className="absolute left-60 top-20 w-80 bg-zinc-950/95 border border-zinc-900/80 backdrop-blur-2xl rounded-2xl shadow-2xl py-4 px-4 z-40 max-h-[420px] overflow-y-auto flex flex-col gap-3 animate-fade-in">
            <div className="flex items-center justify-between pb-2.5 border-b border-zinc-900">
              <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-400">Recent Notifications</h4>
              {notifications.length > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-xs text-red-500 hover:text-red-400 font-semibold transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
            {notifications.length === 0 ? (
              <p className="text-zinc-600 text-xs py-8 text-center font-light">No new follow notifications.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="p-3 rounded-xl bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800/80 transition-all flex items-start gap-3 text-xs text-zinc-300"
                  >
                    <span className="w-2 h-2 bg-pink-500 rounded-full shrink-0 mt-1.5 shadow-md shadow-pink-500/50"></span>
                    <div className="flex-1 min-w-0">
                      <p className="leading-relaxed font-medium">{notif.text}</p>
                      <p className="text-[10px] text-zinc-600 mt-1">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <button
          onClick={() => navigate("/create-post")}
          className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 hover:shadow-lg hover:shadow-pink-500/10 text-white font-bold py-3.5 rounded-xl text-sm transition-all transform active:scale-95 shadow-md shadow-pink-500/5"
        >
          + Create Post
        </button>
        <p className="text-[9px] text-zinc-600 text-center font-semibold tracking-widest uppercase mt-1 opacity-80">
          © {new Date().getFullYear()} Sonu Sharma. All Rights Reserved.
        </p>
      </div>

      {/* Floating Real-time Toast container */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="bg-zinc-950/80 border border-zinc-900 text-white px-4 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3.5 animate-slide-in pointer-events-auto border-l-4 border-l-pink-500"
          >
            <div className="w-8 h-8 rounded-full bg-pink-500/10 flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-pink-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-zinc-100">{toast.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;