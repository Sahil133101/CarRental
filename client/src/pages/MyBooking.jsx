import React, { useEffect, useState } from "react";
import { dummyMyBookingsData } from "../assets/assets";
import { Title } from "../component/Title";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const MyBooking = () => {
  const { axios, user, currency } = useAppContext();
  const [bookings, setBookings] = useState([]);

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get("/api/bookings/user");
      if (data.success) {
        setBookings(data.bookings);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    user && fetchMyBookings();
  }, [user]);

  return (
    <div className="px-6 lg:px-24 xl:px-32 md:px-16 text-sm max-w-7xl mt-16 2xl:px-48">
      <Title
        title="My-Bookings"
        subTitle="View and manage all your car bookings"
        align="left"
      />
      <div>
        {bookings.map((booking, index) => (
          <div
            key={booking._id || index}
            className="grid grid-cols-1 md:grid-cols-4 gap-6
              p-6 border border-borderColor rounded-lg mt-5 first:mt-12"
          >
            {/* car image */}
            <div className="md:col-span-1">
              <div className="rounded-md overflow-hidden mb-3">
                <img
                  src={booking.car.image}
                  alt={booking.car.name}
                  className="w-full h-auto aspect-video object-cover"
                />
              </div>
            </div>

            {/* booking info */}
            <div className="md:col-span-3 flex flex-col justify-between">
              {/* car details */}
              <div>
                <p className="text-lg font-medium">
                  {booking.car.brand} {booking.car.model}
                </p>
                <p className="text-gray-500">
                  {booking.car.model} • {booking.car.category} •{" "}
                  {booking.car.location}
                </p>
              </div>

              {/* booking details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                <div>
                  <p className="text-gray-500">Rental Price</p>
                  <p className="font-medium">₹{booking.price}</p>
                </div>
                <div>
                  <p className="text-gray-500">Rental Period</p>
                  <p className="font-medium">
                    {booking.pickupDate.split("T")[0]} →{" "}
                    {booking.returnDate.split("T")[0]}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Pickup Location</p>
                  <p className="font-medium">{booking.car.location}</p>
                </div>
                <div>
                  <p className="text-gray-500">Booking Date</p>
                  <p className="font-medium">
                    {booking.createdAt.split("T")[0]}
                  </p>
                </div>
              </div>

              {/* status */}
              <div className="flex items-center gap-2 mt-4">
                <p className="px-3 py-1.5 bg-light rounded">
                  Booking #{index + 1}
                </p>
                <p
                  className={`px-3 py-1 text-xs rounded-full ${
                    booking.status === "confirmed"
                      ? "bg-green-400/15 text-green-600"
                      : "bg-red-400/15 text-red-600"
                  }`}
                >
                  {booking.status}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBooking;
