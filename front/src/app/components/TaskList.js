import React, { useState } from 'react';
import {
  List,
  ListItem,
  IconButton,
  Snackbar,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  Paper,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from '../lib/axios';

export default function TaskList({ tasks, onDeleteTask }) {
  const [openDialog, setOpenDialog] = useState(false); 
  const [taskToDelete, setTaskToDelete] = useState(null); 
  const [openSnackbar, setOpenSnackbar] = useState(false); 
  const [snackbarMessage, setSnackbarMessage] = useState(''); 

  const handleDeleteClick = (task) => {
    setTaskToDelete(task);
    setOpenDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (taskToDelete) {
      try {
        const response = await axios.delete(`/tasks/${taskToDelete.id}`);
        if (response.status === 200) {
          onDeleteTask(taskToDelete.id); // Call onDeleteTask directly
          setSnackbarMessage('✅ Tâche supprimée avec succès !');
          setOpenSnackbar(true);
        } else {
          throw new Error('Erreur lors de la suppression de la tâche');
        }
      } catch (error) {
        console.error(error);
        setSnackbarMessage('❌ Impossible de supprimer la tâche');
        setOpenSnackbar(true);
      }
    }
    setOpenDialog(false);
  };

  const handleCancelDelete = () => {
    setOpenDialog(false);
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 2, boxShadow: 3, mt: 3 }}>
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
        📋 Liste des tâches
      </Typography>
      <List>
        {tasks.map((task) => (
          <ListItem
            key={task.id}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              bgcolor: '#f9f9f9',
              mb: 1,
              p: 1.5,
              borderRadius: 1,
              boxShadow: 1,
            }}
          >
            <div>
              <Typography variant="subtitle1">{task.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {task.description}
              </Typography>
            </div>
            <IconButton
              edge="end"
              aria-label="delete"
              onClick={() => handleDeleteClick(task)}
              sx={{ color: 'red' }}
            >
              <DeleteIcon />
            </IconButton>
          </ListItem>
        ))}
      </List>

      <Dialog open={openDialog} onClose={handleCancelDelete}>
        <DialogTitle>❌ Supprimer cette tâche ?</DialogTitle>
        <DialogContent>
          <Typography variant="body1">Cette action est irréversible.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelDelete} color="primary">
            Annuler
          </Button>
          <Button onClick={handleConfirmDelete} color="secondary">
            Supprimer
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        message={snackbarMessage}
        onClose={() => setOpenSnackbar(false)}
      />
    </Paper>
  );
}
