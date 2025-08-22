// src/components/Screens/class/ClassList.jsx
import * as React from "react";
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
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import SchoolIcon from "@mui/icons-material/School";
import GroupsIcon from "@mui/icons-material/Groups";
import PersonIcon from "@mui/icons-material/Person";
import CustomDrawer from "../../Form/drawer";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../../../config/firebase";

import { useEffect, useState } from "react";

export default function ClassList() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);

  // Navigate to Add Class form
  const handleAddClass = () => {
    navigate("/class/add");
  };

  // Fetch Classes
  const getClasses = async () => {
    const querySnapshot = await getDocs(collection(db, "class"));
    const classData = querySnapshot.docs.map((doc) => ({
      ID: doc.id,
      ...doc.data(),
    }));
    setRows(classData);
  };

  useEffect(() => {
    getClasses();
  }, []);

  // Delete Class
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      await deleteDoc(doc(db, "class", id));
      setRows((prev) => prev.filter((cls) => cls.ID !== id)); // remove from UI
    }
  };

  return (
    <>
      <CustomDrawer />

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
          Class List
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddClass}
          sx={{
            backgroundColor: "#2a9b42",
            color: "#fff",
            "&:hover": { backgroundColor: "#238034" },
          }}
        >
          Add Class
        </Button>
      </div>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#2a9b42" }}>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>ID</TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                <SchoolIcon fontSize="small" /> Class Name
              </TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                <GroupsIcon fontSize="small" /> Section
              </TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                <PersonIcon fontSize="small" /> Class Teacher
              </TableCell>
              <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                <GroupsIcon fontSize="small" /> Strength
              </TableCell>
              <TableCell align="center" sx={{ color: "#fff", fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.ID}
                sx={{
                  "&:last-child td, &:last-child th": { border: 0 },
                  "&:hover": { backgroundColor: "#f5f5f5" },
                }}
              >
                <TableCell>{row.ID}</TableCell>
                <TableCell>{row.className}</TableCell>
                <TableCell>{row.section}</TableCell>
                <TableCell>{row.teacher}</TableCell>
                <TableCell>{row.strength}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => handleDelete(row.ID)}>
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
}
