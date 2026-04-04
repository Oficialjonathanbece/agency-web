import ContactForm from "@/components/ContactForm";
import styles from "@/styles/ContactPage.module.css";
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
              alt="Jonathan Bece Logo" 
              className={styles.logo} 
            />
          </Link>
          
        <h1>TRABAJEMOS JUNTOS</h1>
        <p>Cuéntame sobre tu visión y hagamos que tu marca crezca.</p>
       </header> 
      
      
      {/* Formulario Centrado */}
        <div className={styles.formSection}>
          <ContactForm />
        </div>

      </div>
    </main>
  );
}