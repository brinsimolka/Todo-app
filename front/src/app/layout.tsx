import React, { ReactNode } from "react";
import { Inter } from "next/font/google"; // Facultatif pour une police
import { CssBaseline } from "@mui/material";
import { AuthProvider } from "./components/AuthProvider";


const inter = Inter({ subsets: ["latin"] }); // Facultatif

interface LayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="UTF-8" />
        <meta name="description" content="Application pour gérer vos tâches à faire" />
        <title>Ma To-Do App</title>
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <CssBaseline />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
