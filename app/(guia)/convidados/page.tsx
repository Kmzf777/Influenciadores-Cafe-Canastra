import Exemplos from "@/components/criador/Exemplos";
import Vida from "@/components/criador/Vida";
import {
  cenario, contato, dezembro, fatos, formatos, ganchos, gravacao, jogadas, kit, lives, naoPode, passos, pode, refs, secoes,
} from "@/lib/guia-criador";

const Seta = () => (
  <svg className="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Play = () => (
  <svg className="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" fill="currentColor" /></svg>
);

const zap = `https://wa.me/${contato.whatsapp}`;

export default function Page() {
  return (
    <>
      {/* Intro de boas-vindas: só CSS (some sozinha em ~3 s); o toque para pular e o "já vi" ficam no Vida. */}
      <div className="intro" id="intro" aria-hidden="true">
        <span className="intro__bola intro__bola--a" />
        <span className="intro__bola intro__bola--b" />
        <span className="intro__bola intro__bola--c" />
        <div className="intro__in">
          <img className="intro__logo" src="/img/logo-canastra.png" alt="" width="2000" height="1296" />
          <p className="intro__chip">Time Canastra</p>
          <p className="intro__frase">
            <span>Seja</span> <span>bem-vindo</span> <span>ao</span> <span>time.</span>
          </p>
          <p className="intro__sub">O café é nosso. A voz é sua.</p>
        </div>
      </div>

      <a className="pular" href="#comece">Pular para o conteúdo</a>

      <header className="topo" id="topo">
        <div className="topo__in">
          <a className="topo__marca" href="#inicio" aria-label="Café Canastra, início do guia">
            <img src="/img/logo-canastra.png" alt="" width="2000" height="1296" />
          </a>
          <nav className="topo__nav" aria-label="Seções do guia">
            {secoes.map((s) => (
              <a key={s.id} href={`#${s.id}`} data-nav={s.id}>{s.rotulo}</a>
            ))}
          </nav>
        </div>
        <div className="topo__barra" aria-hidden="true"><span id="barra" /></div>
      </header>

      <main>
        {/* ───────── capa ───────── */}
        <section className="capa" id="inicio">
          <span className="capa__bola capa__bola--a" aria-hidden="true" />
          <span className="capa__bola capa__bola--b" aria-hidden="true" />
          <div className="wrap capa__grid">
            <div className="capa__txt">
              <p className="chip entra" style={{ ["--i" as string]: 0 }}>Guia do criador · TikTok Shop</p>
              <h1 className="entra" style={{ ["--i" as string]: 1 }}>Como vender o Café Canastra em vídeo e em live</h1>
              <p className="capa__sub entra" style={{ ["--i" as string]: 2 }}>
                O que os criadores que mais vendem café fazem na frente da câmera, com os vídeos deles para você assistir antes de gravar o seu.
              </p>
              <div className="capa__acoes entra" style={{ ["--i" as string]: 3 }}>
                <a className="btn btn--cafe" href="#comece">Começar pelo passo 1 <Seta /></a>
                <a className="btn btn--branco" href="#exemplos"><Play /> Ver os vídeos</a>
              </div>
            </div>
            <div className="capa__foto entra" style={{ ["--i" as string]: 2 }}>
              <div className="capa__ph capa__ph--a"><img src="/img/catalogo/kit-degustacao.jpg" alt="Três pacotes de 250 g do Café Canastra: Suave, Clássico e Canela" width="525" height="700" /></div>
              <div className="capa__ph capa__ph--b"><img src="/img/catalogo/suave-1kg.jpg" alt="Pacote de 1 kg do Café Canastra Suave" width="525" height="700" /></div>
            </div>
          </div>
          <div className="capa__nums">
            <div className="wrap tres">
              <div className="num num--cereja entra" style={{ ["--i" as string]: 4 }}><b>{formatos.length}</b><span>formatos de vídeo para gravar em casa</span></div>
              <div className="num num--folha entra" style={{ ["--i" as string]: 5 }}><b>{jogadas.length}</b><span>jogadas para a sua live vender</span></div>
              <div className="num num--ceu entra" style={{ ["--i" as string]: 6 }}><b>{refs.length + lives.length}</b><span>vídeos e lives de exemplo, com link</span></div>
            </div>
          </div>
        </section>

        {/* ───────── comece ───────── */}
        <section className="sec" id="comece">
          <div className="wrap">
            <header className="cab rev">
              <p className="chip chip--sol">Comece por aqui</p>
              <h2>Do kit ao primeiro vídeo em quatro passos</h2>
            </header>
            <ol className="passos">
              {passos.map((p, i) => (
                <li key={p.t} className="passo rev" style={{ ["--i" as string]: i }}>
                  <span className="passo__n">{i + 1}</span>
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
              <article className="caixa caixa--cafe rev" style={{ ["--i" as string]: 1 }}>
                <p className="mini">Para dizer no vídeo</p>
                <h3>Quatro fatos do café</h3>
                <dl className="fatos">
                  {fatos.map((f) => (<div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>))}
                </dl>
              </article>
            </div>
          </div>
        </section>

        {/* ───────── o que os vídeos têm em comum ───────── */}
        <section className="sec sec--creme" id="videos">
          <div className="wrap">
            <header className="cab rev">
              <p className="chip chip--cereja">Vídeos</p>
              <h2>O que os vídeos que vendem café têm em comum</h2>
              <p className="lead">
                Assistimos a 23 vídeos de afiliados ligados aos cafés mais vendidos do TikTok Shop. Quase nenhum tem produção: é celular, cozinha e luz de janela.
              </p>
            </header>

            <h3 className="sub rev">O primeiro segundo: cinco ganchos</h3>
            <div className="grade grade--3">
              {ganchos.map((g, i) => (
                <article key={g.t} className="cartao rev" style={{ ["--i" as string]: i % 3 }}>
                  <span className="cartao__n">{i + 1}</span>
                  <h4>{g.t}</h4>
                  <p>{g.d}</p>
                  {g.n ? <p className="selo">{g.n}</p> : null}
                </article>
              ))}
            </div>

            <h3 className="sub rev">Como eles gravam</h3>
            <div className="grade grade--2">
              {gravacao.map((g, i) => (
                <article key={g.t} className="linha rev" style={{ ["--i" as string]: i % 2 }}>
                  <h4>{g.t}</h4>
                  <p>{g.d}</p>
                </article>
              ))}
            </div>

            <aside className="aviso rev">
              <h3>Mostrar viraliza, falar o preço vende</h3>
              <p>
                Os vídeos mais salvos mostram alguma coisa: o tira-teima do pó, o pacote sendo aberto, o passo a passo do drip. A fala de preço com o
                pacote na mão tem poucas curtidas, mas é o formato que os afiliados mais repetem. Grave os dois tipos.
              </p>
            </aside>
          </div>
        </section>

        {/* ───────── os 8 formatos ───────── */}
        <section className="sec" id="formatos">
          <div className="wrap">
            <header className="cab rev">
              <p className="chip chip--folha">Formatos</p>
              <h2>Oito formatos de vídeo para gravar em casa</h2>
              <p className="lead">Toque em um formato para abrir o roteiro. Cada um traz os vídeos que serviram de modelo.</p>
            </header>
            <div className="formatos">
              {formatos.map((f, i) => {
                const ex = refs.filter((r) => r.formatos.includes(f.id)).slice(0, 3);
                return (
                  <details key={f.id} className={`fmt fmt--${f.cor} rev`} style={{ ["--i" as string]: i % 2 }} open={i === 0}>
                    <summary>
                      <span className="fmt__id">{f.id}</span>
                      <span className="fmt__tit"><b>{f.nome}</b><small>{f.dur}</small></span>
                      <span className="fmt__mais" aria-hidden="true" />
                    </summary>
                    <div className="fmt__corpo">
                      <p className="fmt__para">{f.para}</p>
                      <p className="mini">Gancho</p>
                      <p>{f.gancho}</p>
                      <p className="mini">Roteiro</p>
                      <ol className="ordem">{f.passos.map((p) => <li key={p}>{p}</li>)}</ol>
                      {f.dica ? <p className="dica">{f.dica}</p> : null}
                      <p className="mini">Assista antes</p>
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
          </div>
        </section>

        {/* ───────── exemplos ───────── */}
        <section className="sec sec--sol" id="exemplos">
          <div className="wrap">
            <header className="cab rev">
              <p className="chip">Exemplos</p>
              <h2>{refs.length} vídeos de afiliados para assistir antes de gravar</h2>
              <p className="lead">
                Todos estão ligados a um produto com dezenas de milhares de vendas no TikTok Shop. São de outras marcas: olhe o jeito de gravar, não o produto.
              </p>
            </header>
            <Exemplos refs={refs} formatos={formatos.map((f) => ({ id: f.id, nome: f.nome }))} />
            <p className="nota">Curtidas lidas no aplicativo em 30/11/2026. Curtida não é venda: o TikTok mostra só o total vendido do produto.</p>
          </div>
        </section>

        {/* ───────── live ───────── */}
        <section className="sec sec--cafe" id="live">
          <div className="wrap">
            <header className="cab rev">
              <p className="chip chip--sol">Live</p>
              <h2>Doze jogadas das lives que mais vendem</h2>
              <p className="lead">
                Tiradas de oito lives e estúdios grandes, do Brasil e de fora, assistidos quadro a quadro. Nenhuma depende de equipe: dá para fazer sozinho.
              </p>
            </header>
            <ol className="jogadas">
              {jogadas.map((j, i) => (
                <li key={j.t} className="jogada rev" style={{ ["--i" as string]: i % 3 }}>
                  <span className="jogada__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{j.t}</h3>
                  <p>{j.d}</p>
                </li>
              ))}
            </ol>

            <div className="duas duas--live">
              <article className="caixa caixa--claro rev">
                <p className="mini">O cenário</p>
                <h3>Quatro coisas antes de entrar no ar</h3>
                <dl className="fatos fatos--escuro">
                  {cenario.map((c) => (<div key={c.t}><dt>{c.t}</dt><dd>{c.d}</dd></div>))}
                </dl>
              </article>
              <article className="caixa caixa--sol rev" style={{ ["--i" as string]: 1 }}>
                <p className="mini">Faz live toda semana?</p>
                <h3>Combine a oferta da sua live com a gente</h3>
                <p>Chame a Canastra antes de marcar a live. A gente vê com você uma oferta relâmpago só para o seu horário.</p>
                <a className="btn btn--cafe" href={zap} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp <Seta /></a>
              </article>
            </div>

            <h3 className="sub sub--claro rev">As lives para assistir, já no minuto certo</h3>
            <ul className="lives">
              {lives.map((l, i) => (
                <li key={l.url} className="rev" style={{ ["--i" as string]: i % 2 }}>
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
          </div>
        </section>

        {/* ───────── regras ───────── */}
        <section className="sec" id="regras">
          <div className="wrap">
            <header className="cab rev">
              <p className="chip chip--ceu">Regras</p>
              <h2>O que pode e o que não pode dizer</h2>
              <p className="lead">Valem para vídeo e para live. As de saúde e de outros aplicativos derrubam o vídeo no TikTok.</p>
            </header>
            <div className="duas">
              <article className="caixa caixa--verde rev">
                <h3>Pode</h3>
                <ul className="lista lista--sim">{pode.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
              <article className="caixa caixa--verm rev" style={{ ["--i" as string]: 1 }}>
                <h3>Não pode</h3>
                <ul className="lista lista--nao">{naoPode.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            </div>

            <h3 className="sub rev">O que mais sai em dezembro</h3>
            <div className="grade grade--4">
              {dezembro.map((d, i) => (
                <article key={d.nome} className="prod rev" style={{ ["--i" as string]: i }}>
                  <div className="prod__ph"><img src={`/img/catalogo/${d.img}`} alt={`${d.nome} do Café Canastra`} width="525" height="700" loading="lazy" /></div>
                  <h4>{d.nome}</h4>
                  <p>{d.linha}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── fim ───────── */}
        <section className="fim">
          <span className="capa__bola capa__bola--a" aria-hidden="true" />
          <div className="wrap fim__in rev">
            <h2>Travou em algum passo? Fale com a Canastra</h2>
            <p>Dúvida de produto, de amostra ou de live: a gente responde no WhatsApp.</p>
            <div className="capa__acoes">
              <a className="btn btn--cafe" href={zap} target="_blank" rel="noopener noreferrer">WhatsApp {contato.whatsappRotulo} <Seta /></a>
              <a className="btn btn--branco" href={`mailto:${contato.email}`}>{contato.email}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="wrap rodape__in">
          <img src="/img/logo-canastra.png" alt="Café Canastra" width="2000" height="1296" loading="lazy" />
          <p>Café Canastra · Pratinha/MG, Serra da Canastra · desde 1985</p>
          <a href="#inicio">Voltar ao topo</a>
        </div>
      </footer>

      <Vida />
    </>
  );
}
