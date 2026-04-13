"use client";
import { signIn, signOut, useSession } from "next-auth/react";
import { useState } from "react";
import styles from "@/styles/usuario/AuthCard.module.css";
import { Fingerprint, LogOut, ShieldCheck } from "lucide-react";

export default function AuthButton() {
  const { data: session, status } = useSession();
  const [isHovered, setIsHovered] = useState(false);

  if (status === "loading") return null;

  // ESTADO: USUARIO LOGUEADO (Micro-Tarjeta Reflectante)
  if (session) {
    return (
      <div className={styles.floatingWrapper}>
        <div 
          className={styles.reflectiveCard}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Capas de Brillo Estático */}
          <div className={styles.sheen} />
          <div className={styles.noise} />
          
          <div className={styles.cardContent}>
            <div className={styles.userSection}>
              <div className={styles.avatarWrapper}>
                <img 
                  src={session.user?.image || "/default-avatar.png"} 
                  alt="Profile" 
                  className={styles.avatar} 
                />
                {/* Botón de Logout que aparece en Hover */}
                <button 
                  onClick={() => signOut()}
                  className={`${styles.logoutBtn} ${isHovered ? styles.showLogout : ""}`}
                  title="Cerrar Sesión"
                >
                  <LogOut size={16} strokeWidth={3} />
                </button>
              </div>
              
              <div className={styles.info}>
                <span className={styles.label}>OFORCE MEMBER</span>
                <h2 className={styles.userName}>{session.user?.name?.toUpperCase()}</h2>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <Fingerprint size={24} className={styles.fingerIcon} />
              <div className={styles.secureBadge}>
                <ShieldCheck size={12} />
                <span>SECURE ACCESS</span>
                <span className={styles.code}>ID-{session.user?.email?.slice(0, 4).toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ESTADO: INVITADO (Logo Oforce + Acceder)
return (
    <div className={styles.floatingWrapper}> {/* Añadí el wrapper aquí */}
      <button onClick={() => signIn("google")} className={styles.guestBtn}>
        <div className={styles.logoCircle}> {/* Corregí el nombre de la clase a logoCircle */}
          <img 
            src="logos/logo-principal.png" 
            alt="Oforce Logo" 
            className={styles.logoImg} 
          />
        </div>
        <span className={styles.btnText}>Acceder</span>
      </button>
    </div>
  );
}