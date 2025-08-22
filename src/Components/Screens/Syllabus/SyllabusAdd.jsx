import React, { useState } from "react";
import CustomDrawer from "../../Form/drawer";
import { db } from "../../../config/firebase";
import { addDoc, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SyllabusAdd = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subName: "",
    userclass: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "syllabus"), formData);
      toast.success("✅ Syllabus Added Successfully!");

      // Reset form
      setFormData({ subName: "", userclass: "" });

      // Navigate after short delay
      setTimeout(() => {
        navigate("/syllabus/list");
      }, 1500);
    } catch (error) {
      console.error("Error adding syllabus:", error);
      toast.error("❌ Failed to add syllabus");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CustomDrawer />
      <div className="mt-10">
        <h1 className="text-3xl font-bold text-center mb-6">Add New Syllabus</h1>

        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6"
        >
          <div className="relative z-0 w-full mb-5 group">
            <input
              value={formData.subName}
              onChange={handleChange}
              type="text"
              id="subName"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 border-0 border-b-2 border-gray-300 focus:outline-none focus:border-blue-600 peer"
              placeholder=" "
              required
            />
            <label
              htmlFor="subName"
              className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-blue-600"
            >
              Subject Name
            </label>
          </div>

          <div className="relative z-0 w-full mb-5 group">
            <input
              value={formData.userclass}
              onChange={handleChange}
              type="text"
              id="userclass"
              className="block py-2.5 px-0 w-full text-sm text-gray-900 border-0 border-b-2 border-gray-300 focus:outline-none focus:border-blue-600 peer"
              placeholder=" "
              required
            />
            <label
              htmlFor="userclass"
              className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-blue-600"
            >
              Class
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`mt-5 w-full sm:w-auto px-6 py-2.5 rounded-lg text-white font-medium ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};

export default SyllabusAdd;
