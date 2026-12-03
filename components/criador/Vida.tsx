"use client";

import { useEffect } from "react";

// O que se mexe no guia: a intro (toque para pular), as seções que entram ao rolar,
// a barra de progresso e o item ativo do menu. Sem JS, tudo aparece parado.
export default function Vida() {
  useEffect(() => {
    const d = document.documentElement;
    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // intro
    const intro = document.getElementById("intro");
    const fechar = () => d.classList.add("intro-fim");
    const t = window.setTimeout(fechar, calmo ? 2700 : 3300);
    intro?.addEventListener("click", fechar);

    // entra ao rolar
    const alvos = Array.from(document.querySelectorAll<HTMLElement>(".rev"));
    let io: IntersectionObserver | null = null;
    if (calmo || !("IntersectionObserver" in window)) {
      alvos.forEach((el) => el.classList.add("on"));
    } else {
      io = new IntersectionObserver(
        (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io?.unobserve(e.target); } }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      alvos.forEach((el) => io!.observe(el));
    }
    // rede de segurança: nada fica escondido
    const rede = window.setTimeout(() => d.classList.add("rev-seguro"), 6000);

    // barra de progresso e menu
    const barra = document.getElementById("barra");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
    const secoes = links.map((a) => document.getElementById(a.dataset.nav!)).filter(Boolean) as HTMLElement[];
    let ativo = "";
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const max = d.scrollHeight - window.innerHeight;
      if (barra) barra.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      d.classList.toggle("rolou", window.scrollY > 24);
      let atual = "";
      for (const s of secoes) if (s.getBoundingClientRect().top <= 140) atual = s.id;
      if (atual !== ativo) {
        ativo = atual;
        links.forEach((a) => {
          const on = a.dataset.nav === atual;
          a.classList.toggle("on", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
          if (on) {
            const nav = a.parentElement!;
            nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.clientWidth / 2, behavior: calmo ? "auto" : "smooth" });
          }
        });
      }
    };
    const aoRolar = () => { if (!pedido) pedido = requestAnimationFrame(medir); };
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    medir();

    return () => {
      window.clearTimeout(t);
      window.clearTimeout(rede);
      intro?.removeEventListener("click", fechar);
      io?.disconnect();
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, []);
  return null;
}
