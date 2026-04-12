import HistoryFeed from "@/components/history/HistoryFeed";
import AuthButton from "@/components/auth/AuthButton";
import styles from "@/styles/historia/historia.module.css"; // IMPORTACIÓN DEL MÓDULO
import Link from "next/link";
import CreatePost from "@/components/history/CreatePost";

export default function HistoriaPage() {
  return (
    
    <main className={styles.mainContainer}>
      <header className={styles.headerSection}>
        <div className={styles.headerContent}>
            <div className="hidden md:block"></div>

            {/* LOGO EN EL CENTRO */}
            <Link href="/">
              <img 
                src="/logos/logo-principal.png" 
                alt="Jonathan Bece Logo" 
                className={styles.logo} 
              />
            </Link>
            
            {/* BOTÓN A LA DERECHA */}
          <div className={styles.authBadge}>
            <AuthButton />
          </div>          
        </div>
      </header>

        {/* Título de la página debajo del Header centrado */}
      <div className="text-center py-12">
        <h1 className={styles.title} style={{ display: 'block', fontSize: '3.5rem' }}>
          NUESTRA HISTORIA
        </h1>
        <p className={styles.subtitle}>El camino de Oforce hacia el futuro digital.</p>
      </div>        

      {/* Contenedor de la Historia */}
      <section className={styles.feedSection}>
        <CreatePost />
        <HistoryFeed />
      </section>
      
      <footer className={styles.footer}>
        <p>© 2026 Oforce - Oficial Jonathan Bece</p>
      </footer>
    </main>
  );
}