import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Chat = () => {
  const [users, setUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // Fetch users list
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/user`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, [token]);

  
  useEffect(() => {
    if (!loggedInUser) return;

    const socketUrl = import.meta.env.VITE_API_URL ;
    socketRef.current = io(socketUrl);

    socketRef.current.emit("register", loggedInUser._id);

    socketRef.current.on("getOnlineUsers", (userIds) => {
      setOnlineUsers(userIds);
    });

    socketRef.current.on("receiveMessage", (message) => {
      if (
        activeUser &&
        (message.senderId === activeUser._id ||
          message.senderId === loggedInUser._id)
      ) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [loggedInUser?._id, activeUser]);

  
  useEffect(() => {
    if (!activeUser) return;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/messages/${activeUser._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setMessages(res.data);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages();
  }, [activeUser, token]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeUser) return;

    const payload = {
      receiverId: activeUser._id,
      text: inputText.trim(),
    };

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/messages`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (socketRef.current) {
        socketRef.current.emit("sendMessage", res.data);
      }

      setMessages((prev) => [...prev, res.data]);
      setInputText("");
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 h-[calc(100vh-64px)] flex bg-gradient-to-b from-zinc-950 to-black select-none">
          
          {/* User List Sidebar */}
          <div className="w-80 border-r border-zinc-900 flex flex-col bg-zinc-950/20 backdrop-blur-2xl">
            <div className="p-4 border-b border-zinc-900 flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-zinc-400">Chats</h2>
              <span className="bg-zinc-900 text-zinc-500 font-bold text-[10px] px-2 py-0.5 rounded-full border border-zinc-800">
                {users.length} Total
              </span>
            </div>
            <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
              {users.map((userItem) => {
                const isOnline = onlineUsers.includes(userItem._id) || userItem.email === "ai@io.social";
                const isActive = activeUser && activeUser._id === userItem._id;
                
                return (
                  <div
                    key={userItem._id}
                    onClick={() => setActiveUser(userItem)}
                    className={`flex items-center gap-3.5 p-3 rounded-xl cursor-pointer transition-all duration-300 transform active:scale-[0.98] ${
                      isActive
                        ? "bg-gradient-to-r from-pink-500/10 to-purple-500/10 text-white border border-pink-500/10"
                        : "hover:bg-zinc-900/40 text-zinc-400 hover:text-zinc-200 border border-transparent"
                    }`}
                  >
                    <div className="relative">
                      {userItem.imageUrl ? (
                        <img
                          src={userItem.imageUrl}
                          alt={userItem.name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-zinc-900 shadow-md"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs shadow-md">
                          {userItem.name?.charAt(0).toUpperCase()}
                        </div>
                      )}
                      {/* Online status indicator */}
                      {isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-black rounded-full shadow-lg animate-pulse shadow-green-500/50"></span>
                      )}
                    </div>
                    <div className="truncate flex-1 min-w-0">
                      <p className="font-bold text-xs truncate">{userItem.name}</p>
                      <p className="text-[10px] text-zinc-600 truncate mt-0.5">
                        {isOnline ? "Active now" : "Offline"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Chat Main Area */}
          <div className="flex-1 flex flex-col h-full bg-zinc-950/10">
            {activeUser ? (
              <>
                {/* Header */}
                <div className="h-16 border-b border-zinc-900 flex items-center justify-between px-6 bg-zinc-950/20 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    {activeUser.imageUrl ? (
                      <img
                        src={activeUser.imageUrl}
                        alt={activeUser.name}
                        className="w-9 h-9 rounded-full object-cover border border-zinc-900 shadow-sm"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs">
                        {activeUser.name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="font-bold text-xs text-zinc-200">{activeUser.name}</h3>
                      <p className="text-[10px] text-zinc-600 font-medium">
                        {onlineUsers.includes(activeUser._id) || activeUser.email === "ai@io.social" ? "Active now" : "Offline"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages logs */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => {
                    const isOwnMessage = message.senderId === loggedInUser._id;
                    return (
                      <div
                        key={message._id}
                        className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[65%] px-4 py-3 rounded-2xl shadow-lg border text-xs leading-relaxed transition-all ${
                            isOwnMessage
                              ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-br-none border-pink-600/20"
                              : "bg-zinc-900/60 border-zinc-800 text-zinc-300 rounded-bl-none"
                          }`}
                        >
                          <p className="break-words leading-relaxed font-light">{message.text}</p>
                          <p className={`text-[9px] mt-1 select-none font-medium text-right ${
                            isOwnMessage ? "text-pink-200/60" : "text-zinc-500"
                          }`}>
                            {new Date(message.createdAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Form Input */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-4 border-t border-zinc-900 bg-zinc-950/20 backdrop-blur-md flex gap-3"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-zinc-900/50 border border-zinc-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500/40 focus:ring-1 focus:ring-pink-500/20 font-medium transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold px-6 rounded-xl transition-all transform active:scale-95 text-xs shadow-md shadow-pink-500/10"
                  >
                    Send
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 gap-4 select-none animate-fade-in p-6">
                <div className="w-16 h-16 rounded-full bg-zinc-900/40 border border-zinc-800 flex items-center justify-center text-zinc-600 shadow-inner">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.2}
                    stroke="currentColor"
                    className="w-7 h-7"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                    />
                  </svg>
                </div>
                <h4 className="font-extrabold text-sm tracking-wide text-zinc-300">Your Conversations</h4>
                <p className="text-xs text-zinc-600 max-w-[240px] text-center leading-relaxed font-light">
                  Select a registered creator from the list to start a real-time instant chat.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Chat;
