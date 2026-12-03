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

    // intro (só existe no início)
    const intro = document.getElementById("intro");
    const fechar = () => d.classList.add("intro-fim");
    let t = 0;
    if (intro && !d.classList.contains("sem-intro")) {
      t = window.setTimeout(() => d.classList.add("intro-ok"), calmo ? 3000 : 5600);
      intro.addEventListener("click", fechar);
    } else {
      d.classList.add("intro-ok");
    }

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
      window.clearTimeout(t);
      window.clearTimeout(rede);
      intro?.removeEventListener("click", fechar);
      io?.disconnect();
      window.removeEventListener("scroll", aoRolar);
    };
  }, [caminho]);
  return null;
}
