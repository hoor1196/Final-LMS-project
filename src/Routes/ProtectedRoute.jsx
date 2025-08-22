import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { CircularProgress, Box } from "@mui/material";

const ProtectedRoute = () => {
  const { user, loading } = useSelector((s) => s.auth);

// Agar auth loading ho rahi hai
if (loading) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CircularProgress />
    </Box>
  );
}

// Agar user login nahi hai to redirect karo
if (!user) {
  return <Navigate to="/login" replace state={{ from: location }} />;
}

// Agar login hai to child routes render karo
return <Outlet />;
}

export default ProtectedRoute;

