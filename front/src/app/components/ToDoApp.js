"use client";
import { useState, useEffect } from "react";
import { Typography, Box, Paper } from "@mui/material";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import axios from "../lib/axios";

export default function ToDoApp() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get("/tasks/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement des tâches", error);
    }
  };

  const addTask = async (task) => {
    if (!task.trim()) return;

    try {
      const response = await axios.post("/tasks/create", { task });
      setTasks((prevTasks) => [...prevTasks, response.data]);
    } catch (error) {
      console.error("Erreur lors de l'ajout de la tâche", error);
    }
  };

  const deleteTask = async (index) => {
    const taskToDelete = tasks[index];

    try {
      await axios.delete(`/tasks/${taskToDelete.id}`);
      setTasks(tasks.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Erreur lors de la suppression de la tâche", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 4 }}>
      <Paper sx={{ p: 4, borderRadius: 2, boxShadow: 3, maxWidth: 400, width: "100%" }}>
        <Typography variant="h4" sx={{ textAlign: "center", mb: 3, fontWeight: "bold", color: "#1976d2" }}>
          📝 Ma To-Do List
        </Typography>
        <TaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} onDeleteTask={deleteTask} />
      </Paper>
    </Box>
  );
}
