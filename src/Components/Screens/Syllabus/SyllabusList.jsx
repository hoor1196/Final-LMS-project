import React, { useEffect, useState } from "react";
import CustomDrawer from "../../Form/drawer";
import { db } from "../../../config/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import SubjectIcon from "@mui/icons-material/Subject";
import ClassIcon from "@mui/icons-material/Class";
import Swal from "sweetalert2";;
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SyllabusList = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch syllabus data
  const fetchData = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "syllabus"));
      const syllabusList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRows(syllabusList);
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to fetch syllabus data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Delete syllabus with confirmation
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This syllabus will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await deleteDoc(doc(db, "syllabus", id));
        toast.success("✅ Syllabus deleted successfully!");
        fetchData(); // refresh list
      } catch (error) {
        console.error(error);
        toast.error("❌ Failed to delete syllabus");
      }
    }
  };

  return (
    <>
      <CustomDrawer />

      {/* Header with Add Syllabus button */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#2a9b42" }}>
          Syllabus List
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/syllabus/add")}
          sx={{
            backgroundColor: "#2a9b42",
            color: "#fff",
            "&:hover": { backgroundColor: "#238034" },
          }}
        >
          Add Syllabus
        </Button>
      </div>

      {/* Loading State */}
      {loading ? (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <CircularProgress />
          <Typography variant="body1" sx={{ marginTop: "10px" }}>
            Loading syllabus...
          </Typography>
        </div>
      ) : rows.length === 0 ? (
        <Typography
          variant="h6"
          sx={{ textAlign: "center", marginTop: "40px", color: "gray" }}
        >
          No syllabus found. Add one!
        </Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="syllabus table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#2a9b42" }}>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
                  ID
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ color: "#fff", fontWeight: "bold" }}
                >
                  <SubjectIcon fontSize="small" /> Subject Name
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ color: "#fff", fontWeight: "bold" }}
                >
                  <ClassIcon fontSize="small" /> Class
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ color: "#fff", fontWeight: "bold" }}
                >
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
                  <TableCell component="th" scope="row">
                    {row.id}
                  </TableCell>
                  <TableCell align="right">{row.subName}</TableCell>
                  <TableCell align="right">{row.userclass}</TableCell>
                  <TableCell align="center">
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(row.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};

export default SyllabusList;
