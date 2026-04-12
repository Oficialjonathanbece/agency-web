"use client";
import { useState } from "react";
import styles from "@/styles/formularios/ContactPage.module.css";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    const res = await fetch("/api/send", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  };

  return (
    <section id="formulario-contacto" className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input type="text" name="name" placeholder="Tu Nombre" required className={styles.input} />
        <input type="email" name="email" placeholder="Tu Email" required className={styles.input} />
        
        <select name="projectType" className={styles.select} required>
          <option value="">Tipo de Proyecto</option>
          <option value="Web Design">Desarrollo Web</option>
          <option value="Motion Graphics">Motion Graphics</option>
          <option value="Video Film">Producción de Video</option>
        </select>

        <textarea name="message" placeholder="Cuéntame sobre tu idea..." required className={styles.textarea} />

        <button type="submit" disabled={status === "sending"} className={styles.button}>
          {status === "sending" ? "Enviando..." : "Enviar Propuesta"}
        </button>

        {status === "success" && <p className={styles.success}>¡Mensaje enviado con éxito! Te contactaré pronto.</p>}
      </form>
    </section>
  );
}