"use client";
import { useState, useEffect } from "react";
import { Container, Typography, Button, Paper } from "@mui/material";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import axios from "../lib/axios";
import { useRouter } from "next/navigation"; // Import useRouter

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const router = useRouter();  // Use router to redirect after logout

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      setUser({ 
        token, 
        email: localStorage.getItem('userEmail'),
        name: localStorage.getItem('userName')
      });
      fetchTasks();
    }
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get("/tasks/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks", error);
    }
  };

  const addTask = async (task) => {
    try {
      const payload = { title: task.title, description: task.description || "" };
      const response = await axios.post("/tasks/create", payload);
      if (response.status === 201) {
        fetchTasks();
      }
    } catch (error) {
      console.error("Error adding task", error);
    }
  };

  const deleteTask = (taskId) => {
    try {
      axios.delete(`/tasks/${taskId}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task", error);
    }
  };

  if (!user) {
    return (
      <Container sx={{ mt: 4, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Veuillez vous connecter pour accéder au dashboard.
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Paper sx={{ p: 4, borderRadius: 2, boxShadow: 3, maxWidth: 500, width: "100%", textAlign: "center" }}>
        <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold", color: "#1976d2" }}>
          Bienvenue, {user.name}
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => {
            localStorage.removeItem('authToken');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            setUser(null);
            router.push("/login");  // Redirect to login page after logging out
          }}
          sx={{ mb: 3 }}
        >
          Déconnexion
        </Button>

        <TaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} onDeleteTask={deleteTask} />
      </Paper>
    </Container>
  );
}
