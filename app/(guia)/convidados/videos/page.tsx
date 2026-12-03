import { Cabecalho, Proxima, i } from "@/components/criador/Pecas";
import { ganchos, gravacao } from "@/lib/guia-criador";

export const metadata = { title: "Dicas de vídeo · Time Canastra" };

export default function Page() {
  return (
    <>
      <Cabecalho slug="videos">
        Assistimos a 23 vídeos de afiliados ligados aos cafés mais vendidos do TikTok Shop. Quase nenhum tem produção: é celular, cozinha e luz de janela.
      </Cabecalho>
      <section className="sec">
        <div className="wrap">
          <h2 className="sub sub--topo rev">O primeiro segundo: cinco ganchos</h2>
          <div className="grade grade--3">
            {ganchos.map((g, n) => (
              <article key={g.t} className="cartao cartao--creme rev" style={i(n % 3)}>
                <span className="cartao__n">{n + 1}</span>
                <h4>{g.t}</h4>
                <p>{g.d}</p>
                {g.n ? <p className="selo">{g.n}</p> : null}
              </article>
            ))}
          </div>

          <h2 className="sub rev">Como eles gravam</h2>
          <div className="grade grade--2">
            {gravacao.map((g, n) => (
              <article key={g.t} className="linha linha--creme rev" style={i(n % 2)}>
                <h4>{g.t}</h4>
                <p>{g.d}</p>
              </article>
            ))}
          </div>

          <aside className="aviso rev">
            <h3>Mostrar viraliza, o preço vende</h3>
            <p>
              Os vídeos mais salvos mostram alguma coisa: o tira-teima do pó, o pacote sendo aberto, o passo a passo do drip. A fala de preço com o
              pacote na mão tem poucas curtidas, mas é o formato que os afiliados mais repetem. Os dois tipos se completam.
            </p>
          </aside>
        </div>
      </section>
      <Proxima slug="videos" />
    </>
  );
}
