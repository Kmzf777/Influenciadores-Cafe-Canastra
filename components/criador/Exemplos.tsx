"use client";

import { useState } from "react";
import type { Ref } from "@/lib/guia-criador";

// Os vídeos de referência, com filtro por formato. Sem JS, a lista inteira aparece.
export default function Exemplos({ refs, formatos }: { refs: Ref[]; formatos: { id: string; nome: string }[] }) {
  const [f, setF] = useState<string>("todos");
  const lista = f === "todos" ? refs : refs.filter((r) => r.formatos.includes(f));
  const nome = (id: string) => formatos.find((x) => x.id === id)?.nome ?? id;

  return (
    <>
      <div className="filtro" role="group" aria-label="Filtrar os vídeos por formato">
        <button type="button" aria-pressed={f === "todos"} onClick={() => setF("todos")}>Todos</button>
        {formatos.map((x) => (
          <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)}>{x.nome}</button>
        ))}
      </div>
      <p className="filtro__n" aria-live="polite">{lista.length} {lista.length === 1 ? "vídeo" : "vídeos"}</p>
      <ul className="refs" key={f}>
        {lista.map((r, i) => (
          <li key={r.url + r.titulo} style={{ ["--i" as string]: Math.min(i, 8) }}>
            <a className="ref" href={r.url} target="_blank" rel="noopener noreferrer">
              <span className="ref__topo">
                <span className="ref__tags">{r.formatos.map((id) => <span key={id}>{nome(id)}</span>)}</span>
                {r.curtidas ? <span className="ref__curt">{r.curtidas} curtidas</span> : null}
              </span>
              <b className="ref__tit">{r.titulo}</b>
              <span className="ref__quem">{r.quem} · {r.produto}{r.dur ? ` · ${r.dur}` : ""}</span>
              <span className="ref__blk"><i>Gancho</i>{r.gancho}</span>
              <span className="ref__blk"><i>Por que funciona</i>{r.porque}</span>
              <span className="ref__ir">
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" fill="currentColor" /></svg>
                {r.perfil ? "Abrir o perfil no TikTok" : "Assistir no TikTok"}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
