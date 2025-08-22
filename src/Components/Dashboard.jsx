// src/pages/Dashboard.jsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slice/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CustomDrawer from "../Components/Form/drawer";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
   
dispatch(logout());
    toast.info("Logged out successfully 👋");
    navigate("/login");
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* Drawer */}
      <CustomDrawer />

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Welcome, {user?.name || "User"}!
        </Typography>

        <Typography variant="body1" sx={{ mb: 3 }}>
          This is your dashboard. Use the navigation drawer to access different sections.
        </Typography>

        <Button
          variant="contained"
          color="error"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
};

export default Dashboard;
