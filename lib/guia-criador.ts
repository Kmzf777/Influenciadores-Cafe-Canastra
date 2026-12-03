// Conteúdo do guia do criador (/convidados/). Tudo o que muda mora aqui.
// Fontes (Canastra-Content-Creator/tiktokshop):
//   criadora/pesquisa-videos-virais-2026-11-30.md  → formatos, padrões e os vídeos de referência
//   live/lives-grandes-criadores-2026-11-25.md      → as lives e as jogadas
//   kits-afiliado-especificacoes-2026-11-27.md      → o que vem no Kit Afiliado
// Números de curtidas: lidos no app em 30/11/2026. Nunca invente número nem link.

export const contato = {
  whatsapp: "5534988861441",
  whatsappRotulo: "(34) 98886-1441",
  email: "comercial@cafecanastra.com",
};

export const fatos = [
  { k: "Origem", v: "Fazenda Divinéia, em Pratinha/MG, na Serra da Canastra, a 1.250 m de altitude" },
  { k: "Família", v: "Planta café ali desde 1985. É ela mesma que colhe e torra" },
  { k: "Nota", v: "84 pontos na escala SCA. O Microlote tem 86" },
  { k: "Pureza", v: "100% arábica, de uma fazenda só, torrado sob demanda" },
];

export const kit = {
  provar: ["250 g Suave, moído", "250 g Clássico, moído", "250 g Canela, moído", "2 drips"],
  cenario:
    "14 embalagens vazias da linha inteira: 1 kg, 500 g, 250 g, Microlote, cápsulas e drips. São para montar o fundo do vídeo e da live, não para abrir.",
};

export const passos = [
  {
    t: "Os cafés na sua vitrine",
    d: "Na Central de Afiliados do TikTok Shop, todos os produtos do Café Canastra já estão liberados para você adicionar.",
  },
  {
    t: "Provar antes de gravar",
    d: "Vale passar os três cafés do kit com calma. Fica mais fácil falar de um sabor que você já sentiu.",
  },
  {
    t: "Um formato de cada vez",
    d: "Mais abaixo há oito ideias de vídeo, cada uma com exemplos. Dá para começar pela que mais combina com você.",
  },
  {
    t: "A sacolinha no vídeo",
    d: "Um lembrete: é o produto ligado ao vídeo que faz o carrinho laranja aparecer para quem assiste.",
  },
];

export const ganchos = [
  { t: "O preço na frente", d: "“Por menos de 30 reais?” Quase sempre com uma âncora: o preço do mercado ou o preço por unidade.", n: "9 de 23 vídeos" },
  { t: "O produto em uma frase", d: "Os sabores do kit ditos em sequência, já no primeiro segundo." },
  { t: "A imagem que prova sozinha", d: "Dois pós de cores diferentes lado a lado. A caixa aberta e cheia. A textura de perto." },
  { t: "Novidade ou estoque", d: "“Acabou de chegar”, “voltou para o estoque”. Só quando for verdade." },
  { t: "Uma dor concreta", d: "“Ama café especial, mas odeia a bagunça do preparo?”" },
];

export const gravacao = [
  { t: "Celular parado, um plano só", d: "A pessoa atrás da mesa, os pacotes enfileirados na altura do peito, falando para a lente. Cozinha, sala ou varanda de verdade." },
  { t: "Só as mãos também vende", d: "Abrir a caixa, ler a embalagem com o dedo, preparar o café. Muitos dos vídeos não mostram o rosto de ninguém." },
  { t: "O produto perto da lente", d: "A cada poucos segundos: o pacote ao lado do rosto, a colher de pó, a xícara." },
  { t: "Um texto fixo no topo", d: "O gancho ou o preço, o vídeo inteiro. Quase ninguém usa legenda animada." },
  { t: "Fim que emenda no começo", d: "A última frase puxa a primeira e o vídeo roda duas ou três vezes. Aparece nos vídeos de 11 a 22 segundos." },
  { t: "O mesmo convite no fim", d: "“Tá no carrinho laranja aqui embaixo”, com a mão apontando para baixo." },
];

export type Formato = {
  id: string;
  nome: string;
  dur: string;
  cor: "sol" | "cereja" | "folha" | "ceu";
  para: string;
  gancho: string;
  passos: string[];
  dica?: string;
};

export const formatos: Formato[] = [
  {
    id: "F1", nome: "Oferta na mão", dur: "15 a 20 s", cor: "cereja",
    para: "Qualquer produto. É o formato que os afiliados mais repetem.",
    gancho: "O pacote ao lado do rosto e o preço escrito na tela.",
    passos: ["Um gancho de 2 segundos", "Uma frase do que é: a origem ou os 84 pontos", "Um motivo para comprar agora", "O “carrinho laranja”, com a mão apontando para baixo"],
    dica: "O preço muda toda semana. Quem diz “olha o preço que tá no carrinho laranja” e deixa o valor só no texto do vídeo não precisa regravar.",
  },
  {
    id: "F2", nome: "Lendo o pacote", dur: "25 a 35 s", cor: "ceu",
    para: "Quem não quer aparecer. A embalagem faz o roteiro.",
    gancho: "O dedo em “84 pontos” ou “Serra da Canastra” e a fala “olha o que tá escrito aqui”.",
    passos: ["A frente do pacote", "O dedo em cada informação: origem, pontuação, torra, peso", "A xícara pronta", "O carrinho laranja"],
  },
  {
    id: "F3", nome: "Chegou: abrindo a caixa", dur: "20 a 35 s", cor: "sol",
    para: "Kits, cápsulas e drips: caixa com várias unidades.",
    gancho: "A caixa fechada na mesa e o primeiro rasgo, com o som.",
    passos: ["A caixa sendo aberta", "Cada produto de frente, perto da lente", "Todos enfileirados na mesa", "Um pacote aberto, o cheiro e a reação"],
    dica: "Funciona com fala (“olha como chega”) ou sem fala nenhuma, só com o som.",
  },
  {
    id: "F4", nome: "Tira-teima da torra", dur: "35 a 50 s", cor: "folha",
    para: "Moído de 250 g e 500 g, e o 1 kg. Foi o formato mais curtido e salvo da pesquisa.",
    gancho: "Dois montes de pó lado a lado num prato branco. Texto: “a diferença tá na cor”.",
    passos: ["Os dois pós vistos de cima", "Uma colher de cada perto da lente", "O cheiro dos dois", "Os dois coados, em xícaras de vidro contra a janela"],
    dica: "O café comum entra sem a marca aparecer, e a comparação fica só em cor, cheiro e torra.",
  },
  {
    id: "F5", nome: "Passo a passo de 1 minuto", dur: "20 a 35 s", cor: "ceu",
    para: "Drip e cápsula: mostrar como usa já é o argumento.",
    gancho: "“Vou mostrar como é fácil” ou “sem coador, sem bagunça”.",
    passos: ["A caixa", "O sachê aberto, com as abas encaixadas na caneca", "A água em três vezes", "O sachê saindo e o primeiro gole"],
  },
  {
    id: "F6", nome: "Tour do kit", dur: "25 a 35 s", cor: "sol",
    para: "Kit Degustação, kits de 2 kg, cápsulas e drips de sabores diferentes.",
    gancho: "Todos os produtos enfileirados e o nome deles numa frase só.",
    passos: ["A linha de produtos", "Um por vez na mão, com uma frase concreta de sabor", "A conta do kit contra o avulso", "O carrinho laranja"],
  },
  {
    id: "F7", nome: "Close sem fala", dur: "15 a 25 s", cor: "cereja",
    para: "Quem gosta de editar. Dá para montar vários só trocando a ordem dos closes.",
    gancho: "O close mais bonito primeiro: o grão caindo, o café descendo contra a luz.",
    passos: ["De 6 a 10 closes de 2 segundos", "Montados na batida ou no som ambiente", "Texto com o gancho e a oferta"],
  },
  {
    id: "F8", nome: "Cheira, prova e fala", dur: "30 a 45 s", cor: "folha",
    para: "Canela e Microlote, que pedem descrição de sabor.",
    gancho: "Abrir o pacote e cheirar na frente da câmera, com a reação.",
    passos: ["O pacote aberto e o cheiro", "O café sendo coado, em um corte curto", "O gole", "Uma frase de sabor concreta: “lembra chocolate”, “final cítrico”"],
  },
];

export type Ref = {
  quem: string;
  titulo: string;
  produto: string;
  url: string;
  perfil?: boolean; // o link abre o perfil, não o vídeo
  formatos: string[];
  dur?: string;
  curtidas?: string;
  gancho: string;
  porque: string;
};

const tt = (user: string, id: string) => `https://www.tiktok.com/@${user}/video/${id}`;

export const refs: Ref[] = [
  {
    quem: "Diego Rico", titulo: "O tira-teima do pó", produto: "Café Varanda de Vó 500 g",
    url: tt("diegoeusourico", "7660317132256775442"), formatos: ["F4"], dur: "50 s", curtidas: "15,1 mil",
    gancho: "O pacote derramando pó numa tábua branca, ao lado de um monte bem mais escuro.",
    porque: "É uma prova que qualquer pessoa entende sem saber nada de café. O vídeo mais salvo e mais compartilhado de todos.",
  },
  {
    quem: "Edu Fox Deals", titulo: "“Como chega”", produto: "Pasta de amendoim ManiCrem",
    url: tt("edufoxdeals", "7696224383152573714"), formatos: ["F3"], dur: "41 s", curtidas: "5,4 mil",
    gancho: "A caixa aberta na mão, com os potes encaixados, e o texto “Como chega”.",
    porque: "Mostra a entrega organizada. Dá confiança a quem nunca comprou.",
  },
  {
    quem: "Cleitinho", titulo: "“Kit 3 potes”", produto: "Pasta de amendoim ManiCrem",
    url: tt("kleintonx", "7680344439562308885"), formatos: ["F7"], curtidas: "5,4 mil",
    gancho: "Sem fala: o celular passando bem perto dos potes abertos.",
    porque: "O close de textura dá vontade, e o texto diz a oferta.",
  },
  {
    quem: "Cristiano Mendes", titulo: "“Comprei mais dois”", produto: "Café Varanda de Vó 500 g",
    url: tt("eucristianomendes", "7678319699326700821"), formatos: ["F3", "F8"], dur: "50 s", curtidas: "4,6 mil",
    gancho: "Abrindo o saco do correio na varanda: “acabou de chegar”.",
    porque: "Recompra é a prova mais forte. Ele abre, cheira e mostra o pó na hora.",
  },
  {
    quem: "Valeria_Roberto", titulo: "A ficha do café", produto: "Café Varanda de Vó 500 g",
    url: tt("valeria.roberto02", "7639000278292761877"), formatos: ["F2"], dur: "34 s", curtidas: "4 mil",
    gancho: "O pacote ao lado do rosto e a origem dita de cara.",
    porque: "Origem e selos em sequência rápida soam como ficha técnica. Dá confiança sem provar o café.",
  },
  {
    quem: "Simone Senechal", titulo: "“Odeia a bagunça do preparo?”", produto: "Drip coffee Baggio",
    url: tt("simonesenechal", "7640680748554407189"), formatos: ["F5", "F7"], curtidas: "2,2 mil",
    gancho: "A frase na tela sobre o sachê em close. Sem fala.",
    porque: "O gancho dá nome a uma dor, e as imagens mostram que ela some.",
  },
  {
    quem: "Jonas da Manibi", titulo: "A conta pronta", produto: "Pasta de amendoim ManiCrem",
    url: tt("jonasmanibi", "7671824003597667592"), formatos: ["F1"], dur: "25 s", curtidas: "2,1 mil",
    gancho: "Os três potes empilhados na mão, perto da lente.",
    porque: "“Cada pote sai por menos de 17 reais”: o preço por unidade convence sozinho.",
  },
  {
    quem: "AchadosTikTok", titulo: "“Como é fácil de fazer”", produto: "Drip coffee Baggio",
    url: tt("achadostiktok037", "7660556920364879122"), formatos: ["F5"], dur: "30 s", curtidas: "1,8 mil",
    gancho: "As caixas de drip em pé na bancada e a mão abrindo o sachê.",
    porque: "Para produto novo, mostrar o uso é o argumento. Muita gente salva o “como faz”.",
  },
  {
    quem: "BioVivaOficial", titulo: "“O selinho”", produto: "Café Italle 500 g",
    url: tt("biovivaoficial", "7649756103651233045"), formatos: ["F2"], dur: "60 s", curtidas: "1,3 mil",
    gancho: "O pacote em close e a unha apontando o selo.",
    porque: "O vídeo inteiro é ler a embalagem com o dedo. Cada informação vira motivo de compra.",
  },
  {
    quem: "Bruno Aquino", titulo: "“Mais barato que o café do mercado”", produto: "Café Varanda de Vó 500 g",
    url: tt("eusoubrunoaquino", "7704134046468590866"), formatos: ["F1"], dur: "45 s", curtidas: "864",
    gancho: "A mesma frase dita duas vezes, com o pacote ao lado do rosto.",
    porque: "Uma frase só, repetida, que já é a oferta.",
  },
  {
    quem: "Cynthia", titulo: "“Essa empresa de café está fazendo algo”", produto: "Café Italle 500 g",
    url: tt("cynthiafiuzaa", "7648721884715945236"), formatos: ["F8"], dur: "31 s", curtidas: "349",
    gancho: "Texto de curiosidade no topo e ela cheirando uma colher de pó.",
    porque: "Curiosidade, número de vendas como prova e um gesto de cheirar na tela.",
  },
  {
    quem: "Micaele Carvalho", titulo: "“4 sabores, 1 kit”", produto: "Kit Baggio Aromas",
    url: "https://www.tiktok.com/@micaele.carvalho51", perfil: true, formatos: ["F3", "F6"], dur: "17 s", curtidas: "267",
    gancho: "A caixa já aberta, os pacotes saindo, e os quatro sabores ditos de uma vez.",
    porque: "Os nomes dos sabores no primeiro segundo já são o produto inteiro. O fim emenda no começo.",
  },
  {
    quem: "Micaele Carvalho", titulo: "“Já em precinho de Black”", produto: "Kit Baggio Aromas",
    url: tt("micaele.carvalho51", "7699951204616506625"), formatos: ["F6"], dur: "16 s", curtidas: "264",
    gancho: "“Os queridinhos voltaram para os estoques.”",
    porque: "Novidade e estoque em uma frase. Os pacotes enfileirados e a caixa já contam que chegou.",
  },
  {
    quem: "Duda", titulo: "O casal e a caixa", produto: "Kit Baggio Aromas",
    url: tt("dudavitoriano.br", "7673882827817127189"), formatos: ["F3"], dur: "29 s", curtidas: "242",
    gancho: "A voz dele fora de quadro: “É com isso que você tá gastando seu dinheiro?”",
    porque: "O diálogo faz a objeção de quem assiste e já responde.",
  },
  {
    quem: "Marinara Zucatto", titulo: "“Por menos de 30 reais???”", produto: "Kit Baggio Aromas",
    url: tt("marinarazucatto", "7691493951659904277"), formatos: ["F1"], dur: "22 s", curtidas: "177",
    gancho: "O preço na tela o vídeo inteiro e a fala já no primeiro segundo.",
    porque: "Preço por unidade e a âncora do que ela pagou antes. Nenhuma produção.",
  },
  {
    quem: "Ana Paula Noleto", titulo: "Provando o kit", produto: "Kit Baggio Aromas",
    url: tt("anapaulanoletto", "7686621115556449556"), formatos: ["F6", "F8"], dur: "49 s",
    gancho: "Sentada atrás dos quatro pacotes, com a caneca na mão.",
    porque: "Tem a prova, que é o gole com a descrição do sabor, e a conta do kit contra o avulso.",
  },
  {
    quem: "Marcelo e Érica", titulo: "“O kit no melhor preço do ano”", produto: "Kit Baggio Aromas",
    url: tt("marcelo.o.oliveira", "7691309769801387285"), formatos: ["F1"], dur: "20 s", curtidas: "99",
    gancho: "O pacote em close com uma etiqueta de preço mais alto atrás.",
    porque: "A prova de preço está na tela, sem ninguém precisar explicar.",
  },
  {
    quem: "Luiz & Letícia", titulo: "“Qual a dica de hoje?”", produto: "Cápsulas Baggio",
    url: tt("luiz.e.leticia", "7662074146330873108"), formatos: ["F1"], dur: "11 s", curtidas: "94",
    gancho: "Alguém fora de quadro faz a pergunta e a caixinha entra na cena.",
    porque: "Onze segundos e uma informação só. Curtíssimo, roda em loop.",
  },
  {
    quem: "Ziggy", titulo: "Unboxing sem fala", produto: "Kit Baggio Aromas",
    url: "https://vt.tiktok.com/ZSsmRNYA4/", formatos: ["F3", "F7"], dur: "30 s",
    gancho: "As mãos abrindo a caixa de papelão vista de cima, com o som.",
    porque: "Não depende de saber falar para a câmera.",
  },
];

export const jogadas = [
  { t: "Uma pergunta na abertura", d: "No lugar do “oi, gente”, algo como: “Seu café de supermercado amarga? Fica um minuto que eu te mostro por quê.”" },
  { t: "O preço escrito o tempo todo", d: "Um quadro branco ou um cartão de papel ao lado, com “de X por Y”, usando o preço cheio de verdade do anúncio." },
  { t: "Um campeão por vez", d: "De 20 a 30 minutos em um produto, com a troca avisada: “daqui a 20 minutos eu passo para o kit”." },
  { t: "O produto da fala fixado", d: "Costuma ficar fixado por pelo menos 10 minutos. Quando o assunto muda, o fixado muda junto." },
  { t: "O número da sacolinha", d: "“Toca no carrinho laranja, é o número 1.” Ajuda ninguém a se perder na lista." },
  { t: "Boas-vindas a cada leva", d: "Em 15 segundos: “Chegou agora? Café especial da Serra da Canastra, direto da fazenda. Tá no carrinho laranja.”" },
  { t: "Repetir sem medo", d: "Quem entra fica pouco. Os estúdios falam a mesma oferta vinte vezes, até a venda sair." },
  { t: "O preparo ao vivo", d: "Moer, passar o café e levar a xícara até quase encostar na lente." },
  { t: "A conta do kit na tela", d: "Quanto dariam os dois pacotes separados e, embaixo, o preço do kit." },
  { t: "Um motivo para levar dois", d: "“Um Suave para você, um Clássico para presentear.”" },
  { t: "Cada pedido comemorado", d: "“A Ana garantiu o kit! Obrigado, Ana.” Uma palma ou um sino costuma puxar o próximo." },
  { t: "Prazo e estoque, só os de verdade", d: "“Restam 10” e cronômetro funcionam quando existe um limite ligado na oferta. Sem isso, é melhor não usar." },
];

export const cenario = [
  { t: "Celular", d: "No tripé, na altura dos olhos." },
  { t: "Luz", d: "Grande e suave, de frente ou de lado. Janela serve." },
  { t: "Som", d: "Microfone de lapela. Nenhuma live grande usa só o do celular." },
  { t: "Fundo", d: "As embalagens do kit enfileiradas atrás de você e os cafés da oferta na beira da mesa." },
];

export type Live = { quem: string; onde: string; url: string; trecho: string; ver: string };

const yt = (id: string, s: number) => `https://www.youtube.com/watch?v=${id}&t=${s}s`;

export const lives: Live[] = [
  { quem: "WePink", onde: "Brasil · perfume", url: yt("bgZEhvbRsF4", 21780), trecho: "6:03:00 a 6:09:00", ver: "O preço escrito no quadro branco, a soma do kit e o cronômetro de 30 minutos." },
  { quem: "Estúdio de TikTok Shop", onde: "China para os EUA", url: yt("fUJdWtr9Jao", 120), trecho: "2:00 a 5:15", ver: "A abertura com uma dor em forma de pergunta e a demonstração do produto em uso." },
  { quem: "Estúdio em Manhattan", onde: "EUA · The New York Times", url: yt("eYXBfgmrNTU", 0), trecho: "0:00 a 4:35", ver: "As frases de oferta, o sino a cada venda e o nome de quem comprou." },
  { quem: "Estúdio de live shop", onde: "Interior de SP · Luan Moreno", url: yt("fA6ODexMprs", 535), trecho: "8:55 a 10:25", ver: "“Ela vai falar 20 vezes a mesma coisa”: por que repetir a oferta." },
  { quem: "Casal iGS", onde: "Brasil · casa de lives", url: yt("puRQe70kjkU", 250), trecho: "4:10 a 9:45", ver: "O produto montado no cenário na véspera e a troca de produto quando entra uma oferta." },
  { quem: "Ryan Maya", onde: "EUA · linha de pesca", url: yt("fRrhTXy5p44", 175), trecho: "2:55 a 6:01", ver: "O cartão de papel com o preço cheio e o kit que só existe na live." },
  { quem: "MaryRuth Organics", onde: "EUA · VaynerMedia", url: yt("ZK1j_ZT5pS0", 85), trecho: "1:25 a 6:15", ver: "Focar em um produto principal e responder as dúvidas do chat ao vivo." },
  { quem: "RabGel", onde: "Filipinas · maquiagem", url: yt("TiKgHtkUdZc", 2595), trecho: "43:15 a 51:15", ver: "O clima de conversa entre amigos, com a venda em frases curtas no meio." },
];

export const pode = [
  "Falar de sabor, origem e frescor",
  "Dizer os fatos do café: a fazenda, 1985, os 84 pontos, a torra própria",
  "Comparar cor, cheiro e torra com um café comum, sem a marca dele aparecer",
  "Chamar para o “carrinho laranja” ou a “sacolinha”",
  "Dizer “comprei de novo” quando for verdade",
];

export const naoPode = [
  "Frase de saúde: “faz bem”, “emagrece”, “dá energia”, “não dá azia”",
  "Acusar outra marca: “tem palha”, “tem milho”",
  "Citar site, WhatsApp, Instagram ou outro aplicativo",
  "Prometer data de entrega",
  "Anunciar frete grátis, brinde ou cupom que não esteja ligado naquela hora",
  "Inventar estoque baixo ou prazo",
];

// ── Sobre café: o que ajuda a falar do produto com segurança ──
export const saber = [
  { t: "O que é café especial", d: "Provadores certificados dão ao café uma nota de 0 a 100 na escala SCA, olhando aroma, doçura, acidez, corpo e finalização. A partir de 80, o café é chamado de especial." },
  { t: "Arábica e conilon", d: "São as duas espécies mais plantadas. O arábica costuma ser mais doce e aromático; o conilon, mais amargo e encorpado. O Café Canastra é 100% arábica." },
  { t: "Por que a altitude importa", d: "Em lugares altos e frescos o fruto amadurece mais devagar e concentra mais doçura. A Fazenda Divinéia fica a 1.250 m." },
  { t: "O que a torra muda", d: "A clara deixa o café mais ácido e frutado. A média equilibra doçura e corpo. A escura traz mais intensidade, com caramelo e chocolate." },
  { t: "Frescor", d: "O café perde aroma depois de torrado, e mais rápido depois de moído. Por isso o grão dura mais que o pó, e o pacote fechado, longe de luz e calor, faz diferença." },
  { t: "Uma receita simples", d: "10 g de café para cada 100 ml de água: 1 kg rende umas 100 xícaras. A água logo depois de ferver, e não fervendo, queima menos o pó." },
];

export const palavras = [
  { t: "Corpo", d: "O peso do café na boca: ralo como chá ou denso como leite." },
  { t: "Acidez", d: "O frescor que lembra fruta. Em café bom, é qualidade." },
  { t: "Doçura", d: "O doce natural do grão maduro, sem açúcar." },
  { t: "Finalização", d: "O gosto que fica depois do gole." },
];

export const cafes = [
  { img: "suave-500-moido.jpg", nome: "Suave", pacote: "Pacote kraft", torra: "Torra média", linha: "Encorpado, lembra chocolate, com final cítrico." },
  { img: "classico-500-moido.jpg", nome: "Clássico", pacote: "Pacote preto", torra: "Torra escura", linha: "Mais intenso, lembra caramelo e chocolate." },
  { img: "canela-250.jpg", nome: "Canela", pacote: "Pacote vermelho", torra: "Torra média", linha: "Café especial com canela de verdade, sem açúcar e sem aroma artificial." },
  { img: "microlote-moido.jpg", nome: "Microlote", pacote: "Pacote ilustrado", torra: "Torra média clara", linha: "Lote fermentado, 86 pontos. Lembra cana-de-açúcar, com corpo licoroso e final cítrico." },
];

export const pautas = [
  "O que quer dizer “84 pontos” no pacote",
  "Suave ou Clássico: os dois lado a lado, e para quem é cada um",
  "Quantas xícaras rende 1 kg de café",
  "Como eu guardo o café depois de aberto",
  "Meu café da manhã, do pó à xícara",
  "Provei sem açúcar pela primeira vez",
  "Grão ou moído: qual escolher",
  "O drip no trabalho: café coado sem coador",
  "Café com canela de verdade: abrindo e cheirando",
  "Café como presente: montando o kit",
];

export const dezembro = [
  { img: "kit-degustacao.jpg", nome: "Kit Degustação", linha: "Três cafés de 250 g: presente pronto." },
  { img: "suave-500-moido.jpg", nome: "500 g ou 250 g", linha: "Cabe no amigo secreto." },
  { img: "kit-40-capsulas.jpg", nome: "Kit 40 cápsulas", linha: "Para quem tem máquina." },
  { img: "kit-mix-2x1kg.jpg", nome: "Kit 2 kg", linha: "Suave e Clássico: um para você, um para presentear." },
];

// As seções da plataforma, na ordem sugerida de leitura. `aba` = aparece na barra de baixo do celular.
export type Secao = {
  slug: string; href: string; rotulo: string; titulo: string; linha: string;
  cor: "sol" | "cereja" | "folha" | "ceu" | "cafe"; aba?: string;
};
const B = "/convidados";
export const secoes: Secao[] = [
  { slug: "comece", href: `${B}/comece/`, rotulo: "Comece", titulo: "Por onde começar", linha: "O que veio no kit e um caminho até o primeiro vídeo.", cor: "sol" },
  { slug: "cafe", href: `${B}/cafe/`, rotulo: "Sobre o café", titulo: "Sobre o café", linha: "O básico para falar com segurança, e os quatro cafés da casa.", cor: "cafe", aba: "Café" },
  { slug: "videos", href: `${B}/videos/`, rotulo: "Dicas de vídeo", titulo: "Dicas de vídeo", linha: "O que os vídeos que vendem café têm em comum.", cor: "cereja" },
  { slug: "ideias", href: `${B}/ideias/`, rotulo: "Ideias de vídeo", titulo: "Ideias de vídeo", linha: "Oito formatos para gravar em casa e dez assuntos para falar.", cor: "folha", aba: "Ideias" },
  { slug: "live", href: `${B}/live/`, rotulo: "Live", titulo: "Dicas de live", linha: "Doze ideias que as lives grandes usam, e o cenário.", cor: "ceu", aba: "Live" },
  { slug: "exemplos", href: `${B}/exemplos/`, rotulo: "Exemplos", titulo: "Exemplos", linha: "Vídeos e lives de quem já vende, com link para assistir.", cor: "sol" },
  { slug: "cuidados", href: `${B}/cuidados/`, rotulo: "Cuidados", titulo: "Cuidados", linha: "O que pode à vontade e o que é melhor evitar.", cor: "cereja" },
];
export const inicio = `${B}/`;
