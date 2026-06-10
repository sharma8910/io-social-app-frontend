import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert("Please select an image file to upload.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const data = new FormData();
      data.append("caption", caption);
      data.append("image", imageFile);

      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/posts`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      navigate("/");
    } catch (error) {
      console.error("Failed to create post:", error);
      alert(error.response?.data?.message || "Failed To Create Post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex-1 h-[calc(100vh-64px)] overflow-y-auto bg-gradient-to-b from-zinc-950 via-black to-zinc-950 flex items-center justify-center px-4 py-8 relative">
          
          {/* Subtle Background Glows */}
          <div className="absolute top-20 left-48 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] select-none"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-600/10 rounded-full blur-[100px] select-none"></div>

          <div className="relative w-full max-w-xl z-10">
            {/* Card Frame border glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>

            {/* Inner Glass Card */}
            <div className="relative bg-zinc-950/60 backdrop-blur-2xl border border-zinc-900 rounded-3xl p-8 shadow-2xl flex flex-col gap-6 select-none">
              
              <div className="text-center">
                <h1 className="text-3xl font-extrabold tracking-tight">
                  Create New Post
                </h1>
                <p className="text-zinc-500 text-xs mt-1.5 font-light">
                  Share your visual creations and stories
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Caption Input */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
                    Caption
                  </label>
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Write an interesting caption..."
                    required
                    className="w-full bg-zinc-900/50 border border-zinc-800/80 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/30 transition-all text-sm font-medium"
                  />
                </div>

                {/* Drag and Drop Zone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wide">
                    Post Image
                  </label>
                  
                  <div className="relative border-2 border-dashed border-zinc-800 hover:border-pink-500/40 rounded-2xl p-5 transition-all bg-zinc-900/20 flex flex-col items-center justify-center cursor-pointer min-h-[160px] group/upload">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      required={!previewUrl}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    
                    {previewUrl ? (
                      <div className="w-full flex flex-col items-center">
                        <img
                          src={previewUrl}
                          alt="preview upload"
                          className="w-full h-60 object-cover rounded-xl border border-zinc-800 shadow-md"
                        />
                        <p className="text-[10px] text-zinc-500 mt-2.5 group-hover/upload:text-pink-500 transition-colors">
                          Click to replace image file
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-zinc-500 gap-2">
                        <div className="w-10 h-10 rounded-full bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-center text-zinc-400 group-hover/upload:text-pink-500 group-hover/upload:border-pink-500/30 transition-colors">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                            />
                          </svg>
                        </div>
                        <span className="font-semibold text-xs text-zinc-300">
                          Select a photo
                        </span>
                        <span className="text-[10px] text-zinc-600 font-light">
                          PNG, JPG, or WEBP formats supported
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-pink-500/10 hover:shadow-pink-500/20 transform transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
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
                      Uploading image file...
                    </>
                  ) : (
                    "Publish Post"
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CreatePost;
