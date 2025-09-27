// import React, { useEffect, useState } from "react";

// import { assets } from "../../assets/assets";
// import Title from "../../component/owner/Title";
// import { useAppContext } from "../../context/AppContext";
// import toast from "react-hot-toast";
// const ManageBooking = () => {
//   const { axios } = useAppContext();
//   const currency = import.meta.env.VITE_CURRENCY;
//   const [bookings, setbookings] = useState([]);
//   // const fetchOwnerBookings = async () => {
//   //   try {
//   //     const { data } = await axios.get("/api/bookings/owner");
//   //     data.success ? setbookings(data.bookings) : toast.error(data.message);
//   //   } catch (error) {
//   //     toast.error(error.message);
//   //   }
//   // };
//   const changeBookingStatus = async (bookingId, status) => {
//     try {
//       const token = localStorage.getItem("token");

//       const { data } = await axios.post(
//         "/api/bookings/owner/change-status",
//         { bookingId, status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (data.success) {
//         toast.success(data.message);
//         fetchOwnerBookings();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || error.message);
//     }
//   };

//   const fetchOwnerBookings = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const { data } = await axios.get("/api/bookings/owner", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (data.success) setbookings(data.bookings);
//       else toast.error(data.message);
//     } catch (error) {
//       toast.error(error.response?.data?.message || error.message);
//     }
//   };

//   // const changeBookingStatus = async (bookingId, status) => {
//   //   try {
//   //     const { data } = await axios.get("/api/bookings/owner", {
//   //       bookingId,
//   //       status,
//   //     });
//   //     if (data.success) {
//   //       toast.success(data.message);
//   //       fetchOwnerBookings();
//   //     } else {
//   //       toast.error(error.message);
//   //     }
//   //   } catch (error) {
//   //     toast.error(error.message);
//   //   }
//   // };
//   // const changeBookingStatus = async (bookingId, status) => {
//   //   try {
//   //     const token = localStorage.getItem("token");

//   //     const { data } = await axios.post(
//   //       "/api/bookings/owner/change-status",
//   //       { bookingId, status },
//   //       {
//   //         headers: {
//   //           Authorization: `Bearer ${token}`,
//   //         },
//   //       }
//   //     );

//   //     if (data.success) {
//   //       toast.success(data.message);
//   //       fetchOwnerBookings();
//   //     } else {
//   //       toast.error(data.message);
//   //     }
//   //   } catch (error) {
//   //     toast.error(error.response?.data?.message || error.message);
//   //   }
//   // };

//   useEffect(() => {
//     fetchOwnerBookings();
//   }, []);
//   return (
//     <div className="px-4 pt-10 md:px-10 w-full">
//       <Title
//         Title="Manage Bookings"
//         subTitle="Track all customer Bookings,approve or cancle requests and manage booking status"
//       />

//       <div className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
//         <table className="w-full border-collapse text-left text-sm text-gray-600">
//           <thead className="text-gray-500">
//             <tr>
//               <th className="p-3 font-medium">Car</th>
//               <th className="p-3 font-medium max-md:hidden">Date Range</th>
//               <th className="p-3 font-medium">Total</th>
//               <th className="p-3 font-medium max-md:hidden">Payment</th>
//               <th className="p-3 font-medium">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((booking, index) => (
//               <tr
//                 key={index}
//                 className="border-t border-borderColor text-gray-500"
//               >
//                 <td className="p-3 flex items-center gap-3">
//                   <img
//                     src={booking.car.image}
//                     alt=""
//                     className="h-12 w-12 aspect-square rounded-md object-cover"
//                   />
//                   <p className="font-medium max-md:hidden">
//                     {booking.car.brand} {booking.car.model}
//                   </p>
//                 </td>

//                 <td className="p-3 max-md:hidden">
//                   {booking.pickupDate.split("T")[0]} to{" "}
//                   {booking.returnDate.split("T")[0]}
//                 </td>

//                 <td className="p-3">
//                   {currency}
//                   {booking.price}
//                 </td>

//                 <td className="p-3 max-md:hidden">
//                   <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
//                     offline
//                   </span>
//                 </td>

//                 <td className="p-3">
//                   {booking.status === "pending" ? (
//                     <select
//                       onChange={(e) =>
//                         changeBookingStatus(booking._id, e.target.value)
//                       }
//                       className="border border-gray-300 rounded px-2 py-1 text-sm"
//                     >
//                       <option value="pending">Pending</option>
//                       <option value="Cancelled">Cancelled</option>
//                       <option value="confirmed">Confirmed</option>
//                     </select>
//                   ) : (
//                     <span
//                       className={`px-3 py-1 text-xs rounded-full ${
//                         booking.status === "confirmed"
//                           ? "bg-green-100 text-green-700"
//                           : booking.status === "Cancelled"
//                           ? "bg-red-100 text-red-700"
//                           : "bg-gray-100 text-gray-700"
//                       }`}
//                     >
//                       {booking.status}
//                     </span>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ManageBooking;
import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import Title from "../../component/owner/Title";
import toast from "react-hot-toast";

const ManageBooking = () => {
  const { axios } = useAppContext();
  const currency = import.meta.env.VITE_CURRENCY;
  const [bookings, setbookings] = useState([]);

  const fetchOwnerBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("/api/bookings/owner", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) setbookings(data.bookings);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.post(
        "/api/bookings/owner/change-status",
        { bookingId, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Title
        Title="Manage Bookings"
        subTitle="Track all customer Bookings, approve or cancel requests, and manage booking status"
      />
      <div className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Date Range</th>
              <th className="p-3 font-medium">Total</th>
              <th className="p-3 font-medium max-md:hidden">Payment</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking._id}
                className="border-t border-borderColor text-gray-500"
              >
                <td className="p-3 flex items-center gap-3">
                  <img
                    src={booking.car.image}
                    alt=""
                    className="h-12 w-12 aspect-square rounded-md object-cover"
                  />
                  <p className="font-medium max-md:hidden">
                    {booking.car.brand} {booking.car.model}
                  </p>
                </td>
                <td className="p-3 max-md:hidden">
                  {booking.pickupDate.split("T")[0]} to{" "}
                  {booking.returnDate.split("T")[0]}
                </td>
                <td className="p-3">
                  {currency}
                  {booking.price}
                </td>
                <td className="p-3 max-md:hidden">
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                    offline
                  </span>
                </td>
                <td className="p-3">
                  {booking.status === "pending" ? (
                    <select
                      onChange={(e) =>
                        changeBookingStatus(booking._id, e.target.value)
                      }
                      className="border border-gray-300 rounded px-2 py-1 text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="confirmed">Confirmed</option>
                    </select>
                  ) : (
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        booking.status === "confirmed"
                          ? "bg-green-100 text-green-700"
                          : booking.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {booking.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBooking;
