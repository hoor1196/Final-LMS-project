import React, { useState } from "react";
import CustomDrawer from "../../Form/drawer";
import { db } from "../../../config/firebase";
import { addDoc, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TeacherAdd = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    qualification: "",
    gender: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "teacher"), formData);
      toast.success("✅ Teacher added successfully!", { autoClose: 2000 });
      setTimeout(() => navigate("/teacher/list"), 2000);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to add teacher", { autoClose: 2000 });
    }
  };

  return (
    <>
      <CustomDrawer />
      <ToastContainer position="top-right" autoClose={2000} />

      <div style={{ marginTop: "2.5rem" }}>
        <h1
          className="text-[2.5rem] p-[2rem]"
          style={{ textAlign: "center" }}
        >
          Teacher Registration Form
        </h1>

        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto grid gap-5"
        >
          {/* Name Fields */}
          <div className="grid md:grid-cols-2 gap-5">
            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              type="text"
              placeholder="First Name"
              className="input-field"
              required
            />
            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              type="text"
              placeholder="Last Name"
              className="input-field"
              required
            />
          </div>

          {/* Email */}
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Email"
            className="input-field"
            required
          />

          {/* Qualification */}
          <input
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            type="text"
            placeholder="Qualification"
            className="input-field"
            required
          />

          {/* Gender */}
          <div className="flex gap-5 items-center">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
                className="accent-[#2a9b42]"
                required
              />
              Male
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
                className="accent-[#2a9b42]"
              />
              Female
            </label>
          </div>

          <button
            type="submit"
            className="mt-5 text-white bg-[#2a9b42] hover:bg-[#238034] font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center"
          >
            Submit
          </button>
        </form>
      </div>

      {/* Tailwind Input Field Class */}
      <style>{`
        .input-field {
          block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600 peer;
        }
      `}</style>
    </>
  );
};

export default TeacherAdd;
