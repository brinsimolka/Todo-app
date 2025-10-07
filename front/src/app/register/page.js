"use client";

import { useAuth } from "@/app/components/AuthProvider";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, TextField, Container, Typography, Box, Alert } from "@mui/material";
import axios from "../lib/axios"; 

export default function Register() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleRegister = async () => {
    if (email.trim() === '') {
      setError("L'email est requis.");
    } else if (password.trim() === '') {
      setError("Le mot de passe est requis.");
    } else {
      setError(null);
  
      try {
        const response = await axios.post("/auth/signup", { email, password, name });
        if (response.status === 201) {
          login(email, password, name);
          router.push("/dashboard");
        }
      } catch (err) {
        if (err.response && err.response.status === 403) {
          setError("Cet email est déjà utilisé.");
        } else {
          setError("Erreur lors de l'inscription. Veuillez réessayer.");
        }
      }
      
    }
  };
  

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, p: 4, borderRadius: 2, boxShadow: 3, bgcolor: 'white', textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold', color: '#1976d2' }}>
          Inscription
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        <TextField
          fullWidth
          label="Email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          sx={{ mb: 2 }}
        />
        
        <TextField
          fullWidth
          label="Mot de passe"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          sx={{ mb: 2 }}
        />
        
        <TextField
          label="Nom"
          type="text"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />
        
        <Button
          variant="contained"
          fullWidth
          onClick={handleRegister}
          sx={{ mb: 2 }}
        >
          S'inscrire
        </Button>
        
        <Button
          variant="text"
          fullWidth
          onClick={() => router.push('/login')}
        >
          Déjà inscrit ? Connexion
        </Button>
      </Box>
    </Container>
  );
}
