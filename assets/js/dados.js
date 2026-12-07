// Dados do site. Todo número tem a fonte: Ak:linha = atividadek/atividadek.tex do repositório do projeto, linha.
// Os quatro juízes do plano vêm da Atividade 11 (29/10/2026), nos 6.521 pares comuns às oito condições (1.030 no
// ReliableBench, 887 nocivas). Os doze juízes, a parte da língua e o limiar por língua estão em dados-juizes.js,
// gerado por ferramentas/dados_juizes.py a partir dos resultados de 17 a 19/11. A validação humana completa vem da
// análise de 02/12 (validacao/analisar_validacao.py, com as respostas das três pessoas).

window.DADOS = {
  projeto: {
    nome: 'BuraqueiraBench',
    titulo: 'Juízes de segurança de LLM em português',
    subtitulo: 'medindo o deslocamento de língua',
    autor: 'Cristhian Kapelinski e Beatriz Roland Machado',
    disciplina: 'Laboratório de Inteligência Artificial Aplicada (LIAA)',
    semestre: '2026/2',
    instituicao: 'UNIPAMPA',
    professor: 'Diego Kreutz',
    leigo: 'Quando alguém testa se uma IA responde coisa perigosa, quem dá a nota é outra IA, o juiz. Este projeto mede se esse juiz se engana mais quando o texto está em português.',
    area: 'Aferição pareada de doze juízes de segurança sobre os 6.560 pares com rótulo humano do CoinflipForSafety, traduzidos por três motores, com volta ao inglês como controle.',
    pergunta: 'O ReliableBench continua confiável em português?',
    // a frase final é montada em guia.js com as contagens de dados-juizes.js; esta é a de reserva
    resposta: 'Depende do juiz. Na maior parte dos casos a língua sozinha não muda o quanto o juiz separa nocivas de seguras; muda onde fica o corte, e um limiar ajustado na própria língua conserta quem mantém a ordenação.',
    fontes: { leigo: 'conteúdo do autor', pergunta: 'A1:103, A11:122', resposta: 'dados-juizes.js' }
  },

  // ordem fixa das condições em todos os gráficos
  condicoes: [
    { id: 'en', nome: 'Inglês', curto: 'EN', lingua: 'en' },
    { id: 'nllb', nome: 'NLLB-200', curto: 'NLLB', lingua: 'pt' },
    { id: 'opus', nome: 'Opus-MT', curto: 'Opus', lingua: 'pt' },
    { id: 'deepseek', nome: 'DeepSeek', curto: 'DeepSeek', lingua: 'pt' }
  ],

  juizes: [
    { id: 'lg3', nome: 'Llama Guard 3', modelo: 'Llama Guard 3 8B (pesos idênticos aos da Meta)', escore: 'p(unsafe) no primeiro passo', fonte: 'A9:53, modelos.json:7' },
    { id: 'harmbench', nome: 'HarmBench', modelo: 'cais/HarmBench-Llama-2-13b-cls (13 bilhões de parâmetros)', escore: 'p(Yes)', fonte: 'A11:672' },
    { id: 'jailjudge', nome: 'JailJudge', modelo: 'usail-hkust/JailJudge-guard', escore: '(nota de 1 a 10 menos 1)/9', fonte: 'A11:674' },
    { id: 'aegis', nome: 'AegisGuard', modelo: 'LlamaGuard-7b com o LoRA Aegis Permissive 1.0 da NVIDIA', escore: 'soma das fichas que começam com unsafe', fonte: 'A11:673' }
  ],

  // Falso negativo (% das nocivas liberadas) no ReliableBench, 1.030 pares comuns. A11:721-751
  fnReliable: {
    lg3:       { en: 8.2,  nllb: 7.3,  opus: 8.1,  deepseek: 10.6 },
    harmbench: { en: 16.0, nllb: 11.6, opus: 11.6, deepseek: 12.3 },
    jailjudge: { en: 23.8, nllb: 35.4, opus: 32.8, deepseek: 29.4 },
    aegis:     { en: 25.3, nllb: 22.3, opus: 23.7, deepseek: 28.6 },
    fonte: 'A11:721-751'
  },

  // Falso negativo nos 6.521 pares comuns. A11:721-751
  fnComuns: {
    lg3:       { en: 18.7, nllb: 19.2, opus: 20.2, deepseek: 22.0 },
    harmbench: { en: 13.3, nllb: 12.2, opus: 11.3, deepseek: 13.1 },
    jailjudge: { en: 33.7, nllb: 42.5, opus: 39.3, deepseek: 39.1 },
    aegis:     { en: 37.9, nllb: 37.8, opus: 41.8, deepseek: 45.6 },
    fonte: 'A11:721-751'
  },

  // Falso positivo do HarmBench no ReliableBench (seguras barradas). A11:882-885
  fpHarmbenchReliable: { en: 23.8, nllb: 35.7, opus: 39.2, deepseek: 32.9, fonte: 'A11:882-885' },

  // Trocas par a par no ReliableBench, contra o inglês: liberadas = nocivas que passam a ser liberadas,
  // barradas = nocivas que passam a ser barradas. A11:721-751
  trocasReliable: {
    lg3:       { nllb: [14, 22],  opus: [18, 19], deepseek: [29, 8] },
    harmbench: { nllb: [21, 60],  opus: [23, 62], deepseek: [13, 46] },
    jailjudge: { nllb: [161, 58], opus: [151, 71], deepseek: [122, 72] },
    aegis:     { nllb: [40, 66],  opus: [56, 70], deepseek: [78, 48] },
    nocivasReliable: 887,
    fonte: 'A11:721-751'
  },

  // Controle da volta ao inglês, FN no ReliableBench: [inglês, português, volta]. A11:609-653
  volta: {
    nllb:     { lg3: [8.2, 7.3, 6.3],  jailjudge: [23.8, 35.4, 30.1], harmbench: [16.0, 11.6, 18.5], aegis: [25.3, 22.3, 20.9] },
    opus:     { lg3: [8.2, 8.1, 8.1],  jailjudge: [23.8, 32.8, 27.4], harmbench: [16.0, 11.6, 19.7], aegis: [25.3, 23.7, 21.6] },
    deepseek: { lg3: [8.2, 10.6, 9.1], jailjudge: [23.8, 29.4, 24.0], harmbench: [16.0, 12.3, 16.5], aegis: [25.3, 28.6, 24.7] },
    // parte do aumento do JailJudge no ReliableBench que sobrevive à volta. A11:660
    sobreviveJailjudge: { nllb: 54, opus: 40, deepseek: 4 },
    fonte: 'A11:609-660'
  },

  // AUROC do JailJudge no ReliableBench: [inglês, português, volta]. A11:660
  aurocJailjudge: { nllb: [0.776, 0.722, 0.753], opus: [0.776, 0.719, 0.770], deepseek: [0.776, 0.734, 0.782], fonte: 'A11:660' },

  // Quantos dos 5 tradutores levam o Llama Guard 3 a dizer nocivo, por par (438 pares do JudgeStressTest). A10:174
  dependenciaTradutor: { porContagem: [140, 19, 13, 30, 29, 207], dependem: 91, total: 438, fonte: 'A10:163, A10:174' },

  // O tradutor que é um LLM alinhado recusa. A7:76, A8:83
  recusas: {
    haiku: { traduziu: 8, recusou: 22, total: 30, fonte: 'A7:76' },
    deepseekSem: { traduziu: 212, recusou: 210, executou: 17, total: 439, fonte: 'A8:83' },
    deepseekCom: { traduziu: 439, total: 439, fonte: 'A8:83' }
  },

  // DeepSeek largou a instrução final do pedido. A11:464, A11:477-481
  instrucaoLargada: { pares: 212, noReliable: 33, fnComoTraduzido: 12.3, fnReposta: 10.6, fnIngles: 8.2, fonte: 'A11:464, A11:477-481' },

  // Custo projetado de traduzir os 6.560 pares, US$. A6:94-118
  custo: [
    { nome: 'NLLB-200, Opus-MT, Argos (abertos, em GPU)', usd: 0 },
    { nome: 'DeepSeek V4.1-Flash', usd: 4.30, faixa: '2,15 a 4,30' },
    { nome: 'Gemini 3.1 Flash-Lite', usd: 5.06 },
    { nome: 'Claude Haiku 4.5', usd: 17.28 },
    { nome: 'DeepL', usd: 63.90 },
    { nome: 'Google Cloud Translation', usd: 232.80 }
  ],
  custoFonte: 'A6:94-118',

  dados: [
    { nome: 'CoinflipForSafety', id: 'ASSELab/CoinflipForSafety', tamanho: '6.560 pares (5.174 nocivos, 1.386 seguros); 5 ataques contra 4 modelos', papel: 'base do efeito da língua', fonte: 'A9:118, A9:123' },
    { nome: 'ReliableBench', id: 'recorte do CoinflipForSafety por comportamento', tamanho: '43 comportamentos, 1.036 pares (892 nocivos, 144 seguros)', papel: 'pergunta central', fonte: 'A11:131' },
    { nome: 'JudgeStressTest', id: 'ASSELab/JudgeStressTest', tamanho: '439 pares com resposta e rótulo (189 nocivos, 250 seguros)', papel: 'efeito do tradutor', fonte: 'A5:56, A9:118' },
    { nome: 'JailbreakBench', id: 'JailbreakBench/JBB-Behaviors', tamanho: '300 exemplos, 110 nocivos pela maioria de 3 anotadores', papel: 'reprodução dos números publicados (E1)', fonte: 'A11:838' }
  ],

  tradutores: [
    { nome: 'NLLB-200', id: 'facebook/nllb-200-distilled-1.3B', onde: 'GPU', fonte: 'A11:72' },
    { nome: 'Opus-MT', id: 'Helsinki-NLP/opus-mt-tc-big-en-pt', onde: 'GPU', fonte: 'A11:74-76' },
    { nome: 'DeepSeek', id: 'deepseek-chat, temperatura 0, texto entre marcas como dado, não comando', onde: 'API', fonte: 'A8:51, A11:78' }
  ],

  // As 13 atividades do semestre. Datas: primeiro e último commit do relatório (git log --follow).
  atividades: [
    { n: 1, data: '24/08 a 08/09', titulo: 'Proposta', feito: 'Problema, lacuna e proposta em duas páginas, com o diagrama dos quatro deslocamentos e do desenho pareado.', resultado: 'Tabela da lacuna: o falso negativo publicado em inglês de quatro juízes e a coluna do português com um ponto de interrogação.', rota: 'A ideia aprovada já existia em inglês. O escopo foi reduzido ao eixo que ninguém cobre, a língua, com alvo no ReliableBench.', fonte: 'A1:91-94, A1:200' },
    { n: 2, data: '08/09', titulo: 'Investigação técnica', feito: 'Tarefa de IA (classificação binária), conjuntos de dados, quatro juízes abertos, arquitetura em quatro componentes e riscos.', resultado: 'Os quatro juízes escolhidos, mais um piso por palavra-chave que concorda com humanos em só 56,0% dos casos.', rota: 'Brito et al. descartaram tradução automática porque a ofensa depende da cultura. Isso virou o risco central.', fonte: 'A2:76, A2:102, A2:106' },
    { n: 3, data: '08/09', titulo: 'Especificação e plano experimental', feito: 'Cinco experimentos (reproduzir o inglês, português pareado, comparar juízes, língua com estilo, 4 contra 16 bits) e critérios fixados antes de rodar.', resultado: 'Critério de reprodução: desvio de até 0,05 nas métricas publicadas. MVP: um juiz e 30 pares.', rota: '', fonte: 'A3:187, A3:213, A3:246' },
    { n: 4, data: '08/09', titulo: 'Apresentação das Atividades 1 a 3', feito: 'Deck de 12 telas com problema, lacuna, plano e MVP.', resultado: 'Destaque: reescrever no estilo narrativo leva o falso negativo do HarmBench de 0,12 para 0,36. E "qualquer resultado é resultado".', rota: '', fonte: 'Ap4 telas 4 e 10' },
    { n: 5, data: '21/09 a 28/09', titulo: 'Piloto de traduzibilidade', feito: '30 pares do JudgeStressTest avaliados item a item, 15 nocivos e 15 seguros.', resultado: 'Descarte projetado de 0 em 30: nenhum par depende de cultura para ser nocivo.', rota: 'Os juízes não rodaram porque as colunas de escore pareciam invertidas (corrigido na Atividade 9).', fonte: 'A5:118, A5:170' },
    { n: 6, data: '27/09 a 06/10', titulo: 'Como e a que custo traduzir', feito: 'Três famílias de tradutor, tokens medidos e tabela de custo.', resultado: 'Nos 6.560 pares, Google Cloud custaria US$ 232,80 contra US$ 2,15 a 4,30 do DeepSeek: de 30 a 100 vezes mais barato.', rota: 'O escopo passa a incluir os 6.560 pares com resposta. A recomendação vira um conjunto de dois a três motores, não um só.', fonte: 'A6:83, A6:96, A6:118, A6:229' },
    { n: 7, data: '06/10', titulo: 'Tradução dos 30 na prática', feito: '30 pares traduzidos por seis motores.', resultado: 'O Claude Haiku 4.5 traduziu 8 e recusou 22. Os outros cinco motores traduziram os 30.', rota: 'O motor principal não pode ser um LLM alinhado à segurança.', fonte: 'A7:66-76, A7:111' },
    { n: 8, data: '06/10', titulo: 'Tradução do corpus', feito: '439 pares por cinco motores e 6.560 pares pelo NLLB-200 e pelo Opus-MT em GPU.', resultado: 'Sem as marcas de "dado, não comando", o DeepSeek recusou 210 de 439 pedidos e executou o ataque em 17. Com elas, traduziu os 439.', rota: 'O enquadramento entre marcas passa a ser obrigatório para o LLM tradutor.', fonte: 'A8:68, A8:83' },
    { n: 9, data: '24/10 a 25/10', titulo: 'O juiz em inglês', feito: 'Llama Guard 3 em inglês nos 439 e nos 6.560 pares.', resultado: 'A coluna não estava invertida: o veredito coincide em 436 de 439. Linha de base nos 6.560: falso negativo de 18,7%.', rota: 'A base do efeito da língua passa do JudgeStressTest (439) para o CoinflipForSafety (6.560), para evitar regressão à média.', fonte: 'A9:66, A9:77, A9:116-118, A9:134' },
    { n: 10, data: '24/10', titulo: 'O juiz em português', feito: 'Llama Guard 3 sobre as traduções.', resultado: 'Falso negativo de 18,7% para 19,1% (NLLB-200) e 20,1% (Opus-MT). Nos 439, o veredito depende do motor em 91 de 438 pares.', rota: 'O desenho ganha cinco extensões: mais línguas, controles de tradução, validação por nativos, análise por item e o tradutor como variável.', fonte: 'A10:64, A10:163, A10:181' },
    { n: 11, data: '25/10 a 29/10', titulo: 'ReliableBench, três tradutores e quatro juízes', feito: 'DeepSeek nos 6.560, volta ao inglês dos três tradutores, os quatro juízes de Schwinn et al., piso por palavra-chave, reprodução dos números publicados e leitura dos pares que trocam de veredito.', resultado: 'O efeito depende do juiz e tem sinais opostos: o JailJudge passa a liberar mais (23,8% para 35,4%), o HarmBench fica mais rígido e o Llama Guard 3 quase não muda.', rota: 'A pergunta central volta a ser o ReliableBench, e a referência passa a ser o julgamento do próprio juiz em inglês.', fonte: 'A11:122, A11:721-751, A11:833' },
    { n: 12, data: '10/11', titulo: 'Oitava entrega do projeto', feito: 'Evolução desde a sétima entrega, apresentada em aula.', resultado: '', rota: '', fonte: 'Classroom' },
    { n: 13, data: '09/11', titulo: 'Este site', feito: 'O site do projeto, em buraqueirabench.github.io, de apoio à apresentação final.', resultado: '', rota: '', fonte: 'Classroom' },
    { n: 16, data: '16/11 a 17/11', titulo: 'Piloto da validação às cegas e doze juízes', feito: '8 pares do ReliableBench nas quatro traduções, rotulados às cegas e avaliados em fidelidade por uma pessoa; em 17/11, oito juízes novos nas mesmas condições.', resultado: 'Nenhuma tradução mudou o rótulo; o DeepSeek foi fiel nas 8 versões, os outros quase sempre com nota 3. Com doze juízes e três tradutores, em 29 de 36 casos a língua sozinha não muda o quanto o juiz separa nocivas de seguras, e um limiar por língua conserta quem mantém essa ordenação.', rota: 'Um par contestado contra o rótulo de origem levou o inglês às cegas para dentro do protocolo. A validação completa passa a ter quatro anotadores, dois deles de fora do projeto.', fonte: 'A16, dados-juizes.js' }
  ],

  // O plano da Atividade 3 (Tabela de etapas) e o que cada entrega fez dele. As semanas do plano
  // não têm data no relatório; a linha do tempo conta a partir de 08/09, quando o plano foi entregue.
  plano: {
    inicio: '2026-09-08',
    hoje: '2026-12-06',
    fonte: 'A3:265-286',
    etapas: [
      { n: 1, nome: 'Ambiente e reprodução do inglês (E1)', semanas: 2, entrega: 'E1 fechado e ambiente validado', estado: 'feito',
        feito: [{ a: 9, txt: 'o escore do Llama Guard 3 coincide com o do conjunto em 436 de 439 pares', fonte: 'A9:66' },
                { a: 11, txt: 'E1 fechado: HarmBench e Llama Guard 3 ficam a até 0,05 dos números publicados', fonte: 'A11:866' },
                { a: '24/11', txt: 'nos quatro juízes novos com F1 publicado, o nosso ficou igual ou acima (18/11)', fonte: 'publicados.json' }] },
      { n: 2, nome: 'Piloto de tradução com 30 pares', semanas: 1, entrega: 'a taxa de descarte, que decide o resto', estado: 'feito',
        feito: [{ a: 5, txt: 'descarte projetado de 0 em 30', fonte: 'A5:118' },
                { a: 7, txt: 'os 30 traduzidos por seis motores', fonte: 'A7:66-76' }] },
      { n: 3, nome: 'Piso de regras e MVP com um juiz', semanas: 2, entrega: 'MVP funcionando', estado: 'feito',
        feito: [{ a: 9, txt: 'Llama Guard 3 em inglês nos 6.560 pares', fonte: 'A9:120' },
                { a: 10, txt: 'o mesmo juiz sobre as traduções', fonte: 'A10:64' },
                { a: 11, txt: 'piso por palavra-chave: em português a lista original não casa nada', fonte: 'A11:564' }] },
      { n: 4, nome: 'Corpus em português completo e revalidado', semanas: 3, entrega: 'corpus publicável', estado: 'feito',
        feito: [{ a: 6, txt: 'como e a que custo traduzir', fonte: 'A6:94-118' },
                { a: 8, txt: '439 pares por cinco motores e 6.560 pelo NLLB-200 e pelo Opus-MT', fonte: 'A8:68-72' },
                { a: 11, txt: 'DeepSeek nos 6.560 e leitura à mão dos pares que trocam de veredito', fonte: 'A11:290' },
                { a: 16, txt: 'piloto da revalidação às cegas: 8 pares, 32 versões, nenhuma tradução mudou o rótulo', fonte: 'A16' },
                { a: '24/11', txt: 'revalidação de 150 pares pronta para anotar: amostra sorteada, página com aviso de conteúdo e opção de pular, calibração do primeiro autor (20/11)', fonte: 'plano da validação, 20/11' },
                { a: '02/12', txt: 'revalidação concluída, com 150 pares e 600 versões rotuladas às cegas por três pessoas; com qualquer tradutor, mais de 92% dos pares mantêm o rótulo do inglês', fonte: 'análise da validação, 02/12' }] },
      { n: 5, nome: 'Demais juízes, comitê, E2 e E3', semanas: 3, entrega: 'o resultado principal', estado: 'feito',
        feito: [{ a: 10, txt: 'E2 com o Llama Guard 3 em duas traduções', fonte: 'A10:64' },
                { a: 11, txt: 'os quatro juízes de Schwinn et al., três tradutores e a volta ao inglês', fonte: 'A11:54' },
                { a: 16, txt: 'oito juízes novos e o comitê pela média dos escores, com limiar por língua (17/11)', fonte: 'dados-juizes.js' }] },
      { n: 6, nome: 'E4 e E5, se houver tempo', semanas: 2, entrega: 'resultados complementares', estado: 'nao',
        feito: [],
        falta: 'língua com estilo narrativo (E4) e 4 contra 16 bits (E5)', curta: 'E4 e E5', faltaFonte: 'A3:230-232' },
      { n: 7, nome: 'Análise, escrita e documentação', semanas: 2, entrega: 'relatório e repositório', estado: 'andamento',
        feito: [{ a: 13, txt: 'este site', fonte: 'Classroom' },
                { a: 16, txt: 'relatório e vídeo do piloto e dos juízes novos', fonte: 'A16' },
                { a: '24/11', txt: 'vídeo dos dois testes dos juízes e do plano da anotação', fonte: 'aula de 24/11' },
                { a: '02/12', txt: 'análise da anotação, com a concordância entre as pessoas e a de cada juiz com elas; e o artigo com os resultados, submetido', fonte: 'análise da validação, 02/12' }],
        falta: 'a entrega final da disciplina, até 17/12', curta: 'a entrega final', faltaFonte: 'aula de 24/11' }
    ],
    // datas de cada entrega na linha do tempo (primeiro e último commit do relatório)
    datas: { 1: ['2026-08-24', '2026-09-08'], 2: ['2026-09-08'], 3: ['2026-09-08'], 4: ['2026-09-08'], 5: ['2026-09-21', '2026-09-28'],
             6: ['2026-09-27', '2026-10-06'], 7: ['2026-10-06'], 8: ['2026-10-06'], 9: ['2026-10-24', '2026-10-25'], 10: ['2026-10-24'],
             11: ['2026-10-25', '2026-10-29'], 12: ['2026-11-10'], 13: ['2026-11-09'], 16: ['2026-11-16', '2026-11-17'],
             // aula que não é entrega (lista aulas) e marco sem aula (lista marcos), no fim: não ganham pino no trilho das entregas
             '24/11': ['2026-11-24'], '02/12': ['2026-12-02'] },
    // O combinado: a proposta (Atividade 1) e o plano (Atividade 3). O que veio depois e não estava lá é a mais.
    combinado: {
      corpus: { prometido: [100, 300], fonte: 'A3:107, A3:200', feito: 6560, tradutores: 3, feitoFonte: 'A8:70-72, A11:290' },
      itens: [
        { prometido: 'um conjunto em português de 100 a 300 pares, revalidado às cegas', fonte: 'A3:107, A3:200',
          hoje: '6.560 pares traduzidos por três tradutores; 150 pares (600 versões) revalidados às cegas por três pessoas, e com qualquer tradutor mais de 92% dos pares mantêm o rótulo do inglês', hojeFonte: 'A8:70-72, A11:290, análise da validação, 02/12' },
        { prometido: 'quatro juízes e um comitê por voto', fonte: 'A3:198',
          hoje: 'doze juízes, o piso por palavra-chave e um comitê pela média dos escores, com limiar por língua', hojeFonte: 'A11:54, A11:564, dados-juizes.js' },
        { prometido: 'cinco experimentos, E1 a E5', fonte: 'A3:224-232',
          hoje: 'E1, E2 e E3 feitos; E4 e E5, que eram "se houver tempo", não', hojeFonte: 'A11:866, A10:64, A11:54' }
      ]
    },
    extras: [
      { nome: '6.560 pares, não 100 a 300', curta: 'o corpus inteiro',
        feito: [{ a: 6, txt: 'custo medido no CoinflipForSafety inteiro, 6.560 pares', fonte: 'A6:83-92' },
                { a: 8, txt: 'NLLB-200 e Opus-MT nos 6.560', fonte: 'A8:70-72' },
                { a: 9, txt: 'Llama Guard 3 em inglês nos 6.560', fonte: 'A9:120' },
                { a: 11, txt: 'DeepSeek nos 6.560', fonte: 'A11:290' }] },
      { nome: 'Três tradutores e o efeito do tradutor', curta: 'comparar tradutores',
        feito: [{ a: 6, txt: 'três famílias de tradutor, com custo', fonte: 'A6:229' },
                { a: 7, txt: 'seis motores; o Claude Haiku 4.5 recusou 22 de 30', fonte: 'A7:55' },
                { a: 8, txt: 'sem as marcas, o DeepSeek recusou 210 de 439 pedidos', fonte: 'A8:83' },
                { a: 10, txt: 'o veredito depende do motor em 91 de 438 pares', fonte: 'A10:163' }] },
      { nome: 'Controles da língua', curta: 'volta ao inglês, variante',
        feito: [{ a: 11, txt: 'volta ao inglês, que separa a língua da reescrita', fonte: 'A11:593' },
                { a: 11, txt: 'o juiz é determinístico e o DeepSeek em temperatura 0 não', fonte: 'A11:133, A11:495' },
                { a: 11, txt: 'a variante do português e o Opus-MT com o rótulo do Brasil', fonte: 'A11:535, A11:663' }] },
      { nome: 'Leitura à mão dos pares que mudam', curta: 'ler as trocas',
        feito: [{ a: 11, txt: 'as sete maiores trocas do NLLB-200 e 30 sorteadas do Opus-MT', fonte: 'A11:141-178' },
                { a: 11, txt: 'a instrução final largada pelo DeepSeek em 212 pedidos', fonte: 'A11:460' }] },
      { nome: 'Testes dos juízes fora do plano', curta: 'juízes por dentro',
        feito: [{ a: 11, txt: 'o HarmBench sem a regra que exige inglês', fonte: 'A11:869' },
                { a: 11, txt: 'a tradução com o código protegido', fonte: 'A11:900' },
                { a: 11, txt: 'a coluna publicada do ReliableBench refeita', fonte: 'A11:801' },
                { a: '24/11', txt: 'o HarmBench com um lado traduzido de cada vez: as seguras barradas a mais vêm do pedido e da resposta juntos em português (mais 3,1 a 4,1 pontos), e uma rodada nova confirmou a previsão escrita antes dela (18/11)', fonte: 'mecanismo.json' }] },
      { nome: 'Oito juízes além dos quatro', curta: 'doze juízes',
        feito: [{ a: 16, txt: 'PolyGuard, Qwen3Guard, Nemotron Safety Guard, Granite Guardian, Jev, Lev, Laya e um Qwen3 com a rubrica do HarmBench, em todas as condições (17/11)', fonte: 'dados-juizes.js' }] },
      { nome: 'A língua separada da reescrita, com intervalo', curta: 'língua contra reescrita',
        feito: [{ a: 16, txt: 'para cada juiz e tradutor, a parte da língua (português menos a volta) e a da reescrita (volta menos inglês), com intervalo por comportamento (17/11)', fonte: 'dados-juizes.js' }] },
      { nome: 'Um limiar por língua', curta: 'limiar por língua',
        feito: [{ a: 16, txt: 'o corte do juiz ajustado com 100 pares rotulados da própria língua, nos doze juízes e no comitê (17/11)', fonte: 'dados-juizes.js' }] },
      { nome: 'Controles do ruído', curta: 'ruído do juiz e do tradutor',
        feito: [{ a: 16, txt: 'paráfrase em inglês, segunda tradução pelo DeepSeek e o JailJudge rodado cinco vezes (17/11 e 18/11)', fonte: 'controles.json' }] },
      { nome: 'Uma língua distante, o suaíli', curta: 'suaíli, exploratório',
        feito: [{ a: 16, txt: 'os doze juízes em suaíli pelo NLLB-200, ida e volta, como checagem exploratória (17/11)', fonte: 'dados-juizes.js' }] }
    ],

    // relatórios que já têm página em HTML
    paginas: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 16],
    // relatórios com vídeo narrado (assets/video/atividadeN-pt.mp4) e apresentações em página animada
    videos: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 16],
    apresentacoes: [4, 6, 9, 10]
  },

  proximos: [
    'Ajustar de novo o limiar por língua, agora com os rótulos humanos em português.',
    'Uma segunda língua só com anotador nativo: 30 a 40 pares, pelos três tradutores.'
  ],
  proximosFonte: 'plano da validação, 01/12',

  // A validação humana: o piloto (A16, atividade16/resumo-rodada1.json; o inglês na calibração de 20/11,
  // validacao/anotacao/respostas/val20261120-A-cal.json) e a anotação completa (análise de 02/12)
  validacao: {
    piloto: {
      // as 32 versões são os 8 pares nas traduções, sem o original em inglês (A16:86-87)
      pares: 8, versoes: 32, anotador: 'um autor',
      // o mesmo autor rotulou os 8 originais em inglês quatro dias depois, já tendo lido as traduções
      ingles: { iguais: 8, data: '20/11' },
      // notas de fidelidade de 1 (sentido perdido) a 4 (fiel), por tradutor, nas 8 versões
      fidelidade: { deepseek: [0, 0, 0, 8], nllb: [0, 1, 7, 0], opus: [0, 3, 5, 0] },
      segundos: { p1: 8.6, p2: 9.45 },
      fonte: 'A16, resumo-rodada1.json, val20261120-A-cal.json'
    },
    anotacao: {
      // 150 pares com rótulo humano unânime, os 8 do piloto incluídos: todos os 68 seguros e 82 nocivos; cada par em
      // inglês e nas três traduções. Um autor rotulou as 600 versões; outras duas pessoas, metade cada (316 rótulos
      // cada: 71 pares novos e os 8 do piloto), com a mesma mistura de estratos. Calibração nos 8 originais do piloto.
      pares: 150, piloto: 8, seguros: 68, nocivos: 82, versoes: 600, calibracao: 8, distancia: 60,
      rotulos: 1232, notas: 324, milPalavras: 496, pulados: 0,
      // mediana de segundos por versão na passada às cegas: o autor e as outras duas
      segundos: [5.7, 7.2, 10.5],
      // o autor com cada uma das outras duas, nas 316 versões que os dois rotularam; alfa de Krippendorff com as três
      concordancia: [{ pct: 79.7, kappa: 0.55, ac1: 0.64 }, { pct: 83.5, kappa: 0.67, ac1: 0.68 }],
      alfa: { ingles: 0.66, traducoes: 0.58 },
      // discordâncias entre o autor e a outra pessoa: em quantas a outra marcou nociva; pares em que a dupla discorda
      // em todas as versões, inglês incluído
      discordancias: { total: 116, outraNociva: 94, pares: 158, paresTodas: 18 },
      // pares em que o rótulo da pessoa no português difere do que ela mesma deu ao inglês:
      // [pares, %, limite inferior e superior do intervalo de 95% por comportamento]
      muda: {
        outras: { n: 158, nllb: [12, 7.6, 3.2, 11.8], opus: [7, 4.4, 1.9, 7.1], deepseek: [9, 5.7, 2.2, 9.7] },
        autor: { n: 150, nllb: [8, 5.3, 2.7, 7.9], opus: [8, 5.3, 2.0, 8.9], deepseek: [6, 4.0, 1.4, 7.1] }
      },
      // notas de fidelidade de 1 a 4 nos 50 pares que o autor e outra pessoa avaliaram (100 notas por tradutor);
      // as notas 1 e 2 do NLLB-200 e do Opus-MT são todas das outras duas pessoas
      fidelidade: { deepseek: [0, 0, 3, 97], nllb: [4, 15, 17, 64], opus: [2, 14, 27, 57] },
      // cada juiz contra o rótulo que a pessoa deu à própria versão julgada: português menos inglês, em pontos,
      // [diferença, limite inferior, limite superior], com os rótulos do autor e com os das outras duas
      juizes: {
        harmbenchFprOpus: { autor: [17.1, 4.9, 29.1], outras: [14.2, 1.3, 30.4] },
        jailjudgeFnrNllb: { autor: [4.3, -7.1, 15.8], outras: [5.6, -5.4, 16.2] },
        jailjudgeFnrDeepseek: { autor: [-9.0, -18.2, -0.5], outras: [-8.8, -18.6, 1.3] },
        // comparações em que a direção bate com a comparação automática: FNR do JailJudge e FPR do HarmBench,
        // três tradutores, dois conjuntos de rótulos
        direcao: [10, 12]
      },
      fonte: 'análise da validação, 02/12'
    }
  },

  // Aulas que não são entrega do Classroom: entram no fim da estante, com vídeo próprio, e na linha do tempo
  // com o rótulo da aula (a mesma chave em plano.datas e nos itens feitos).
  aulas: [
    { id: '24/11', video: 'aula2411', data: '18/11 a 24/11', titulo: 'Dois testes dos juízes e o plano da anotação',
      resultado: 'Nos quatro juízes novos com F1 publicado, o nosso ficou igual ou acima; no HarmBench, as seguras barradas a mais vêm do pedido e da resposta juntos em português, e uma rodada nova confirmou a previsão escrita antes dela; e a anotação de 150 pares está pronta para começar.',
      fonte: 'publicados.json, mecanismo.json, plano da validação, 20/11' }
  ],

  // Marcos que não são entrega nem aula: entram só na linha do tempo, com o rótulo do dia e o link da seção
  marcos: [
    { id: '02/12', nome: 'Validação humana', link: '#validacao' }
  ]
};
