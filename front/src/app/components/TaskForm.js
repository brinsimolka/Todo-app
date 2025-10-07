import React, { useState, useEffect } from 'react';
import { TextField, Button, Box, Snackbar, Alert } from '@mui/material';
import axios from '../lib/axios';

export default function TaskForm({ onAddTask }) {
  const [task, setTask] = useState('');
  const [description, setDescription] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddTask = async () => {
    if (task.trim() && !isSubmitting) {
      setIsSubmitting(true);
      
      try {
        const payload = { title: task, description: description || "" };
        console.log('Sending task data:', payload);

        const response = await axios.post('/tasks/create', payload);
        if (response.status === 201) {
          onAddTask(response.data);
          setTask('');
          setDescription('');
          setSnackbarMessage('✅ Tâche ajoutée avec succès !');
          setOpenSnackbar(true);
        } else {
          throw new Error('Erreur lors de l\'ajout de la tâche');
        }
      } catch (error) {
        console.error("Error adding task:", error.response?.data || error);
        setSnackbarMessage('❌ Impossible d\'ajouter la tâche');
        setOpenSnackbar(true);
      } finally {
        setIsSubmitting(false); // Reset submission state
      }
    }
  };

  useEffect(() => {
    // Reset state after successful task addition
    if (!isSubmitting && task && description) {
      setTask('');
      setDescription('');
    }
  }, [isSubmitting, task, description]);

  return (
    <Box
      component="form"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        p: 3,
        borderRadius: 2,
        boxShadow: 3,
        backgroundColor: 'white',
      }}
    >
      <TextField
        label="Ajouter une tâche"
        variant="outlined"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        fullWidth
      />
      <TextField
        label="Description (optionnelle)"
        variant="outlined"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        fullWidth
      />
      <Button
        variant="contained"
        color="primary"
        onClick={handleAddTask}
        disabled={isSubmitting}  // Disable button while submitting
        sx={{
          py: 1.5,
          fontSize: '1rem',
          fontWeight: 'bold',
          borderRadius: 1,
        }}
      >
        Ajouter la tâche
      </Button>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert severity={snackbarMessage.includes('❌') ? 'error' : 'success'}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
