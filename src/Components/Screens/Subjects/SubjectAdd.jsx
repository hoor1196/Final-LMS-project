import React, { useState } from "react";
import CustomDrawer from "../../Form/drawer";
import { db } from "../../../config/firebase";
import { addDoc, collection } from "firebase/firestore";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const SubjectAdd = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    subName: "",
    userclass: "",
    group: "",
  });

  // ✅ single change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "subject"), formData);
      toast.success("✅ Subject Added Successfully!", {
        position: "top-right",
        autoClose: 2000,
        onClose: () => navigate("/sub/list"),
      });
      setFormData({ subName: "", userclass: "", group: "" });
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to add subject", { position: "top-right", autoClose: 2000 });
    }
  };

  return (
    <>
      <CustomDrawer />
      <div className="mt-10">
        <h1 className="text-3xl font-bold text-center mb-6">Add Subject</h1>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
          {/* Subject Name */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subject Name
            </label>
            <input
              onChange={handleChange}
              value={formData.subName}
              type="text"
              name="subName"
              required
              className="block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>

          {/* Class */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Class
            </label>
            <input
              onChange={handleChange}
              value={formData.userclass}
              type="text"
              name="userclass"
              required
              className="block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>

          {/* Group */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Group
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="group"
                  value="general group"
                  checked={formData.group === "general group"}
                  onChange={handleChange}
                  className="accent-green-600"
                />
                General Science
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="group"
                  value="pre-engineering"
                  checked={formData.group === "pre-engineering"}
                  onChange={handleChange}
                  className="accent-green-600"
                />
                Pre-Engineering
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-all"
          >
            Submit
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};

export default SubjectAdd;
