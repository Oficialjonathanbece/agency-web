"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div style={{ color: 'white', padding: '20px' }}>
        <p>Bienvenido, {session.user?.name}</p>
        <button 
          onClick={() => signOut()}
          style={{ background: '#facc15', color: '#000', padding: '10px', border: 'none', cursor: 'pointer' }}
        >
          Cerrar Sesión
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
    <button 
      onClick={() => signIn("google")}
      className="text-[11px] uppercase tracking-tighter text-zinc-500 hover:text-red-500 transition-colors mt-1"
      style={{ background: '#facc15', color: '#000', padding: '10px', fontWeight: 'bold', cursor: 'pointer' }}
    >
      Iniciar Sesión con Google
    </button>
    </div>
  );
}