import Link from "next/link";
import { Cabecalho, Play, Proxima, Seta, i } from "@/components/criador/Pecas";
import { cenario, contato, jogadas } from "@/lib/guia-criador";

export const metadata = { title: "Dicas de live · Time Canastra" };
const zap = `https://wa.me/${contato.whatsapp}`;

export default function Page() {
  return (
    <>
      <Cabecalho slug="live">
        Tiradas de oito lives e estúdios grandes, do Brasil e de fora. Nenhuma depende de equipe, e não precisa usar todas: duas ou três já mudam uma live.
      </Cabecalho>
      <section className="sec">
        <div className="wrap">
          <h2 className="sub sub--topo rev">Doze ideias que as lives grandes usam</h2>
          <ol className="jogadas">
            {jogadas.map((j, n) => (
              <li key={j.t} className="jogada rev" style={i(n % 3)}>
                <span className="jogada__n">{String(n + 1).padStart(2, "0")}</span>
                <h3>{j.t}</h3>
                <p>{j.d}</p>
              </li>
            ))}
          </ol>

          <div className="duas duas--folga">
            <article className="caixa caixa--creme rev">
              <p className="mini">O cenário</p>
              <h3>O que as lives grandes têm em comum</h3>
              <dl className="fatos fatos--claro">{cenario.map((c) => (<div key={c.t}><dt>{c.t}</dt><dd>{c.d}</dd></div>))}</dl>
            </article>
            <article className="caixa caixa--sol rev" style={i(1)}>
              <p className="mini">Faz live toda semana?</p>
              <h3>Dá para combinar uma oferta com a gente</h3>
              <p>Se quiser, chame a Canastra antes de marcar a live. A gente vê com você uma oferta relâmpago só para o seu horário.</p>
              <a className="btn btn--cafe" href={zap} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp <Seta /></a>
              <Link className="btn btn--branco btn--abaixo" href="/convidados/exemplos/?ver=lives"><Play /> Ver as lives de exemplo</Link>
            </article>
          </div>
        </div>
      </section>
      <Proxima slug="live" />
    </>
  );
}
