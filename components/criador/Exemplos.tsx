"use client";

import { useEffect, useState } from "react";
import type { Live, Ref } from "@/lib/guia-criador";

const Play = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" fill="currentColor" /></svg>;
const PASSO = 6;

// Os exemplos: abas Vídeos | Lives, filtro por formato e "mostrar mais" de 6 em 6, para a lista nunca virar parede.
export default function Exemplos({ refs, lives, formatos }: { refs: Ref[]; lives: Live[]; formatos: { id: string; nome: string }[] }) {
  const [aba, setAba] = useState<"videos" | "lives">("videos");
  const [f, setF] = useState("todos");
  const [n, setN] = useState(PASSO);
  useEffect(() => { if (new URLSearchParams(location.search).get("ver") === "lives") setAba("lives"); }, []);

  const lista = f === "todos" ? refs : refs.filter((r) => r.formatos.includes(f));
  const nome = (id: string) => formatos.find((x) => x.id === id)?.nome ?? id;
  const filtrar = (id: string) => { setF(id); setN(PASSO); };

  return (
    <>
      <div className="seg" role="tablist" aria-label="Tipo de exemplo">
        <button type="button" role="tab" aria-selected={aba === "videos"} onClick={() => setAba("videos")}>Vídeos <span>{refs.length}</span></button>
        <button type="button" role="tab" aria-selected={aba === "lives"} onClick={() => setAba("lives")}>Lives <span>{lives.length}</span></button>
      </div>

      {aba === "videos" ? (
        <>
          <div className="filtro" role="group" aria-label="Filtrar os vídeos por formato">
            <button type="button" aria-pressed={f === "todos"} onClick={() => filtrar("todos")}>Todos</button>
            {formatos.map((x) => (
              <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => filtrar(x.id)}>{x.nome}</button>
            ))}
          </div>
          <ul className="refs" key={f}>
            {lista.slice(0, n).map((r, k) => (
              <li key={r.url + r.titulo} style={{ ["--i" as string]: k % PASSO }}>
                <a className="ref" href={r.url} target="_blank" rel="noopener noreferrer">
                  <span className="ref__topo">
                    <span className="ref__tags">{r.formatos.map((id) => <span key={id}>{nome(id)}</span>)}</span>
                    {r.curtidas ? <span className="ref__curt">{r.curtidas} curtidas</span> : null}
                  </span>
                  <b className="ref__tit">{r.titulo}</b>
                  <span className="ref__quem">{r.quem} · {r.produto}{r.dur ? ` · ${r.dur}` : ""}</span>
                  <span className="ref__blk"><i>Gancho</i>{r.gancho}</span>
                  <span className="ref__blk"><i>Por que funciona</i>{r.porque}</span>
                  <span className="ref__ir"><Play />{r.perfil ? "Abrir o perfil no TikTok" : "Assistir no TikTok"}</span>
                </a>
              </li>
            ))}
          </ul>
          {lista.length > n ? (
            <button type="button" className="btn btn--cafe mais" onClick={() => setN(n + PASSO)}>
              Mostrar mais {Math.min(PASSO, lista.length - n)} <small>({n} de {lista.length})</small>
            </button>
          ) : (
            <p className="filtro__n" aria-live="polite">{lista.length} {lista.length === 1 ? "vídeo" : "vídeos"} · fim da lista</p>
          )}
        </>
      ) : (
        <ul className="lives lives--folga">
          {lives.map((l, k) => (
            <li key={l.url} style={{ ["--i" as string]: k }}>
              <a className="live" href={l.url} target="_blank" rel="noopener noreferrer">
                <span className="live__play"><Play /></span>
                <span className="live__txt">
                  <b>{l.quem}</b>
                  <small>{l.onde} · {l.trecho}</small>
                  <span>{l.ver}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
