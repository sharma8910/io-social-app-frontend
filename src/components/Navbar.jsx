import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 h-16 bg-black/50 backdrop-blur-xl border-b border-zinc-900 flex items-center justify-between px-6 select-none">
      {/* Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 shadow-md shadow-pink-500/10">
          <span className="text-white text-lg font-bold tracking-tighter">io</span>
        </div>
        <span className="hidden sm:inline-block font-extrabold text-xl bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
          social
        </span>
      </div>

      {/* Search Input bar */}
      <div className="hidden md:flex items-center relative w-80">
        <span className="absolute left-3 text-zinc-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.602 10.602z"
            />
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search creators, hashtags, posts..."
          className="w-full bg-zinc-900/60 border border-zinc-800/80 text-white pl-10 pr-4 py-2 rounded-xl outline-none focus:border-pink-500/40 focus:ring-1 focus:ring-pink-500/20 text-xs font-medium placeholder-zinc-500 transition-all"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="px-5 py-2 text-xs font-bold rounded-full bg-zinc-900 border border-zinc-800/80 hover:border-pink-500/40 text-zinc-300 hover:text-white transition-all transform active:scale-95"
        >
          Log Out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;