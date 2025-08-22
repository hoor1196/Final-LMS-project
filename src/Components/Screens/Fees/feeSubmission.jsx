import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomDrawer from "../../Form/drawer";
const feeSubmission = () => {
  const [formData, setFormData] = useState({
    name: "",
    class: "",
    amount: "",
    method: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("✅ Payment submitted successfully!", {
      position: "top-center",
      autoClose: 2500,
    });

    setFormData({ name: "", class: "", amount: "", method: "" });
  };

  return (
    <>
      <CustomDrawer /> {/* ✅ Dashboard Drawer */}

      <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
        <div className="w-full max-w-lg bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
          {/* Title */}
          <h1 className="text-center text-3xl font-extrabold mb-8 text-[#2a9b42] tracking-wide">
            Fee Submission
          </h1>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Name */}
            <div>
              <label className="block mb-2 font-semibold text-[#2a9b42]">
                Student Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter student name"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2a9b42]"
              />
            </div>

            {/* Class */}
            <div>
              <label className="block mb-2 font-semibold text-[#2a9b42]">
                Class
              </label>
              <input
                type="text"
                name="class"
                value={formData.class}
                onChange={handleChange}
                placeholder="Enter class (e.g. 8th, 10th)"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2a9b42]"
              />
            </div>

            {/* Amount */}
            <div>
              <label className="block mb-2 font-semibold text-[#2a9b42]">
                Fee Amount *
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
                placeholder="Enter amount in PKR"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2a9b42]"
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="block mb-2 font-semibold text-[#2a9b42]">
                Payment Method *
              </label>
              <select
                name="method"
                value={formData.method}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#2a9b42]"
              >
                <option value="">-- Select Method --</option>
                <option value="Cash">💵 Cash</option>
                <option value="Bank Transfer">🏦 Bank Transfer</option>
                <option value="EasyPaisa">📱 EasyPaisa</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#2a9b42] hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition duration-300"
            >
              Submit Payment
            </button>
          </form>
        </div>

        <ToastContainer />
      </div>
    </>
  );
};

export default feeSubmission;
