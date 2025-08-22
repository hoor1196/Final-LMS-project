import React from 'react'
import CustomDrawer from "../../Form/drawer";

import { useNavigate } from 'react-router-dom'

const classes = [
  { name: 'Class 1', monthly: 500, yearly: 6000, color: 'bg-[#2a9b42]' },
  { name: 'Class 2', monthly: 550, yearly: 6600, color: 'bg-[#2a9b42]' },
  { name: 'Class 3', monthly: 600, yearly: 7200, color: 'bg-[#2a9b42]' },
  { name: 'Class 4', monthly: 650, yearly: 7800, color: 'bg-[#2a9b42]' },
  { name: 'Class 5', monthly: 700, yearly: 8400, color: 'bg-[#2a9b42]' },
]

const feeVoucher = () => {
  const navigate = useNavigate();

  const handlePayNow = () => {
    navigate('/fee/submission'); // Route check karein
  }

  return (
    <>
      <CustomDrawer />

      <div className="flex flex-col items-center gap-6 bg-gray-100 dark:bg-gray-900 p-6 min-h-screen">
        {/* Main Heading */}
        <h1 className="text-[#2a9b42] text-5xl font-extrabold tracking-wide font-serif text-center">
          Fees Voucher
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
          Select your class and proceed with payment
        </p>

        {classes.map((cls, index) => (
          <div
            key={index}
            className="w-full max-w-3xl bg-white border border-gray-200 rounded-xl shadow-lg dark:bg-gray-800 dark:border-gray-700 overflow-hidden transition-transform transform hover:scale-[1.02]"
          >
            {/* Colored Header */}
            <div className={`${cls.color} text-white text-center py-4 text-2xl font-bold`}>
              {cls.name}
            </div>

            <div className="p-6">
              <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">
                <li className="py-4 flex justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">Monthly Fee</p>
                    <p className="text-lg text-gray-500 dark:text-gray-400 mt-1">Yearly Fee</p>
                  </div>
                  <div className="flex-1 min-w-0 text-right">
                    <p className="text-lg font-semibold text-gray-900 dark:text-white">RS:{cls.monthly}</p>
                    <p className="text-lg text-gray-500 dark:text-gray-400 mt-1">RS:{cls.yearly}</p>
                  </div>
                </li>
              </ul>

              {/* Full-width Button */}
              <div className="mt-6">
                <button
                  onClick={handlePayNow}
                  className="w-full bg-[#2a9b42] text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300"
                >
                  Pay Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default feeVoucher
