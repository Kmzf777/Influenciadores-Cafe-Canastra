import { Cabecalho, Play, Proxima, i } from "@/components/criador/Pecas";
import { formatos, pautas, refs } from "@/lib/guia-criador";

export const metadata = { title: "Ideias de vídeo · Time Canastra" };

export default function Page() {
  return (
    <>
      <Cabecalho slug="ideias">
        São sugestões, não regras. Toque em um formato para abrir um roteiro possível e os vídeos que serviram de inspiração.
      </Cabecalho>
      <section className="sec">
        <div className="wrap">
          <h2 className="sub sub--topo rev">Oito formatos para gravar em casa</h2>
          <div className="formatos">
            {formatos.map((f, n) => {
              const ex = refs.filter((r) => r.formatos.includes(f.id)).slice(0, 3);
              return (
                <details key={f.id} className={`fmt fmt--${f.cor} rev`} style={i(n % 2)} name="formato">
                  <summary>
                    <span className="fmt__id">{f.id}</span>
                    <span className="fmt__tit"><b>{f.nome}</b><small>{f.dur}</small></span>
                    <span className="fmt__mais" aria-hidden="true" />
                  </summary>
                  <div className="fmt__corpo">
                    <p className="fmt__para">{f.para}</p>
                    <p className="mini">Um gancho possível</p>
                    <p>{f.gancho}</p>
                    <p className="mini">Como costuma ser</p>
                    <ol className="ordem">{f.passos.map((p) => <li key={p}>{p}</li>)}</ol>
                    {f.dica ? <p className="dica">{f.dica}</p> : null}
                    <p className="mini">Para se inspirar</p>
                    <ul className="links">
                      {ex.map((r) => (
                        <li key={r.url + r.titulo}>
                          <a href={r.url} target="_blank" rel="noopener noreferrer"><Play /> <span>{r.quem}: {r.titulo}</span></a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              );
            })}
          </div>

          <article className="caixa caixa--sol caixa--larga rev">
            <p className="mini">Sugestões de conteúdo</p>
            <h2>Dez assuntos para quando faltar ideia</h2>
            <ol className="pautas pautas--2">{pautas.map((x) => <li key={x}>{x}</li>)}</ol>
          </article>
        </div>
      </section>
      <Proxima slug="ideias" />
    </>
  );
}
