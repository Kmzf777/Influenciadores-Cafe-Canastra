import { Cabecalho, Proxima, i } from "@/components/criador/Pecas";
import { naoPode, pode } from "@/lib/guia-criador";

export const metadata = { title: "Cuidados · Time Canastra" };

export default function Page() {
  return (
    <>
      <Cabecalho slug="cuidados">
        Esta é a única parte que não é sugestão: frases de saúde e menção a outros aplicativos costumam derrubar o vídeo no TikTok.
      </Cabecalho>
      <section className="sec">
        <div className="wrap">
          <div className="duas">
            <article className="caixa caixa--verde rev">
              <h2 className="h3">Pode à vontade</h2>
              <ul className="lista lista--sim">{pode.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
            <article className="caixa caixa--verm rev" style={i(1)}>
              <h2 className="h3">Melhor evitar</h2>
              <ul className="lista lista--nao">{naoPode.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>
      <Proxima slug="cuidados" />
    </>
  );
}
