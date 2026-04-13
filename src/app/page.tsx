import Hero from "../sections/hero";
import Services from "../sections/servicios/Services";
import Portfolio from "../sections/portafolio/Portfolio";
import Footer from "../sections/footer/Footer";
import TextTransition from "../components/texto/TextTransition";
import { TRANSITIONS } from "../constants/texto/transitions";
import InteractiveBanner from "../components/baner/InteractiveBanner";
import ArtistShowcase from "../components/artistas/CircullarArt";
import { BANNERS } from "../constants/baner/banener";
import AuthButton from "@/components/usuario/AuthButton";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Aquí es donde vive el contenido después del Preloader */}

      {/* Próximamente: <Hero /> */}
      <Hero />
      <TextTransition data={TRANSITIONS.calidad} />

      
      <InteractiveBanner data={BANNERS.experiencia} />
      <InteractiveBanner data={BANNERS.trabajemos} />
      <InteractiveBanner data={BANNERS.usuario} />

      <Portfolio />

      <TextTransition data={TRANSITIONS.ventas} />
      <TextTransition data={TRANSITIONS.Interacción} />
      <TextTransition data={TRANSITIONS.Resultados} />

   
    
  
      
      <Services />
      <ArtistShowcase /> 
      <AuthButton />
     


      {/* Próximamente: <Footer /> */}
      <Footer />

    </div>
  );
}