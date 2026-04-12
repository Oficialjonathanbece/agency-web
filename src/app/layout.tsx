import type { Metadata } from "next";
import "../styles/globals.css"; // Importamos Tailwind y resets de CSS
import Preloader from "../components/cargando/preloader"; // Nuestro componente de carga
import { Providers } from "@/components/proveedores/Providers";

export const metadata: Metadata = {
  title: "Oforce",
  description: "Servicios de desarrollo web, diseño gráfico y community manager.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased selection:bg-yellow-400 selection:text-black">
        {/* El Preloader siempre estará "encima" al iniciar */}
        <Preloader />
        
        {/* El contenido de cada página se renderiza aquí */}
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}