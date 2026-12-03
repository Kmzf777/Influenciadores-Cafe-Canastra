import Nav from "@/components/criador/Nav";
import Vida from "@/components/criador/Vida";

// A casca da plataforma: topo, barra de abas (celular), rodapé e o que se mexe.
export default function Casca({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Nav />
      <main id="conteudo">{children}</main>
      <footer className="rodape">
        <div className="wrap rodape__in">
          <img src="/img/logo-canastra.png" alt="Café Canastra" width="2000" height="1296" loading="lazy" />
          <p>Café Canastra · Pratinha/MG, Serra da Canastra · desde 1985</p>
        </div>
      </footer>
      <Vida />
    </>
  );
}
