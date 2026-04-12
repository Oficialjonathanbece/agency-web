"use client";
import { useSession, signIn } from "next-auth/react";
import styles from "@/styles/history/reactionButton.module.css";
import { useState } from "react";

interface Props {
  postId: number;
  type: "SUPERLIKE" | "FIRE" | "SAD";
  count: number;
  label: string;
}

export default function ReactionButton({ postId, type, count, label }: Props) {
  const { data: session } = useSession();

  const [localCount, setLocalCount] = useState(count);
  const [isProcessing, setIsProcessing] = useState(false);

  const getEmoji = () => {
    if (type === "SUPERLIKE") return "⭐";
    if (type === "FIRE") return "🔥";
    return "😢"; // SAD
  };

  const handleReaction = async () => {
    if (!session) {
      // Si no hay sesión, lo mandamos a loguearse
      alert("¡Hola! Inicia sesión para reaccionar a nuestra historia.");
      signIn("google");
      return;
    }

    if (isProcessing) return;; // Evitar spam

    setIsProcessing(true);
    // ACTUALIZACIÓN OPTIMISTA: Subimos el número visualmente
    setLocalCount(prev => prev + 1);    

    // Si hay sesión, disparamos a Python
    try {
      await fetch("http://127.0.0.1:8000/posts/react", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          post_id: postId,
          user_id: (session.user as any).id, // El ID que guardamos en el login
          type: type
        }),
      });
      // Aquí podrías añadir una lógica para actualizar el contador localmente
    } catch (error) {
      console.error("Error al reaccionar:", error);
    }
  };

  return (
    <button 
      onClick={handleReaction}
      className={styles.reactionBtn}
      style={{ cursor: isProcessing ? 'wait' : 'pointer' }}
    >   
      <span className={styles.emoji}>{getEmoji()}</span>
      <span className={styles.count}>
        {localCount} {label}</span>
    </button>
  );
}