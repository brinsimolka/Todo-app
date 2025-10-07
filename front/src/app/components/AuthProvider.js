"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Set to true initially
  const router = useRouter();

  // Check for token on client-side only
  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        setUser({ token });
      }
      setLoading(false); // Set loading to false once we have the check result
    }
  }, []);

  const login = async (email, password, name) => {
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3333/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });

      if (!response.ok) {
        throw new Error("Email ou mot de passe incorrect.");
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);
      setUser({ token: data.token });

      router.push("/dashboard");
    } catch (error) {
      alert(error.message);
    }

    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    router.push("/login");
  };

  if (loading) return <div>Loading...</div>; // Ensure loading state before rendering

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
