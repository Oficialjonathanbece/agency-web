"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import styles from "@/styles/history/createPost.module.css";
import { CldUploadWidget } from 'next-cloudinary';

export default function CreatePost() {
  const { data: session } = useSession();
  const [formData, setFormData] = useState({ title: "", content: "", image_url: "" });

  if (!session) return null; // Si no hay sesión, el formulario ni siquiera se renderiza

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
  // VALIDACIÓN PREVIA EN EL FRONT
    if (!formData.title || !formData.content || !formData.image_url) {
      alert("¡Ey Jonathan! Falta completar el título, el contenido o subir la foto.");
      return;
    }
    try {
      const res = await fetch("http://127.0.0.1:8000/posts/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("¡Hito publicado con éxito!");
        window.location.reload(); // Recargamos para ver el nuevo post
      }
    } catch (error) {
      console.error("Error al publicar:", error);
    }
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h3 className={styles.formTitle}>Compartir un hito de Oforce</h3>
      
      <input 
        type="text" 
        placeholder="Título del hito..." 
        className={styles.input}
        value={formData.title}
        onChange={(e) => setFormData({...formData, title: e.target.value})}
        required
      />
      
      <textarea 
        placeholder="¿Qué sucedió hoy en la historia?" 
        className={styles.textarea}
        value={formData.content}
        onChange={(e) => setFormData({...formData, content: e.target.value})}
        required
      />

      {/* WIDGET DE CLOUDINARY */}
      <CldUploadWidget 
        uploadPreset="oforce_preset" 
        onSuccess={(result: any) => {
          // Usamos una función de actualización para no perder los textos previos
          setFormData((prev) => ({ ...prev, image_url: result.info.secure_url }));
        }}
      >
        {({ open }) => (
          <button type="button" className={styles.uploadBtn} onClick={() => open()}>
            {formData.image_url ? "✅ Imagen Cargada" : "📸 Subir Imagen"}
          </button>
        )}
      </CldUploadWidget>
      {formData.image_url && (
      <div className={styles.previewContainer}>
        <img 
          src={formData.image_url} 
          alt="Vista previa del hito" 
          className={styles.previewImage} 
        />
      </div>
)}


      <button type="submit" className={styles.submitBtn}>
        Publicar en la Historia
      </button>
    </form>
  );
}