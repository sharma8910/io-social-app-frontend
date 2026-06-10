import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    seterror("");
    setLoading(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
    } catch (err) {
      console.error(err);
      seterror(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative px-4 overflow-hidden">
      {/* Background Mesh Gradient Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/15 rounded-full filter blur-[120px] animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-600/15 rounded-full filter blur-[120px] animate-blob animation-delay-2000"></div>
      <div className="absolute top-[30%] right-[20%] w-[300px] h-[300px] bg-blue-600/10 rounded-full filter blur-[100px] animate-blob animation-delay-4000"></div>

      {/* Main Login Card */}
      <div className="relative w-full max-w-md z-10">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 rounded-3xl blur opacity-25 hover:opacity-40 transition-opacity duration-500"></div>

        <div className="relative bg-zinc-950/60 backdrop-blur-2xl border border-zinc-800/80 p-8 md:p-10 rounded-3xl shadow-2xl flex flex-col gap-6">
          <div className="text-center">
            {/* Elegant brand logo placeholder */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 text-white font-bold text-2xl shadow-lg shadow-pink-500/20 mb-4 select-none">
              io
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Welcome back
            </h1>
            <p className="text-zinc-400 text-sm mt-1.5 font-light">
              Enter your details to access your account
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-200 text-xs px-4 py-3 rounded-xl flex items-center gap-2.5 animate-pulse">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 text-red-500 shrink-0"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800/80 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/30 transition-all text-sm font-medium"
                placeholder="name@company.com"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-zinc-300 tracking-wide uppercase">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-medium text-pink-500 hover:text-pink-400 transition-colors"
                >
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-800/80 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/30 transition-all text-sm font-medium"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-pink-500/20 transform transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Authenticating...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="flex flex-col gap-4 mt-2">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-zinc-800"></span>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[#0b0c10] px-3 text-zinc-500 uppercase tracking-widest font-semibold">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white rounded-xl py-2.5 hover:bg-zinc-800/50 transition-all font-medium text-xs">
                <span>Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white rounded-xl py-2.5 hover:bg-zinc-800/50 transition-all font-medium text-xs">
                <span>Github</span>
              </button>
            </div>
          </div>

          <div className="text-center pt-2 border-t border-zinc-900">
            <p className="text-zinc-400 text-xs font-light">
              Don't have an account?
              <a
                href="/register"
                className="ml-1.5 text-pink-500 hover:text-pink-400 font-semibold transition-colors"
              >
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
