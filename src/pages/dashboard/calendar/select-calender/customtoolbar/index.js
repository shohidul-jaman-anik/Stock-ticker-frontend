import React from "react";

const CustomToolbar = ({ label, onNavigate, view, onView }) => {
  return (
    <div className="flex sm:flex-row justify-between items-center mb-4">
      <div className="flex space-x-2 mb-2 sm:mb-0">
        <button
          onClick={() => onNavigate("TODAY")}
          className="btn-custom-today bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 focus:bg-[#000000] focus:text-white"
        >
          Today
        </button>
        <button
          onClick={() => onNavigate("PREV")}
          className="btn-custom-back bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 focus:bg-[#000000] focus:text-white"
        >
          {/* <ChevronLeftIcon className="h-5 w-5" /> */}
          Back
        </button>
        <button
          onClick={() => onNavigate("NEXT")}
          className="btn-custom-next bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 focus:bg-[#000000] focus:text-white"
        >
          {/* <ChevronRightIcon className="h-5 w-5" /> */}
          Next
        </button>
      </div>

      <h2 className="text-xl font-bold mb-2 sm:mb-0">{label}</h2>

      <div className="flex space-x-2">
        <button
          onClick={() => onView("month")}
          className={`btn-custom-month px-4 py-2 rounded-md ${
            view === "month"
              ? "bg-[#000000] text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Month
        </button>
        <button
          onClick={() => onView("week")}
          className={`btn-custom-week px-4 py-2 rounded-md ${
            view === "week"
              ? "bg-[#000000] text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Week
        </button>
        <button
          onClick={() => onView("day")}
          className={`btn-custom-day px-4 py-2 rounded-md ${
            view === "day"
              ? "bg-[#000000] text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Day
        </button>
        <button
          onClick={() => onView("agenda")}
          className={`btn-custom-agenda px-4 py-2 rounded-md ${
            view === "agenda"
              ? "bg-[#000000] text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          Agenda
        </button>
      </div>
    </div>
  );
};

export default CustomToolbar;