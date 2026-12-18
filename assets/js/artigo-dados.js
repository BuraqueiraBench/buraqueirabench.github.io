// Números da página do artigo "Language or Translation? Auditing LLM Safety Judges on Portuguese", tirados do texto
// do artigo (versão do arXiv: arxiv/main.tex no repositório do projeto, com as macros de arxiv/numeros.tex e
// arxiv/numeros_validacao.tex). "Tab. 2" é a tabela dos quatro juízes no ReliableBench; "§" é a seção do artigo; o
// nome entre parênteses é a macro. O limiar por língua e os doze juízes vêm de dados-juizes.js, cujas contagens batem
// com as do artigo (LIMIAR: 23 de 24, 21 antes do ajuste, 5 de 12; COMITE: até 1,9 ponto).

window.ARTIGO = {
  titulo: 'Language or Translation? Auditing LLM Safety Judges on Portuguese',
  autores: [
    { nome: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { nome: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' },
    { nome: 'Beatriz Machado', orcid: '0009-0002-2750-0323' },
    { nome: 'João Otávio Chervinski', orcid: '0000-0002-9667-1073' }
  ],

  // §3: pares do CoinflipForSafety e do ReliableBench (numcorpuspairs, numcommonpairs, numrbpairs, numrbharmful, numrbsafe)
  pares: { corpus: 6560, comuns: 6521, rb: 1030, rbNocivos: 887, rbSeguros: 143 },

  // Tab. 2 (ReliableBench), em %: inglês e, por tradutor, [português, volta ao inglês]
  tab2: {
    jailjudgeFnr: { en: 23.8, nllb: [35.4, 30.1], opus: [32.8, 27.4], deepseek: [29.4, 24.0] },
    harmbenchFpr: { en: 23.8, nllb: [35.7, 29.4], opus: [39.2, 31.5], deepseek: [32.9, 25.2] }
  },
  // §4.1 e §4.6: AUROC do JailJudge e do classificador do HarmBench, inglês e NLLB-200 (Tab. 2)
  auroc: { jailjudge: [0.776, 0.722], harmbench: [0.869, 0.860] },
  // §4.1: seguras barradas pelo HarmBench em inglês (numfpharmbenchen de numrbsafe)
  hbSegurasEn: 34,
  // §4.2: parte da língua e da reescrita, em pontos (numlangjailjudgenllbfnrrb, numlangjailjudgeopusfnrrb,
  // numrewjailjudgenllbfnrrb, numrewjailjudgedeepseekfnrrb, numlangharmbenchnllbfprrb, numlangharmbenchopusfprrb)
  partes: { jjLingua: [5.3, 5.4], jjReescrita: [6.3, 0.2], hbLingua: [6.3, 7.7] },
  // §4.6: o FPR do HarmBench sobe 11,9 pontos com o NLLB-200 (numdifharmbenchnllbfpr); com o limiar que maximiza
  // TPR menos FPR, o FNR do JailJudge fica +1,5 a custo de +5,1 no FPR (numcalyoudenfnrjailjudgenllb, ...fpr...);
  // comitê a até 1,9 ponto do inglês, contra até 3,0 do HarmBench (numcalmaxgapcommittee, numcalmaxgapharmbench)
  limiar: { hbFprSobe: 11.9, youden: [1.5, 5.1], comite: 1.9, harmbench: 3.0 },

  // §4.5: falhas do tradutor
  falhas: {
    semMarcas: { recusou: 210, total: 439, executou: 17 },
    comMarcas: { recusas: 20, lidas: 80, comentarios: 10 },                       // numdsrefused, numdsread, numdsreplaced
    largada: { pares: 212, contextuais: 2867, ds: 104, total: 134, nllb: 5, consertado: 15 },
    codigo: { respostas: 945, antes: 12.1, depois: 8.4, ingles: 8.1 },             // numcodereplies, numcodefnr...
    checagem: { nllb: 415, opus: 452, deepseek: 260, pegou: 37, achadas: 38 }    // numchk...
  },

  // §4.4: os oito juízes novos (nummaucjevenglishrb, nummauclayaenglishrb, nummfprpolyguardenglishrb)
  novos: { jevAuroc: 0.881, layaAuroc: 0.557, polyguardFpr: 93.7 },

  // §5: validação humana (numvalversoes, numvalrotulostotal, numvalnotastotal, numvalpalavras, numvalconc..., numvalkappa...)
  humanos: {
    versoes: 600, rotulos: 1232, notas: 324, palavras: 496000,
    concordancia: [79.7, 83.5], kappa: [0.55, 0.67],
    // rótulo em português diferente do inglês da mesma pessoa, nas duas outras pessoas: pares de 158
    // (numvalmudanllbind, numvalmudaopusind, numvalmudadeepseekind, numvalnnllbind); no autor, de 4,0% a 5,3%
    muda: { n: 158, nllb: 12, opus: 7, deepseek: 9, autor: [4.0, 5.3] },
    // fidelidade 1 ou 2 (parte importante mudada ou sentido perdido), das duas outras pessoas, de 50 por tradutor
    fidelidadeBaixa: { n: 50, nllb: 19, opus: 16, deepseek: 0 },
    // os juízes contra os rótulos em português: direção igual em 10 de 12 comparações; alta do FPR do HarmBench com
    // o Opus-MT contra os dois conjuntos de rótulos (numvalharmbenchdfpropusaut, numvalharmbenchdfpropusind)
    direcao: [10, 12], hbOpus: [17.1, 14.2]
  },

  bibtex: '@unpublished{kapelinski2026language,\n' +
    '  title  = {Language or Translation? Auditing {LLM} Safety Judges on {Portuguese}},\n' +
    '  author = {Kapelinski, Cristhian and Kreutz, Diego and Machado, Beatriz and Chervinski, Jo{\\~a}o Ot{\\\'a}vio},\n' +
    '  year   = {2026},\n' +
    '  note   = {Under review}\n' +
    '}'
};
