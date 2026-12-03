import { Cabecalho, Proxima, i } from "@/components/criador/Pecas";
import { fatos, kit, passos } from "@/lib/guia-criador";

export const metadata = { title: "Por onde começar · Time Canastra" };

export default function Page() {
  return (
    <>
      <Cabecalho slug="comece" />
      <section className="sec">
        <div className="wrap">
          <h2 className="sub sub--topo rev">Um caminho possível do kit ao primeiro vídeo</h2>
          <ol className="passos">
            {passos.map((p, n) => (
              <li key={p.t} className="passo rev" style={i(n)}>
                <span className="passo__n">{n + 1}</span>
                <div><h3>{p.t}</h3><p>{p.d}</p></div>
              </li>
            ))}
          </ol>
          <div className="duas">
            <article className="caixa caixa--creme rev">
              <p className="mini">O que veio no seu kit</p>
              <h3>Café para provar</h3>
              <ul className="lista">{kit.provar.map((x) => <li key={x}>{x}</li>)}</ul>
              <h3 className="mt">Embalagens para o cenário</h3>
              <p>{kit.cenario}</p>
            </article>
            <article className="caixa caixa--cafe rev" style={i(1)}>
              <p className="mini">Bons de contar no vídeo</p>
              <h3>Quatro fatos do Café Canastra</h3>
              <dl className="fatos">{fatos.map((f) => (<div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>))}</dl>
            </article>
          </div>
        </div>
      </section>
      <Proxima slug="comece" />
    </>
  );
}
