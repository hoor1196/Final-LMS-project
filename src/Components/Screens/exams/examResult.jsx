// src/components/Screens/exams/examresult.jsx

import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../../config/firebase";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  CssBaseline,
} from "@mui/material";
import { Delete, Numbers, Person, Class, MenuBook, Grade } from "@mui/icons-material";
import CustomDrawer from "../../Form/drawer";

function ExamResult() {
  const [exams, setExams] = useState([]);
  const navigate = useNavigate();

  // Fetch exams
  const fetchExams = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "exams"));
      setExams(
        querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    } catch (error) {
      console.error("Error fetching exams:", error);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  // Delete exam
  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "exams", id));
      setExams((prev) => prev.filter((e) => e.id !== id));
    } catch (error) {
      console.error("Error deleting exam:", error);
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <CustomDrawer />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
          minHeight: "100vh",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 24px",
            background: "linear-gradient(135deg, #396afc, #2948ff)",
            borderRadius: "8px",
            marginBottom: 3,
          }}
        >
          <Typography variant="h5" sx={{ color: "#fff", fontWeight: "bold" }}>
            Exam List
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#fff",
              color: "#396afc",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#f0f0f0",
              },
            }}
            onClick={() => navigate("/exam/resultadd")}
          >
            Add Exam
          </Button>
        </Box>

        {/* Table */}
        <TableContainer
          component={Paper}
          sx={{
            mt: 2,
            overflowX: "auto",
            borderRadius: "8px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell><Numbers sx={{ verticalAlign: "middle", mr: 1 }} /> <b>Roll No</b></TableCell>
                <TableCell><Person sx={{ verticalAlign: "middle", mr: 1 }} /> <b>Name</b></TableCell>
                <TableCell><Class sx={{ verticalAlign: "middle", mr: 1 }} /> <b>Class</b></TableCell>
                <TableCell><MenuBook sx={{ verticalAlign: "middle", mr: 1 }} /> <b>Subject</b></TableCell>
                <TableCell><b>Marks</b></TableCell>
                <TableCell><b>Total</b></TableCell>
                <TableCell><Grade sx={{ verticalAlign: "middle", mr: 1 }} /> <b>Grade</b></TableCell>
                <TableCell><b>Actions</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {exams.length > 0 ? (
                exams.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>{e.rollNumber}</TableCell>
                    <TableCell>{e.studentName}</TableCell>
                    <TableCell>{e.className}</TableCell>
                    <TableCell>{e.subject}</TableCell>
                    <TableCell>{e.marksObtained}</TableCell>
                    <TableCell>{e.totalMarks}</TableCell>
                    <TableCell>{e.grade}</TableCell>
                    <TableCell>
                      <Button color="error" onClick={() => handleDelete(e.id)}>
                        <Delete />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No exam records found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}

export default ExamResult;
