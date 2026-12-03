import type { Metadata, Viewport } from "next";
import "./guia.css";

// Guia do criador (/convidados/): layout próprio, sem o kit de design das outras páginas.
// Estética dos PDFs dos criadores (Canastra-Content-Creator/tiktokshop/criadora/estilo_celular.css):
// Bricolage Grotesque + Nunito, sol, cereja, folha, céu, café e creme.

const titulo = "Time Canastra: guia do criador do Café Canastra";
const descricao =
  "Como vender o Café Canastra no TikTok Shop: 8 formatos de vídeo, vídeos de exemplo com link, o roteiro da live e o que pode e não pode dizer.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.png" },
  openGraph: { type: "website", title: titulo, description: descricao, images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffc83d",
};

// Antes da primeira pintura: liga as animações (só com JS) e pula a intro se ela já passou nesta visita.
const antes =
  "(function(){var d=document.documentElement;d.classList.add('js');" +
  "try{if(sessionStorage.getItem('tc-intro'))d.classList.add('sem-intro');else sessionStorage.setItem('tc-intro','1')}catch(e){}})();";

export default function GuiaLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/img/logo-canastra.png" />
        <script dangerouslySetInnerHTML={{ __html: antes }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
