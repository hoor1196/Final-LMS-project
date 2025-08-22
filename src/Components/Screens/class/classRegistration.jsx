// src/components/Screens/class/ClassRegistration.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomDrawer from "../../Form/drawer";
import { db } from "../../../config/firebase";
import { addDoc, collection } from "firebase/firestore";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const ClassAdd = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    className: "",
    section: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "classes"), formData);
      toast.success("✅ Class Registered Successfully!");
      setTimeout(() => navigate("/class/list"), 1500);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to register class!");
    }
  };

  return (
    <>
      <CustomDrawer />

      <ToastContainer position="top-right" autoClose={2000} />

      <div className="flex justify-center mt-8">
        <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-center text-[#2a9b42] mb-6">
            Add New Class
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Class Name */}
            <div>
              <label
                htmlFor="className"
                className="block text-sm font-medium text-gray-700"
              >
                Class Name
              </label>
              <input
                type="text"
                id="className"
                value={formData.className}
                onChange={(e) =>
                  setFormData({ ...formData, className: e.target.value })
                }
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-[#2a9b42] focus:border-[#2a9b42] sm:text-sm"
                placeholder="Enter class name"
                required
              />
            </div>

            {/* Section */}
            <div>
              <label
                htmlFor="section"
                className="block text-sm font-medium text-gray-700"
              >
                Section
              </label>
              <input
                type="text"
                id="section"
                value={formData.section}
                onChange={(e) =>
                  setFormData({ ...formData, section: e.target.value })
                }
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-[#2a9b42] focus:border-[#2a9b42] sm:text-sm"
                placeholder="Enter section"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2a9b42] text-white py-2 px-4 rounded-md hover:bg-[#238034] transition"
            >
              Save Class
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default ClassAdd;
