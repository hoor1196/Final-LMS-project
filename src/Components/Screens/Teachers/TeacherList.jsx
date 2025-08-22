import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  Typography,
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Class as ClassIcon,
  Male as MaleIcon,
  Female as FemaleIcon,
} from "@mui/icons-material";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import CustomDrawer from "../../Form/drawer";
import { db } from "../../../config/firebase";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TeacherList = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);

  // Fetch data
  const fetchData = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "teacher"));
      const teachers = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRows(teachers);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to fetch teachers");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Delete teacher
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      try {
        await deleteDoc(doc(db, "teacher", id));
        toast.success("✅ Teacher deleted successfully!");
        fetchData();
      } catch (error) {
        console.error(error);
        toast.error("❌ Failed to delete teacher");
      }
    }
  };

  return (
    <>
      <CustomDrawer />
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#2a9b42" }}>
          Teacher List
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/teacher/add")}
          sx={{
            backgroundColor: "#2a9b42",
            color: "#fff",
            "&:hover": { backgroundColor: "#238034" },
          }}
        >
          Add Teacher
        </Button>
      </div>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="teacher table">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#2a9b42" }}>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>ID</TableCell>
              <TableCell align="right" sx={{ color: "#fff", fontWeight: "bold" }}>
                <PersonIcon fontSize="small" /> First Name
              </TableCell>
              <TableCell align="right" sx={{ color: "#fff", fontWeight: "bold" }}>
                <PersonIcon fontSize="small" /> Last Name
              </TableCell>
              <TableCell align="right" sx={{ color: "#fff", fontWeight: "bold" }}>
                <EmailIcon fontSize="small" /> Email
              </TableCell>
              <TableCell align="right" sx={{ color: "#fff", fontWeight: "bold" }}>
                <ClassIcon fontSize="small" /> Qualification
              </TableCell>
              <TableCell align="right" sx={{ color: "#fff", fontWeight: "bold" }}>
                <MaleIcon fontSize="small" /> / <FemaleIcon fontSize="small" /> Gender
              </TableCell>
              <TableCell align="center" sx={{ color: "#fff", fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                sx={{
                  "&:last-child td, &:last-child th": { border: 0 },
                  "&:hover": { backgroundColor: "#f5f5f5" },
                }}
              >
                <TableCell component="th" scope="row">{row.id}</TableCell>
                <TableCell align="right">{row.firstName}</TableCell>
                <TableCell align="right">{row.lastName}</TableCell>
                <TableCell align="right">{row.email}</TableCell>
                <TableCell align="right">{row.qualification}</TableCell>
                <TableCell align="right">{row.gender}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => handleDelete(row.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default TeacherList;
