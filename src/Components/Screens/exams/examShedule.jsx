// src/components/Screens/exams/examShedule.jsx
import React from "react";
import CustomDrawer from "../../Form/drawer";
import {
  Box,
  CssBaseline,
  Typography,
  Grid,
  Card,
  CardContent,
  Divider,
} from "@mui/material"; // ✅ removed leading space
import { AccessTime, Event, MenuBook, Class } from "@mui/icons-material";

function ExamSchedule() {
  const schedule = [
    { id: 1, subject: "Mathematics", className: "10th Grade", date: "2025-09-01", time: "09:00 AM - 12:00 PM", duration: "3 Hours" },
    { id: 2, subject: "English", className: "10th Grade", date: "2025-09-03", time: "09:00 AM - 12:00 PM", duration: "3 Hours" },
    { id: 3, subject: "Physics", className: "10th Grade", date: "2025-09-05", time: "02:00 PM - 05:00 PM", duration: "3 Hours" },
    { id: 4, subject: "Chemistry", className: "10th Grade", date: "2025-09-07", time: "09:00 AM - 12:00 PM", duration: "3 Hours" },
    { id: 5, subject: "Computer Science", className: "10th Grade", date: "2025-09-09", time: "02:00 PM - 05:00 PM", duration: "3 Hours" },
    { id: 6, subject: "Urdu", className: "10th Grade", date: "2025-09-11", time: "09:00 AM - 12:00 PM", duration: "3 Hours" },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <CustomDrawer />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          background: "linear-gradient(135deg, #f9fbfd, #eef2f3)",
          minHeight: "100vh",
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", mb: 3, color: "#2c3e50", textAlign: "center", letterSpacing: 1 }}
        >
          Exam Schedule
        </Typography>

        <Grid container spacing={3}>
          {schedule.map((exam) => (
            <Grid item xs={12} sm={6} md={4} key={exam.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 10px 28px rgba(0,0,0,0.2)",
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, color: "#34495e" }}>
                    {exam.subject}
                  </Typography>
                  <Divider sx={{ mb: 2 }} />

                  <Typography sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <MenuBook sx={{ fontSize: 20, mr: 1, color: "#2980b9" }} />
                    <b>Class:</b>&nbsp; {exam.className}
                  </Typography>

                  <Typography sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <Event sx={{ fontSize: 20, mr: 1, color: "#27ae60" }} />
                    <b>Date:</b>&nbsp; {exam.date}
                  </Typography>

                  <Typography sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                    <AccessTime sx={{ fontSize: 20, mr: 1, color: "#8e44ad" }} />
                    <b>Time:</b>&nbsp; {exam.time}
                  </Typography>

                  <Typography sx={{ display: "flex", alignItems: "center" }}>
                    <Class sx={{ fontSize: 20, mr: 1, color: "#e67e22" }} />
                    <b>Duration:</b>&nbsp; {exam.duration}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default ExamSchedule;
