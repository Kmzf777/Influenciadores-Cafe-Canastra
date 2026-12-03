import Link from "next/link";
import { inicio, secoes } from "@/lib/guia-criador";

export const Seta = () => (
  <svg className="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Play = () => (
  <svg className="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" fill="currentColor" /></svg>
);

export const i = (n: number) => ({ ["--i" as string]: n }) as React.CSSProperties;

// Cabeçalho de cada seção: faixa de cor, "seção 2 de 7" e o tempo de leitura.
export function Cabecalho({ slug, children }: { slug: string; children?: React.ReactNode }) {
  const n = secoes.findIndex((s) => s.slug === slug);
  const s = secoes[n];
  return (
    <header className={`pcab pcab--${s.cor}`} data-secao={slug}>
      <span className="pcab__bola" aria-hidden="true" />
      <div className="wrap pcab__in">
        <Link className="pcab__volta" href={inicio}>
          <svg className="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M15 10H5M9 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Início
        </Link>
        <h1 className="entra" style={i(1)}>{s.titulo}</h1>
        <p className="pcab__lead entra" style={i(2)}>{children ?? s.linha}</p>
      </div>
    </header>
  );
}

// Fim de cada seção: fecha a leitura e aponta a próxima.
export function Proxima({ slug }: { slug: string }) {
  const n = secoes.findIndex((s) => s.slug === slug);
  const p = secoes[n + 1];
  return (
    <section className="prox">
      <div className="wrap">
        <p className="prox__fim rev">
          <span className="prox__ok" aria-hidden="true" />
          Fim desta seção
        </p>
        {p ? (
          <Link className={`prox__card prox__card--${p.cor} rev`} href={p.href}>
            <span className="prox__txt">
              <small>Próxima seção</small>
              <b>{p.titulo}</b>
              <span>{p.linha}</span>
            </span>
            <span className="prox__seta"><Seta /></span>
          </Link>
        ) : (
          <Link className="prox__card prox__card--sol rev" href={inicio}>
            <span className="prox__txt">
              <small>Você viu tudo</small>
              <b>Voltar ao início</b>
              <span>As seções ficam aqui para consultar quando quiser.</span>
            </span>
            <span className="prox__seta"><Seta /></span>
          </Link>
        )}
      </div>
    </section>
  );
}
