"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const CHAVE = "tc-vistas";
const ler = (): string[] => { try { return JSON.parse(localStorage.getItem(CHAVE) || "[]"); } catch { return []; } };

// O que se mexe na plataforma: a intro (toque para pular), os blocos que entram ao rolar
// e as seções já vistas (guardadas no aparelho, para o início mostrar o que falta).
// Roda de novo a cada troca de página. Sem JS, tudo aparece parado.
export default function Vida() {
  const caminho = usePathname();

  useEffect(() => {
    const d = document.documentElement;
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // intro: só existe no início e só sai com o toque (o clique é ligado no <head>, em app/(guia)/layout.tsx).
    // Em qualquer outra página, ou se ela já passou, libera as entradas da capa.
    const intro = document.getElementById("intro");
    if (!intro || d.classList.contains("sem-intro")) d.classList.add("intro-ok");
    else document.getElementById("intro-entrar")?.focus({ preventScroll: true });

    // entra ao rolar
    const alvos = Array.from(document.querySelectorAll<HTMLElement>(".rev:not(.on)"));
    let io: IntersectionObserver | null = null;
    if (calmo || !("IntersectionObserver" in window)) {
      alvos.forEach((el) => el.classList.add("on"));
    } else {
      io = new IntersectionObserver(
        (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io?.unobserve(e.target); } }),
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
      );
      alvos.forEach((el) => io!.observe(el));
    }
    const rede = window.setTimeout(() => alvos.forEach((el) => el.classList.add("on")), 5000);

    // seções vistas
    const secao = document.querySelector<HTMLElement>("[data-secao]")?.dataset.secao;
    let vistas = ler();
    if (secao && !vistas.includes(secao)) {
      vistas = [...vistas, secao];
      try { localStorage.setItem(CHAVE, JSON.stringify(vistas)); } catch { /* sem armazenamento: segue sem marcar */ }
    }
    document.querySelectorAll<HTMLElement>("[data-cartao]").forEach((c) => c.classList.toggle("visto", vistas.includes(c.dataset.cartao!)));
    const itens = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    itens.forEach((c) => c.classList.toggle("visto", vistas.includes(c.dataset.nav!)));
    if (itens.length) {
      const n = itens.filter((c) => vistas.includes(c.dataset.nav!)).length;
      const txt = n === 0 ? `${itens.length} seções curtas` : n === itens.length ? "Você já viu todas as seções" : `${n} de ${itens.length} seções vistas`;
      document.querySelectorAll<HTMLElement>("[data-vistas]").forEach((el) => { el.textContent = txt; });
      document.querySelectorAll<HTMLElement>("[data-vistas-barra]").forEach((el) => { el.style.transform = `scaleX(${n / itens.length})`; });
    }

    const aoRolar = () => d.classList.toggle("rolou", window.scrollY > 12);
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    return () => {
      window.clearTimeout(rede);
      io?.disconnect();
      window.removeEventListener("scroll", aoRolar);
    };
  }, [caminho]);
  return null;
}
