import React from "react";

const Profile = () => {
  return (
    <div className="min-h-screen bg-black flex justify-center items-start p-6">

      <div className="w-full max-w-3xl p-10 
    bg">

        {/* PROFILE SECTION */}
        <div className="flex flex-col items-center">

          {/* PROFILE IMAGE */}
          <div className="w-44 h-44 rounded-full p-[3px] 
          bg-gradient-to-br from-purple-400 via-fuchsia-500 to-purple-900">

            <div className="w-full h-full rounded-full overflow-hidden bg-black">
              <img
                src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1749013216/ynniuecslqywh7fchazf.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>

          </div>

          {/* NAME */}
          <h2 className="mt-6 text-3xl font-semibold text-purple-400 tracking-wide">
            Uzefa Qureshi
          </h2>

          {/* EMAIL */}
          <p className="text-purple-300 text-base mt-1">
            uzefa06@gmail.com
          </p>

          {/* ROLE & COUNTRY */}
          <div className="mt-4 flex items-center gap-4">

            <span className="px-5 py-1.5 text-sm rounded-full 
            bg-purple-600/20 text-purple-300 border border-purple-500 font-semibold">
              ADMIN
            </span>

            <span className="text-sm text-purple-400">
              Country: India
            </span>

          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-purple-900/40 my-8"></div>

        {/* ABOUT */}
        <p className="text-center text-purple-200 text-base leading-relaxed px-6">
        Inspired by the power of stories and knowledge, Book Hub brings together a wide collection of books from different genres and authors. From timeless classics to modern bestsellers, our platform is designed for readers who love to explore, learn, and get lost in the world of books.
        </p>

        {/* SHOW MORE */}
        <div className="text-center mt-6">
          <button className="text-purple-400 hover:text-purple-300 text-sm underline transition">
            Show more
          </button>
        </div>

      </div>

    </div>
  );
};

export default Profile;