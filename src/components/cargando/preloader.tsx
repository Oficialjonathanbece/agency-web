"use client";

import { useState, useEffect } from "react";
import styles from "@/styles/cargando/Preloader.module.css"; // Importamos el módulo

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800); 

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={styles.container}>
      <div className={styles.logoWrapper}>
        
       {/* LOGO REAL: Sustituye /images/logo.png por tu ruta real */}
        <div className={styles.imageContainer}>
          <img 
            src="/logos/logo-principal.png" 
            alt="Logo" 
            className={styles.mainLogo}
          />
        </div>

        {/* Texto Responsive (aquí sí podemos dejar Tailwind por comodidad) */}
        <h1 className={styles.brandText}>
          ELEVAMOS TU PROYECTO
        </h1>

        <div className={styles.line}></div>
      </div>
    </div>
  );
}