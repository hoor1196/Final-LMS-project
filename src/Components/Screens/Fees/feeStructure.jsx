import React from "react";
import CustomDrawer from "../../Form/drawer";


const classes = [
  { name: "Class 1", monthly: 500, yearly: 6000, color: "from-green-500 to-green-700" },
  { name: "Class 2", monthly: 550, yearly: 6600, color: "from-green-500 to-green-700" },
  { name: "Class 3", monthly: 600, yearly: 7200, color: "from-green-500 to-green-700" },
  { name: "Class 4", monthly: 650, yearly: 7800, color: "from-green-500 to-green-700" },
  { name: "Class 5", monthly: 700, yearly: 8400, color: "from-green-500 to-green-700" },
];

const feeStructure = () => {
  return (
    <>
      <CustomDrawer />

      <div className="flex flex-col items-center gap-8 bg-gray-100 dark:bg-gray-900 p-8 min-h-screen">
        {/* Page Heading */}
        <h1 className="text-[#2a9b42] text-5xl font-extrabold tracking-wide mb-6 font-serif drop-shadow-md">
          Fee Structure
        </h1>

        {classes.map((cls, index) => (
          <div
            key={index}
            className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl dark:bg-gray-800 dark:border-gray-700 overflow-hidden"
          >
            {/* Gradient Header */}
            <div
              className={`bg-gradient-to-r ${cls.color} text-white text-center py-5 text-2xl font-bold tracking-wide`}
            >
              {cls.name}
            </div>

            {/* Fee Details */}
            <div className="p-6">
              <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  Monthly Fee
                </p>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-200">
                  Rs. {cls.monthly}
                </p>
              </div>
              <div className="flex justify-between items-center py-2">
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  Yearly Fee
                </p>
                <p className="text-lg font-bold text-gray-800 dark:text-gray-200">
                  Rs. {cls.yearly}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default feeStructure;
