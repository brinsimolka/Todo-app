"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Container, TextField, Button, Typography, Paper, Link, Alert } from "@mui/material";
import axios from "../lib/axios";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [name, setName] = useState("");

  // Function to handle login
  const handleLogin = async () => {
    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    try {
      const response = await axios.post("/auth/signin", { email, password,name });
      if (response.status === 201) {
        localStorage.setItem('authToken', response.data.access_token); // Store token
        router.push("/dashboard"); // Redirect to dashboard
      }
    } catch (err) {
      setError("Email ou mot de passe incorrect.");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8, display: "flex", justifyContent: "center" }}>
      <Paper sx={{ p: 4, borderRadius: 2, boxShadow: 3, bgcolor: "#f5f5f5", textAlign: "center", width: "100%" }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold", color: "#1976d2" }}>
          Connexion
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <TextField
          label="Email"
          type="email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Mot de passe"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          label="Nom"
          type="text"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)} // Corrected state update
          sx={{ mb: 2 }}
        />

        <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>
          Se connecter
        </Button>
        <Typography sx={{ mt: 2 }}>
        <Link href="/register" underline="hover" color="primary">
            Je n’ai pas de compte
          </Link>

        </Typography>
      </Paper>
    </Container>
  );
}
