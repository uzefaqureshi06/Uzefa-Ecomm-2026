import React, { useEffect } from "react";
import { Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { deleteOrder, getOrder } from "../redux/actions/orders";
import { toast } from "react-toastify";

const OrdersTable = () => {
  const dispatch = useDispatch();

  const orderData = useSelector((state) => state?.order?.orders);

  useEffect(() => {
    dispatch(getOrder());
  }, [dispatch]);

  console.log("Orders : ", orderData);
  const handleDelete = async (id) => {
    try {
      dispatch(deleteOrder(id));
      toast.success("Order Deleted Successfully ✅");

      setTimeout(() => {
        dispatch(getOrder());
      }, 1000);
    } catch (error) {
      console.log(error);
      toast.error("Order Deletion Failed ❌");
    }
  };

  return (
    <div className="bg-black text-white p-6 rounded-2xl ">
      {/* HEADER */}
      <h2 className="text-xl font-semibold text-purple-400 mb-1">
        Orders Data
      </h2>

      <p className="text-sm text-purple-200 mb-6">
        Number of Orders: {orderData?.length || 0}
      </p>

      {/* TABLE */}
      <div className="overflow-x-auto backdrop-blur-lg  rounded-xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left text-purple-300 border-b border-purple-900">
              <th className="py-3">Users</th>
              <th>Location</th>
              <th>City</th>
              <th>Quantity</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Mobile Number</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {orderData?.map((order) => (
              <tr
                key={order._id}
                className="border-b border-purple-900/40 hover:bg-purple-900/20 transition duration-300"
              >
                {/* USER */}
                <td className="py-4 flex items-center gap-3">
                  <img
                    src={order?.user?.avatar}
                    alt="avatar"
                    className="w-10 h-10 rounded-full border-2 border-purple-500 object-cover shadow-[0_0_10px_rgba(168,85,247,0.6)]"
                  />

                  <div>
                    <p className="font-medium text-white">
                      {order?.user?.fname} {order?.user?.lname}
                    </p>

                    <p className="text-sm text-purple-300">
                      {order?.user?.email}
                    </p>
                  </div>
                </td>

                {/* LOCATION */}
                <td>
                  <p className="text-purple-200">{order?.user?.country}</p>
                  <p className="text-sm text-purple-400">
                    {order?.user?.state}
                  </p>
                </td>

                {/* CITY */}
                <td>
                  <p className="text-purple-200">{order?.user?.city}</p>
                  <p className="text-sm text-purple-400">
                    {order?.user?.pinCode}
                  </p>
                </td>

                {/* QTY */}
                <td className="text-purple-200">{order?.products.length}</td>

                {/* PRICE */}
                <td className="text-purple-300 font-semibold">
                  ₹{order?.paymentInfo?.totalPrice}
                </td>

                {/* STATUS */}
                <td>
                  <span className="px-3 py-1 text-xs rounded-full bg-purple-500/10 text-purple-300 border border-purple-500">
                    {order?.status}
                  </span>
                </td>

                {/* PHONE */}
                <td className="text-purple-200">{order?.user?.number}</td>

                {/* DELETE */}
                <td>
                  <div
                    onClick={() => handleDelete(order._id)}
                    className="w-9 h-9 flex items-center justify-center rounded-lg 
                    bg-purple-900/40 text-red-400 cursor-pointer 
                    hover:bg-red-600 hover:text-white
                    shadow-[0_0_10px_rgba(168,85,247,0.5)] transition"
                  >
                    <Trash2 size={18} />
                  </div>
                </td>
              </tr>
            ))}

            {/* EMPTY STATE */}
            {orderData?.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center py-6 text-purple-300">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersTable;
