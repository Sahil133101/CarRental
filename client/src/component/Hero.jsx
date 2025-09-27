import React, { useState } from "react";
import { assets, cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { motion } from "motion/react";
const Hero = () => {
  const [pickUpLocation, setpickUpLocation] = useState("");
  const { pickupDate, setpickupDate, returnDate, setReturnDate, navigate } =
    useAppContext();
  const handleSearch = (e) => {
    e.preventDefault();
    navigate(
      "/cars?pickupLocation=" +
        pickUpLocation +
        "&pickupDate=" +
        pickupDate +
        "&returnDate=" +
        returnDate
    );
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="h-screen flex flex-col items-center justify-center gap-14 bg-light
     text-center "
    >
      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-4xl md:text-5xl font-semibold"
      >
        Dreams Cars on Rent
      </motion.h1>
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row items-start md:items-center
  justify-between p-6 rounded-lg md:rounded-full w-[90%] sm:w-[95%] md:w-full max-w-3xl
  bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]"
        action=""
      >
        <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8">
          <div className="flex flex-col items-start gap-2">
            <select
              required
              value={pickUpLocation}
              onChange={(e) => setpickUpLocation(e.target.value)}
            >
              <option value="">Pickup Location</option>
              {cityList.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <p className="px-1 text-sm text-gray-500">
              {pickUpLocation ? pickUpLocation : "Please Select locations"}
            </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <label htmlFor="pickup-date">Pick-up Date</label>
            <input
              value={pickupDate}
              onChange={(e) => setpickupDate(e.target.value)}
              type="date"
              id="pickup-date"
              min={new Date().toISOString().split("T")[0]}
              className="text-sm text-gray-500"
              required
            />
          </div>
          {/* <div className="flex flex-col items-start gap-2">
            <label htmlFor="return-date">Return Date</label>
            <input
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              type="date"
              id="return-date"
              className="text-sm text-gray-500"
              required
            />
          </div> */}
          <div className="flex flex-col items-start gap-2">
            <label htmlFor="return-date">Return Date</label>
            <input
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              type="date"
              id="return-date"
              min={pickupDate || new Date().toISOString().split("T")[0]}
              className="text-sm text-gray-500"
              required
            />
          </div>

          <button
            className="flex items-center justify-center dap-1 px-9 py-3
          max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full
          cursor-pointer"
          >
            <img src={assets.search_icon} alt="" className="brihtness-300" />
            Search
          </button>
        </div>
      </form>
      <img src={assets.main_car} alt="car" className="max-h-74" />
    </motion.div>
  );
};

export default Hero;
