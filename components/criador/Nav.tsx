"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contato, inicio, secoes } from "@/lib/guia-criador";

const limpa = (p: string) => (p.endsWith("/") ? p : p + "/");

const icones: Record<string, React.ReactNode> = {
  inicio: <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z" />,
  cafe: <><path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" /><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3" /></>,
  ideias: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>,
  live: <><circle cx="12" cy="12" r="2.6" /><path d="M7.2 7.2a6.8 6.8 0 0 0 0 9.6M16.8 7.2a6.8 6.8 0 0 1 0 9.6M4.4 4.6a10.5 10.5 0 0 0 0 14.8M19.6 4.6a10.5 10.5 0 0 1 0 14.8" /></>,
};
const Ic = ({ k }: { k: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icones[k]}</svg>
);

// O menu da plataforma. No PC: lateral fixa com todas as seções. No celular: barra fixa embaixo, como num app,
// com quatro atalhos e o botão "Menu", que abre a lista completa numa folha que sobe.
export default function Nav() {
  const p = limpa(usePathname() || "");
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const ativo = (href: string) => p === href;
  const abas = [{ slug: "inicio", href: inicio, aba: "Início" }, ...secoes.filter((x) => x.aba)];
  const foraDaBarra = !abas.some((a) => ativo(a.href));

  // trocou de página: fecha a gaveta
  useEffect(() => { setAberto(false); }, [p]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-aberto", aberto);
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") { setAberto(false); botao.current?.focus(); } };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [aberto]);

  return (
    <>
      <header className="topo">
        <Link className="topo__marca" href={inicio} aria-label="Time Canastra, início">
          <img src="/img/logo-canastra.png" alt="" width="2000" height="1296" />
          <span>Time Canastra</span>
        </Link>
      </header>

      <div className="veu" onClick={() => setAberto(false)} aria-hidden="true" />

      <aside className="lateral" id="menu" aria-label="Menu da plataforma">
        <span className="lateral__puxa" aria-hidden="true" />
        <Link className="lateral__marca" href={inicio} aria-label="Time Canastra, início">
          <img src="/img/logo-canastra.png" alt="" width="2000" height="1296" />
          <span>Time Canastra<small>Plataforma do criador</small></span>
        </Link>

        <nav className="lateral__nav" aria-label="Seções">
          <Link href={inicio} className={`lateral__item lateral__item--inicio${ativo(inicio) ? " on" : ""}`} aria-current={ativo(inicio) ? "page" : undefined}>
            <span className="lateral__n">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z" /></svg>
            </span>
            <span className="lateral__rot">Início</span>
          </Link>
          <p className="lateral__tit">Seções</p>
          {secoes.map((s) => (
            <Link
              key={s.slug}
              href={s.href}
              data-nav={s.slug}
              className={`lateral__item lateral__item--${s.cor}${ativo(s.href) ? " on" : ""}`}
              aria-current={ativo(s.href) ? "page" : undefined}
            >
              <span className="lateral__cor" />
              <span className="lateral__rot">{s.titulo}</span>
              <span className="lateral__ok" aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <div className="lateral__pe">
          <p className="lateral__conta"><span data-vistas>{secoes.length} seções</span><span className="lateral__barra" aria-hidden="true"><i data-vistas-barra /></span></p>
          <a className="lateral__zap" href={`https://wa.me/${contato.whatsapp}`} target="_blank" rel="noopener noreferrer">
            Dúvidas? Fale com a Canastra
          </a>
        </div>
      </aside>

      <nav className="abas" aria-label="Atalhos">
        {abas.map((a) => (
          <Link key={a.slug} href={a.href} className={!aberto && ativo(a.href) ? "on" : undefined} aria-current={ativo(a.href) ? "page" : undefined}>
            <Ic k={a.slug} />
            <span>{a.aba}</span>
          </Link>
        ))}
        <button ref={botao} type="button" className={aberto || foraDaBarra ? "on" : undefined} aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
          <span className="hamb" aria-hidden="true"><i /><i /><i /></span>
          <span>{aberto ? "Fechar" : "Menu"}</span>
        </button>
      </nav>
    </>
  );
}
