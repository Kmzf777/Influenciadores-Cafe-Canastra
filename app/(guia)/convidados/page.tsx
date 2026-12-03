import Link from "next/link";
import { Seta, i } from "@/components/criador/Pecas";
import { contato, secoes } from "@/lib/guia-criador";

const zap = `https://wa.me/${contato.whatsapp}`;

export default function Inicio() {
  return (
    <>
      {/* Intro de boas-vindas: motion só em CSS (≈4,6 s). As cores entram em faixas, o logo é revelado,
          as formas saltam e a frase sobe palavra por palavra. Toque para pular; o "já vi" fica no Vida. */}
      <div className="intro" id="intro">
        <span className="intro__cor intro__cor--1" />
        <span className="intro__cor intro__cor--2" />
        <span className="intro__cor intro__cor--3" />
        <span className="intro__cor intro__cor--4" />
        <span className="intro__forma intro__forma--a" />
        <span className="intro__forma intro__forma--b" />
        <span className="intro__forma intro__forma--c" />
        <span className="intro__forma intro__forma--d" />
        <span className="intro__forma intro__forma--e" />
        <div className="intro__in">
          <div className="intro__selo">
            <img className="intro__logo" src="/img/logo-canastra.png" alt="" width="2000" height="1296" />
          </div>
          <p className="intro__chip"><span>Time Canastra</span></p>
          <p className="intro__frase">
            <span className="intro__l"><span style={{ ["--p" as string]: 0 }}>Seja</span> <span style={{ ["--p" as string]: 1 }}>bem-vindo</span></span>
            <span className="intro__l">
              <span style={{ ["--p" as string]: 2 }}>ao</span>{" "}
              <span className="intro__time" style={{ ["--p" as string]: 3 }}>
                time.
                <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 13 C 40 3, 80 18, 118 9 S 176 5, 196 12" /></svg>
              </span>
            </span>
          </p>
          <p className="intro__sub">O café é nosso. A voz é sua.</p>
        </div>
        <button type="button" className="intro__pular" id="intro-entrar">Toque para entrar <Seta /></button>
      </div>
      <span className="rastro rastro--1" aria-hidden="true" />
      <span className="rastro rastro--2" aria-hidden="true" />

      <section className="capa capa--hub">
        <span className="capa__bola capa__bola--a" aria-hidden="true" />
        <span className="capa__bola capa__bola--b" aria-hidden="true" />
        <div className="wrap capa__grid">
          <div className="capa__txt">
            <p className="chip entra" style={i(0)}>Time Canastra · TikTok Shop</p>
            <h1 className="entra" style={i(1)}>A plataforma de quem cria conteúdo com o Café Canastra</h1>
            <p className="capa__sub entra" style={i(2)}>
              Um pouco sobre café, ideias de vídeo e de live, e exemplos de quem já vende no TikTok Shop. Tudo em seções curtas, para ler no seu tempo.
            </p>
            <div className="capa__acoes entra" style={i(3)}>
              <Link className="btn btn--cafe" href={secoes[0].href}>Por onde começar <Seta /></Link>
              <a className="btn btn--branco" href="#secoes">Ver as {secoes.length} seções</a>
            </div>
          </div>
          <div className="capa__foto entra" style={i(2)}>
            <div className="capa__ph capa__ph--a"><img src="/img/catalogo/kit-degustacao.jpg" alt="Três pacotes de 250 g do Café Canastra: Suave, Clássico e Canela" width="525" height="700" /></div>
            <div className="capa__ph capa__ph--b"><img src="/img/catalogo/suave-1kg.jpg" alt="Pacote de 1 kg do Café Canastra Suave" width="525" height="700" /></div>
          </div>
        </div>
      </section>

      <section className="casa casa--topo">
        <div className="wrap">
          <header className="cab rev">
            <p className="chip chip--cereja">O que é</p>
            <h2>Um guia de dicas, feito para consultar</h2>
            <p className="lead">
              Você faz parte do Time Canastra: criadores que apresentam o nosso café no TikTok Shop. Esta plataforma junta o que a gente aprendeu
              assistindo a quem mais vende café por lá.
            </p>
          </header>
          <div className="grade grade--3">
            <article className="cartao cartao--creme rev" style={i(0)}>
              <span className="cartao__n">1</span>
              <h3>Dicas, não regras</h3>
              <p>Nada aqui é obrigatório. Use o que combinar com o seu jeito de gravar e deixe o resto.</p>
            </article>
            <article className="cartao cartao--creme rev" style={i(1)}>
              <span className="cartao__n">2</span>
              <h3>Seções curtas</h3>
              <p>Cada assunto fica na sua própria seção. Dá para ler uma por vez, em qualquer ordem.</p>
            </article>
            <article className="cartao cartao--creme rev" style={i(2)}>
              <span className="cartao__n">3</span>
              <h3>Para voltar quando quiser</h3>
              <p>O menu marca as seções que você já viu, e os exemplos ficam aqui para consultar antes de gravar.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="casa casa--creme">
        <div className="wrap">
          <header className="cab rev">
            <p className="chip chip--folha">Como funciona</p>
            <h2>Do kit à comissão, em três passos</h2>
          </header>
          <ol className="trilha">
            <li className="rev" style={i(0)}>
              <span className="trilha__n">1</span>
              <h3>Você recebe o kit</h3>
              <p>Três cafés de 250 g e dois drips para provar, e as embalagens vazias da linha inteira para montar o cenário.</p>
            </li>
            <li className="rev" style={i(1)}>
              <span className="trilha__n">2</span>
              <h3>Cria do seu jeito</h3>
              <p>Vídeo ou live, com o produto ligado na sacolinha. É ela que faz o carrinho laranja aparecer para quem assiste.</p>
            </li>
            <li className="rev" style={i(2)}>
              <span className="trilha__n">3</span>
              <h3>Ganha a cada venda</h3>
              <p>Toda compra feita pelo seu conteúdo paga comissão. A taxa de cada produto aparece na Central de Afiliados do TikTok Shop.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="casa">
        <div className="wrap marca">
          <div className="marca__foto rev"><img src="/img/cafezal-largo.jpg" alt="Lavoura de café da Fazenda Divinéia, na Serra da Canastra" width="1600" height="1067" loading="lazy" /></div>
          <div className="marca__txt rev" style={i(1)}>
            <p className="chip chip--sol">Quem somos</p>
            <h2>Um café de família, da Serra da Canastra</h2>
            <p>
              O Café Canastra nasce na Fazenda Divinéia, em Pratinha/MG, a 1.250 m de altitude. A família planta café ali desde 1985, e é ela
              mesma que colhe e torra. É um café especial, 100% arábica, com 84 pontos na escala SCA.
            </p>
            <Link className="btn btn--cafe" href="/convidados/cafe/">Conhecer o café <Seta /></Link>
          </div>
        </div>
      </section>

      <section className="hub" id="secoes">
        <div className="wrap">
          <div className="hub__topo rev">
            <h2>As seções</h2>
            <p className="hub__conta"><span data-vistas>{secoes.length} seções curtas</span><span className="hub__barra" aria-hidden="true"><i data-vistas-barra /></span></p>
          </div>
          <ol className="hub__lista">
            {secoes.map((s, n) => (
              <li key={s.slug} className="rev" style={i(n % 3)}>
                <Link className={`cartao-s cartao-s--${s.cor}`} href={s.href} data-cartao={s.slug}>
                  <span className="cartao-s__txt">
                    <b>{s.titulo}</b>
                    <span>{s.linha}</span>
                    <small><em className="cartao-s__visto">Vista</em></small>
                  </span>
                  <span className="cartao-s__seta"><Seta /></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ajuda">
        <div className="wrap ajuda__in rev">
          <div>
            <h2>Ficou com dúvida? A Canastra responde</h2>
            <p>Sobre o café, a amostra ou a live: é só chamar.</p>
          </div>
          <div className="capa__acoes">
            <a className="btn btn--cafe" href={zap} target="_blank" rel="noopener noreferrer">WhatsApp {contato.whatsappRotulo} <Seta /></a>
            <a className="btn btn--branco" href={`mailto:${contato.email}`}>{contato.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
