import Exemplos from "@/components/criador/Exemplos";
import { Cabecalho, Proxima } from "@/components/criador/Pecas";
import { formatos, lives, refs } from "@/lib/guia-criador";

export const metadata = { title: "Exemplos · Time Canastra" };

export default function Page() {
  return (
    <>
      <Cabecalho slug="exemplos">
        {refs.length} vídeos de afiliados e {lives.length} lives para se inspirar. São de outras marcas: o que interessa é o jeito de gravar, não o produto.
      </Cabecalho>
      <section className="sec">
        <div className="wrap">
          <Exemplos refs={refs} lives={lives} formatos={formatos.map((f) => ({ id: f.id, nome: f.nome }))} />
          <p className="nota">Curtidas lidas no aplicativo em 30/11/2026. Curtida não é venda: o TikTok mostra só o total vendido do produto.</p>
        </div>
      </section>
      <Proxima slug="exemplos" />
    </>
  );
}
