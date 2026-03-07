import React, { useEffect } from "react";
import { Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getUsers, deleteUser } from "../redux/actions/auth";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CustomerManager() {
  const dispatch = useDispatch();

  const users = useSelector((state) => state?.authReducer?.users || []);

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const handleDelete = (id) => {
    window.location.reload();
    dispatch(deleteUser(id));
    toast.success("Customer deleted successfully ✅");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-purple-400 mb-1 tracking-wide">
          Customer Manager
        </h1>

        <p className="text-sm text-purple-200 mb-6">
          Number of Customers: {users.length}
        </p>

        {/* Customer List */}
        <div
          className="backdrop-blur-lg bg-white/5 border border-purple-900 
          rounded-2xl shadow-[0_0_25px_rgba(128,0,255,0.3)] overflow-hidden"
        >

          {users.length === 0 && (
            <p className="text-center py-6 text-purple-300">
              No customers found
            </p>
          )}

          {users.map((user) => (
            <div
              key={user._id}
              className="grid grid-cols-6 gap-4 items-center px-6 py-4 
              border-b border-purple-900/40 hover:bg-purple-900/20 
              transition duration-300"
            >

              {/* Avatar + Name */}
              <div className="col-span-2 flex items-center gap-4">

                <div
                  className="p-[2px] rounded-full 
                  bg-gradient-to-br from-purple-400 via-fuchsia-500 to-purple-700
                  shadow-[0_0_15px_rgba(168,85,247,0.7)]"
                >
                  <img
                    src={user.avatar}
                    alt={`${user.fname} ${user.lname}`}
                    className="w-12 h-12 rounded-full object-cover bg-black"
                  />
                </div>

                <div>
                  <p className="font-medium text-white">
                    {user.fname} {user.lname}
                  </p>

                  <p className="text-sm text-purple-300">
                    {user.email}
                  </p>
                </div>

              </div>

              {/* Country & State */}
              <div>
                <p className="text-purple-200">{user.country}</p>
                <p className="text-sm text-purple-400">{user.state}</p>
              </div>

              {/* City & Pincode */}
              <div>
                <p className="text-purple-200">{user.city}</p>
                <p className="text-sm text-purple-400">{user.pinCode}</p>
              </div>

              {/* Phone */}
              <div className="text-purple-200">
                {user.number}
              </div>

              {/* Delete Button */}
              <div className="flex justify-end">
                <button
                  onClick={() => handleDelete(user._id)}
                  className="p-2 rounded-lg 
                  bg-purple-900/40 hover:bg-red-600 
                  text-purple-300 hover:text-white
                  shadow-[0_0_10px_rgba(168,85,247,0.5)]
                  transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}