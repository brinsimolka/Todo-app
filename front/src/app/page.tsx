// src/app/page.tsx
'use client'; // Important pour marquer ce fichier comme côté client

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/login'); // Redirige vers la page de connexion
  }, [router]);

  return <div>Chargement...</div>;
}
