import ContactForm from "@/components/formularios/ContactForm";
import styles from "@/styles/formularios/ContactPage.module.css";
import Link from "next/link";

export default function ContactoPage() {
  return (
    <main className={styles.main}>
      <div className={styles.header}>


        {/* Header con Logo */}
        <header className={styles.header}>
          <Link href="/">
            <img 
              src="/logos/logo-principal.png" 
              alt="Logo Oforce" 
              className={styles.logo} 
            />
          </Link>
          </header>
          

      {/* Título de la página debajo del Header centrado */}
        <div className="text-center py-12">
          <h1 className={styles.title} style={{ display: 'block', fontSize: '3.5rem' }}>
            TRABAJEMOS JUNTOS
          </h1>
          <p className={styles.subtitle}>Cuéntame sobre tu visión y hagamos que tu marca crezca.</p>
        </div>  
        
      
      
      {/* Formulario Centrado */}
        <div className={styles.formSection}>
          <ContactForm />
        </div>

      </div>
    </main>
  );
}