import { Cabecalho, Proxima, i } from "@/components/criador/Pecas";
import { cafes, dezembro, palavras, saber } from "@/lib/guia-criador";

export const metadata = { title: "Sobre o café · Time Canastra" };

export default function Page() {
  return (
    <>
      <Cabecalho slug="cafe">
        Ninguém precisa virar barista. Mas quem entende o básico encontra assunto para muitos vídeos e responde melhor aos comentários.
      </Cabecalho>
      <section className="sec">
        <div className="wrap">
          <h2 className="sub sub--topo rev">Seis coisas que vale saber</h2>
          <div className="grade grade--3">
            {saber.map((x, n) => (
              <article key={x.t} className="jogada rev" style={i(n % 3)}>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </article>
            ))}
          </div>

          <h2 className="sub rev">Os quatro cafés da casa</h2>
          <div className="grade grade--4">
            {cafes.map((c, n) => (
              <article key={c.nome} className="prod rev" style={i(n)}>
                <div className="prod__ph"><img src={`/img/catalogo/${c.img}`} alt={`Café Canastra ${c.nome}`} width="525" height="700" loading="lazy" /></div>
                <p className="prod__tag">{c.torra} · {c.pacote}</p>
                <h4>{c.nome}</h4>
                <p>{c.linha}</p>
              </article>
            ))}
          </div>

          <div className="duas duas--folga">
            <article className="caixa caixa--cafe rev">
              <p className="mini">Quatro palavras de quem prova café</p>
              <h3>Para descrever o que você sentiu</h3>
              <dl className="fatos">{palavras.map((x) => (<div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>))}</dl>
            </article>
            <article className="caixa caixa--creme rev" style={i(1)}>
              <p className="mini">Em dezembro</p>
              <h3>O que mais sai para presente</h3>
              <ul className="lista">{dezembro.map((d) => <li key={d.nome}><b>{d.nome}.</b> {d.linha}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>
      <Proxima slug="cafe" />
    </>
  );
}
