const RightSidebar = ({ users = [] }) => {
  

  return (
    <div className="w-80 h-[calc(100vh-64px)] overflow-y-auto p-5 flex flex-col gap-6">

      {/* Suggested Users */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
        <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
          Suggested for you
        </h3>

        <div className="flex flex-col gap-4">

          {users.length === 0 ? (
            <p className="text-zinc-500 text-sm">
              No suggestions available
            </p>
          ) : (
            users.map((user) => (
              <div
                key={user._id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">

                  {/* Profile Image */}
                  {user.imageUrl ? (
                    <img
                      src={user.imageUrl}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center font-bold text-sm text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <div>
                    <p className="text-white text-sm font-medium">
                      {user.name}
                    </p>

                    <p className="text-zinc-500 text-xs">
                      {user.email}
                    </p>
                  </div>

                </div>

                <button className="text-xs text-pink-500 border border-pink-500 hover:bg-pink-500 hover:text-white transition px-3 py-1 rounded-full">
                  Follow
                </button>

              </div>
            ))
          )}

        </div>
      </div>

      {/* Trending Tags */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

        <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
          Trending Tags
        </h3>

        <div className="flex flex-col gap-3">

          {[
            "#MumbaiRains",
            "#BuildInPublic",
            "#Photography",
            "#GoldenHour",
          ].map((tag) => (
            <div
              key={tag}
              className="flex items-center justify-between"
            >
              <p className="text-pink-400 font-medium text-sm">
                {tag}
              </p>

              <p className="text-zinc-500 text-xs">
                {Math.floor(Math.random() * 10 + 1)}K posts
              </p>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default RightSidebar;