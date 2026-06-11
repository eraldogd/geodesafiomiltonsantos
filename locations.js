const LOCATIONS = [
  // ================= SÃO PAULO (Região Concentrada) =================
  {
    "name": "Avenida Paulista (São Paulo, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.5615, "lng": -46.6559,
    "concept": "MTCI / Verticalidades",
    "question": "No arcabouço do Meio Técnico-Científico-Informacional (MTCI), centralidades urbanas como a Paulista atuam como formidáveis polos de 'verticalidades'. Nesta área da Região Concentrada, a altíssima densidade financeira impõe ordens que comandam fluxos nacionais. Contudo, essa modernização hegemônica aniquila totalmente as 'horizontalidades', banindo de forma absoluta o circuito inferior e as dinâmicas informais de sobrevivência do espaço público metropolitano.",
    "answer": "Errado" /* Pegadinha: O circuito inferior e as horizontalidades não são aniquilados; eles resistem, coexistem e disputam o espaço banal simultaneamente ao lado do capital global (ex: ambulantes na Paulista). */
  },
  {
    "name": "Porto de Santos (Santos, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.9275, "lng": -46.3283,
    "concept": "Fixos e Fluxos / Totalidade",
    "question": "O complexo portuário de Santos consolida-se como um 'fixo' geográfico de assombrosa densidade técnica, cuja função espacial primária é garantir a aceleração ininterrupta dos 'fluxos' de mercadorias no sistema-mundo. Por pertencer à Região Concentrada brasileira, suas operações técnicas respondem prioritariamente aos ditames e à racionalidade das cadeias produtivas globais, alienando o território das necessidades imediatas locais.",
    "answer": "Certo"
  },
  {
    "name": "Sede da Embraer (São José dos Campos, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.2167, "lng": -45.8667,
    "concept": "Ciência e Técnica / Região Concentrada",
    "question": "O polo aeroespacial da Embraer materializa a indissociabilidade entre ciência, tecnologia e produção no território. Inserida no coração da Região Concentrada (São Paulo), essa indústria configura um espaço onde a informação se tornou o motor do meio geográfico, rejeitando qualquer conexão com os circuitos da 'globalização perversa' ao democratizar o acesso técnico à população do entorno.",
    "answer": "Errado" /* Pegadinha: A alta tecnologia atende aos interesses do capital corporativo (verticalidades), sendo um dos motores da globalização perversa que aprofunda as desigualdades espaciais. */
  },

  // ================= RIO DE JANEIRO (Região Concentrada) =================
  {
    "name": "CENPES - Ilha do Fundão (Rio de Janeiro, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.8596, "lng": -43.2322,
    "concept": "Meio Técnico-Científico-Informacional",
    "question": "O Centro de Pesquisas da Petrobras ilustra perfeitamente a ascensão da 'racionalidade técnica'. Diferente do meio puramente mecanizado do passado, o espaço geográfico atual abriga sistemas de objetos inteligentes onde a ciência é a força produtiva direta, viabilizando a exploração de fronteiras extremas, como o pré-sal, e reconfigurando o território usado do Estado fluminense.",
    "answer": "Certo"
  },
  {
    "name": "Comunidade da Rocinha (Rio de Janeiro, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.9883, "lng": -43.2472,
    "concept": "Circuitos da Economia Urbana",
    "question": "A Rocinha é uma manifestação brutal do 'espaço banal', onde coabitam todas as dimensões da vida. Nela, o 'circuito inferior' da economia urbana opera intensamente, sendo regido não pela fluidez do capital de giro internacional, mas sim por relações de vizinhança, crédito pessoal, fracionamento de mercadorias e laços de solidariedade que garantem a reprodução da vida dos invisibilizados.",
    "answer": "Certo"
  },

  // ================= MINAS GERAIS (Região Concentrada) =================
  {
    "name": "Centro Histórico (Ouro Preto, MG)",
    "country": "Brasil 🇧🇷",
    "lat": -20.3855, "lng": -43.5035,
    "concept": "Rugosidades / Forma-Conteúdo",
    "question": "A morfologia urbana de Ouro Preto constitui uma 'rugosidade' formidável — uma herança física de sistemas de ações do ciclo aurífero. Na teoria da Forma-Conteúdo, essas ladeiras e igrejas perderam sua essência extrativista original, tornando-se formas fossilizadas no espaço, absolutamente incapazes de absorver novos conteúdos econômicos no Meio Técnico-Científico-Informacional.",
    "answer": "Errado" /* Pegadinha: Rugosidades nunca são "fossilizadas" sem uso. Elas ganham um novo "conteúdo" no presente, neste caso, absorvidas pelos fluxos do turismo global e redes hoteleiras. */
  },
  {
    "name": "Tragédia de Brumadinho (Brumadinho, MG)",
    "country": "Brasil 🇧🇷",
    "lat": -20.1197, "lng": -44.1194,
    "concept": "Território Usado / Perversidade",
    "question": "O desastre de Brumadinho evidencia a brutalidade do 'território usado' pelo capital corporativo no modelo de exportação. O sistema de engenharia da barragem atuou sob a lógica da 'globalização perversa', na qual o tempo frenético das bolsas de valores de minério e a maximização dos lucros anularam a racionalidade protetiva do lugar e da vida.",
    "answer": "Certo"
  },

  // ================= ESPÍRITO SANTO (Região Concentrada) =================
  {
    "name": "Porto de Tubarão (Vitória, ES)",
    "country": "Brasil 🇧🇷",
    "lat": -20.2833, "lng": -40.2417,
    "concept": "Espaço Derivado / Redes",
    "question": "O complexo de Tubarão configura o que Milton Santos denomina de 'espaço derivado'. Suas imensas instalações técnicas não nasceram para atender às demandas sociais orgânicas da população capixaba, mas sim para agir como uma válvula de fluidez, escoando o ferro das rugosidades geológicas de Minas Gerais direto para o consumo siderúrgico asiático e europeu.",
    "answer": "Certo"
  },

  // ================= PARANÁ (Região Concentrada) =================
  {
    "name": "Usina Hidrelétrica de Itaipu (Foz do Iguaçu, PR)",
    "country": "Brasil 🇧🇷",
    "lat": -25.4111, "lng": -54.5914,
    "concept": "Sistemas de Objetos / Segunda Natureza",
    "question": "Monumentos da engenharia como Itaipu representam a conversão definitiva do meio natural em 'segunda natureza' (ou meio técnico). Contudo, por ser um objeto gerido no cone sul da Região Concentrada, Itaipu opera isoladamente, recusando-se a enviar fluxos de energia para as metrópoles informacionais de São Paulo, priorizando exclusivamente as horizontalidades locais.",
    "answer": "Errado" /* Pegadinha: Itaipu integra o Sistema Interligado Nacional (redes). Sua principal função é exatamente alimentar a voracidade técnica e industrial das verticalidades do eixo Rio-São Paulo. */
  },

  // ================= SANTA CATARINA (Região Concentrada) =================
  {
    "name": "Sapiens Parque (Florianópolis, SC)",
    "country": "Brasil 🇧🇷",
    "lat": -27.4243, "lng": -48.4616,
    "concept": "Capital Intelectual / MTCI",
    "question": "No contexto dos 'Quatro Brasis', Santa Catarina compõe a Região Concentrada, dotada de excelente infraestrutura de fluxos imateriais. Polos de inovação tecnológica atuam capturando o capital intangível (cérebros e dados), provando que no período atual a técnica não se baseia apenas na mecanização pesada, mas na informatização profunda da matriz produtiva territorial.",
    "answer": "Certo"
  },

  // ================= RIO GRANDE DO SUL (Região Concentrada) =================
  {
    "name": "Ruínas de São Miguel das Missões (São Miguel das Missões, RS)",
    "country": "Brasil 🇧🇷",
    "lat": -28.5492, "lng": -54.5531,
    "concept": "Tempo e Movimento / Rugosidades",
    "question": "As fundações jesuíticas são o atestado material da sobreposição do tempo no espaço geográfico. Elas configuram 'rugosidades' do período colonial que, ao resistirem à destruição, impõem uma organização espacial diferente. Hoje, o meio técnico ressignifica essas pedras, transformando-as em ativos informacionais e culturais regidos pelo circuito superior do turismo de patrimônio.",
    "answer": "Certo"
  },
  {
    "name": "Polo Petroquímico do Sul (Triunfo, RS)",
    "country": "Brasil 🇧🇷",
    "lat": -29.8517, "lng": -51.385,
    "concept": "Densidade Técnica / Sistemas de Ações",
    "question": "Complexos de alta complexidade em Triunfo são vitais para as cadeias poliméricas do país. Sob a ótica teórica, tais 'sistemas de objetos' operam movidos por 'sistemas de ações' predominantemente solidários, voltados ao bem-estar ecológico da classe operária gaúcha, rejeitando a fluidez competitiva do mercado neoliberal.",
    "answer": "Errado" /* Pegadinha: Sistemas de ações industriais sob a égide capitalista são movidos pela competitividade, maximização de lucro e fluidez do mercado, não por ações filantrópicas ou ecológicas contra o neoliberalismo. */
  },

  // ================= DISTRITO FEDERAL (O Centro-Oeste) =================
  {
    "name": "Esplanada dos Ministérios (Brasília, DF)",
    "country": "Brasil 🇧🇷",
    "lat": -15.7975, "lng": -47.8644,
    "concept": "Centro de Poder / Normas",
    "question": "A inserção de Brasília no Planalto Central rompeu a hegemonia do litoral, reconfigurando os 'Quatro Brasis'. A Esplanada é o núcleo emissor de 'normas' — o componente imaterial da técnica que regula a totalidade do território. É deste lugar que partem as decisões que ordenam as redes e a organização política do espaço banal da nação.",
    "answer": "Certo"
  },
  {
    "name": "Ceilândia (Distrito Federal, DF)",
    "country": "Brasil 🇧🇷",
    "lat": -15.8194, "lng": -48.1067,
    "concept": "Espaço Banal / Segregação",
    "question": "Em contraposição ao Plano Piloto (espaço racionalizado), a Região Administrativa de Ceilândia escancara a 'esquizofrenia do espaço' e a 'globalização perversa'. O planejamento territorial segregacionista empurrou a força de trabalho para a periferia distante, forçando a população a longos deslocamentos e dependência crônica do circuito inferior para sobreviver.",
    "answer": "Certo"
  },

  // ================= GOIÁS (O Centro-Oeste) =================
  {
    "name": "Silos de Grãos Agronegócio (Rio Verde, GO)",
    "country": "Brasil 🇧🇷",
    "lat": -17.7914, "lng": -50.9203,
    "concept": "Quatro Brasis / Agricultura Científica",
    "question": "O Centro-Oeste de Milton Santos é o Brasil da 'agricultura científica'. A modernização do cerrado substituiu a primeira natureza por biotecnologia e maquinário pesado. Os silos operam como formidáveis 'fixos', mas de caráter estritamente autárquico, garantindo a soberania alimentar da região central sem conexões com o comércio internacional marítimo.",
    "answer": "Errado" /* Pegadinha: A agricultura científica do Centro-Oeste (soja/milho) é essencialmente agroexportadora. Ela é altamente dependente de trens, portos (redes) e demandas da Ásia e Europa (fluxos globais). */
  },

  // ================= MATO GROSSO (O Centro-Oeste) =================
  {
    "name": "Rodovia BR-163 (Sorriso, MT)",
    "country": "Brasil 🇧🇷",
    "lat": -12.5444, "lng": -55.7231,
    "concept": "Verticalidades / Especialização Territorial",
    "question": "A paisagem retilínea da soja em Sorriso é a materialidade irrefutável do espaço agrário subordinado à lógica global. Ali, o território sofreu um processo de 'especialização produtiva', onde a informação climática e financeira obedece verticalmente aos pregões da Bolsa de Chicago, alienando a terra das culturas diversificadas de subsistência comunitária.",
    "answer": "Certo"
  },
  {
    "name": "Aldeia Kuikuro - Alto Xingu (MT)",
    "country": "Brasil 🇧🇷",
    "lat": -12.2, "lng": -53.5,
    "concept": "Racionalidade Espacial / O Lugar",
    "question": "O Território Indígena do Xingu representa uma ilha de resistência das antigas formas de lidar com a 'primeira natureza'. A espacialidade indígena funciona através de 'sistemas de ações' pautados pela temporalidade orgânica, em forte contraposição ao tempo acelerado, esquizofrênico e predatório exigido pelo entorno dominado pelo modelo MTCI.",
    "answer": "Certo"
  },

  // ================= MATO GROSSO DO SUL (O Centro-Oeste) =================
  {
    "name": "Hidrovia do Pantanal (Corumbá, MS)",
    "country": "Brasil 🇧🇷",
    "lat": -19.0094, "lng": -57.6533,
    "concept": "Redes / Fluidez Natural-Artificial",
    "question": "As hidrovias do Paraguai-Paraná atestam o conceito de 'redes' no Centro-Oeste. No entanto, por utilizarem o leito natural dos rios pantaneiros, elas independem integralmente de qualquer intervenção do 'meio técnico', configurando fluxos que escapam do controle logístico do Estado e das corporações monopolistas.",
    "answer": "Errado" /* Pegadinha: Hidrovias modernas exigem imensa carga técnica: dragagem constante, portos de transbordo, barcaças de aço e rastreamento via satélite, sendo fortemente dominadas por grandes corporações exportadoras. */
  },

  // ================= BAHIA (Nordeste) =================
  {
    "name": "Polo Petroquímico de Camaçari (Camaçari, BA)",
    "country": "Brasil 🇧🇷",
    "lat": -12.6983, "lng": -38.3283,
    "concept": "Verticalidades / Modernização Nordestina",
    "question": "De acordo com a regionalização dos 'Quatro Brasis', o Nordeste caracteriza-se por difusão rarefeita do meio técnico. Camaçari foi uma inserção forçada pelo Estado militar na década de 1970 para induzir o desenvolvimento. Essa implantação de 'sistemas de objetos' exógenos provocou uma industrialização de enclave, cujas verticalidades criaram distorções frente à realidade agrária do entorno.",
    "answer": "Certo"
  },
  {
    "name": "Agronegócio no Matopiba (Luís Eduardo Magalhães, BA)",
    "country": "Brasil 🇧🇷",
    "lat": -12.0969, "lng": -45.7806,
    "concept": "Expansão da Fronteira / Globalização",
    "question": "No oeste baiano, a mancha do MTCI avança implacável sobre o cerrado nordestino. Através da biogenética e das infraestruturas de precisão, as corporações realizam uma reconfiguração da divisão territorial do trabalho, integrando áreas antes consideradas 'improdutivas' aos seletivos circuitos da especulação de commodities globais.",
    "answer": "Certo"
  },

  // ================= PERNAMBUCO (Nordeste) =================
  {
    "name": "Complexo Portuário de Suape (Cabo de Santo Agostinho, PE)",
    "country": "Brasil 🇧🇷",
    "lat": -8.3944, "lng": -34.9756,
    "concept": "Alienação do Território / Fixos e Fluxos",
    "question": "A implantação do gigante complexo de Suape é o exemplo perfeito de 'alienação territorial' ditada pela globalização perversa. Tais nós hipermodernos são encravados em regiões costeiras não para sanar as deficiências sociais históricas da população pernambucana, mas sim para servir de entreposto técnico-logístico à fluidez das grandes embarcações internacionais de cabotagem.",
    "answer": "Certo"
  },
  {
    "name": "Feira Livre de Caruaru (Caruaru, PE)",
    "country": "Brasil 🇧🇷",
    "lat": -8.2833, "lng": -35.9722,
    "concept": "Lugar / Horizontalidades / Circuito Inferior",
    "question": "Polo econômico do Agreste, a imensa Feira de Caruaru é a apoteose das 'horizontalidades' e do 'espaço banal'. É a prova material de que o 'circuito inferior' possui imensa força de articulação espacial, produzindo trocas comerciais face-a-face baseadas em normas contíguas que independem completamente do uso do dinheiro ou do consumo de bens manufaturados.",
    "answer": "Errado" /* Pegadinha: O circuito inferior utiliza intensamente o dinheiro (ainda que fracionado) e consome sim bens industriais e manufaturados baratos que muitas vezes descem do circuito superior (roupas, plásticos, eletrônicos importados). */
  },

  // ================= CEARÁ (Nordeste) =================
  {
    "name": "Infraestrutura de Cabos Submarinos (Praia do Futuro, CE)",
    "country": "Brasil 🇧🇷",
    "lat": -3.7389, "lng": -38.4556,
    "concept": "MTCI / Redes Materiais da Informação",
    "question": "A geografia das telecomunicações no Ceará evidencia que o Meio Técnico-Científico-Informacional não paira no éter; ele requer bases tangíveis. Fortaleza é o ponto de 'amarração' estratégico (fixos) de espessos feixes de cabos oceânicos de fibra ótica, provando que o fluxo instantâneo da internet demanda uma maciça interferência física e técnica sobre o leito marinho.",
    "answer": "Certo"
  },

  // ================= RIO GRANDE DO NORTE (Nordeste) =================
  {
    "name": "Salinas de Macau (Macau, RN)",
    "country": "Brasil 🇧🇷",
    "lat": -5.115, "lng": -36.634,
    "concept": "Território Usado / Sistemas de Ações",
    "question": "A paisagem salineira potiguar demonstra a apropriação dos fatores geomorfológicos e climáticos (ventos e insolação) por 'sistemas de ações' industriais. No entanto, por se tratar de um extrativismo baseado unicamente nas dádivas da primeira natureza, este espaço permanece incólume às lógicas corporativas de modernização técnica ou especialização territorial impostas pela globalização.",
    "answer": "Errado" /* Pegadinha: As salinas modernas são espaços industriais intensamente mecanizados, organizados por corporações exportadoras químicas que aplicam alta tecnologia (MTCI) na otimização e colheita do sal. */
  },

  // ================= PARAÍBA (Nordeste) =================
  {
    "name": "Polo Tecnológico de Campina Grande (Campina Grande, PB)",
    "country": "Brasil 🇧🇷",
    "lat": -7.2197, "lng": -35.8828,
    "concept": "Quatro Brasis - Nordeste / Inovação Seletiva",
    "question": "Dentro dos 'Quatro Brasis', o Nordeste é visto com menor continuidade técnica. Porém, o polo de software de Campina Grande prova a existência de ilhas de altíssima intencionalidade científica ('manchas do MTCI'). Essa modernização tecnológica atrai capital e subverte a visão de uma região exclusivamente atrelada às dinâmicas agrárias pretéritas do coronelismo.",
    "answer": "Certo"
  },

  // ================= ALAGOAS (Nordeste) =================
  {
    "name": "Foz do Rio São Francisco (Piaçabuçu, AL)",
    "country": "Brasil 🇧🇷",
    "lat": -10.4069, "lng": -36.4344,
    "concept": "A Natureza Artificial / Impacto Técnico",
    "question": "Na visão de Milton Santos, os rios brasileiros tornaram-se redes canalizadas a serviço das usinas do Sudeste e Nordeste. Na foz do São Francisco, o avanço brutal da cunha salina oceânica sobre o continente não é um evento puramente natural, mas o colapso socioambiental provocado pelos 'sistemas de objetos' barrados rio acima (hidrelétricas), que sequestraram a vazão natural do leito.",
    "answer": "Certo"
  },

  // ================= SERGIPE (Nordeste) =================
  {
    "name": "Plataforma de Petróleo (Aracaju, SE)",
    "country": "Brasil 🇧🇷",
    "lat": -10.95, "lng": -37.05,
    "concept": "Técnica / Fluidez Corporativa",
    "question": "As plataformas de exploração em águas sergipanas configuram 'pontos luminosos' na geografia da energia, dotadas de formidável aparato informacional. Essas ilhas flutuantes instauram verticalidades absolutas no oceano, comandadas por centros de decisão muitas vezes situados fora do território estadual, caracterizando a fratura entre o lugar da produção e o centro de comando financeiro.",
    "answer": "Certo"
  },

  // ================= PIAUÍ (Nordeste) =================
  {
    "name": "Parque Nacional da Serra da Capivara (São Raimundo Nonato, PI)",
    "country": "Brasil 🇧🇷",
    "lat": -8.84, "lng": -42.55,
    "concept": "Tempo / Memória Espacial (Rugosidades Indiretas)",
    "question": "Os vestígios pré-históricos da Caatinga oferecem uma leitura primordial do 'tempo espacializado'. Apesar de serem marcas de grupos humanos ancestrais muito anteriores ao capitalismo de acumulação, a inserção dessas áreas em sistemas de tombamento global pela UNESCO integra a Serra aos modernos circuitos imateriais da ciência, pesquisa internacional e turismo técnico.",
    "answer": "Certo"
  },

  // ================= MARANHÃO (Nordeste) =================
  {
    "name": "Centro de Lançamento de Alcântara (Alcântara, MA)",
    "country": "Brasil 🇧🇷",
    "lat": -2.3333, "lng": -44.4167,
    "concept": "Totalidade / Espaço Racionalizado",
    "question": "A implantação da base aeroespacial valeu-se da vantagem posicional equatorial. A base instaurou uma violenta 'racionalidade técnica' sobrepostas a territórios quilombolas ancestrais. A necessidade imperiosa de um espaço hermético e altamente vigiado para inserção em redes satelitais globais resultou na expropriação violenta de 'lugares' habitados por lógicas não-hegemônicas.",
    "answer": "Certo"
  },
  {
    "name": "Terminal Marítimo Ponta da Madeira (São Luís, MA)",
    "country": "Brasil 🇧🇷",
    "lat": -2.55, "lng": -44.38,
    "concept": "Alienação / Fixos e Fluxos",
    "question": "Fim de linha da Ferrovia Carajás, este terminal no Maranhão atua como o vertedouro mineral da Amazônia para o mundo. Analisado sob o prisma da teoria espacial, é um objeto técnico projetado para viabilizar as horizontalidades regionais, fortalecendo e enriquecendo financeiramente todas as comunidades de pescadores locais afetadas pelo vaivém dos navios Valemax.",
    "answer": "Errado" /* Pegadinha: O terminal é a consagração das verticalidades alienantes. Ele serve ao enriquecimento corporativo global e ignora/espreme as horizontalidades orgânicas (pesca de subsistência, comunidades), gerando exclusão. */
  },

  // ================= AMAZONAS (Amazônia) =================
  {
    "name": "Zona Franca de Manaus (Manaus, AM)",
    "country": "Brasil 🇧🇷",
    "lat": -3.1311, "lng": -59.9812,
    "concept": "Quatro Brasis - Amazônia / Enclave Técnico",
    "question": "Na visão de Santos sobre os 'Quatro Brasis', a Amazônia sofreu implantações exógenas recentes sob o fetiche do progresso. O Polo Industrial de Manaus é o arquétipo do 'enclave' informacional: ele concentra altíssima densidade técnica montadora desconectada das matrizes produtivas da floresta ao redor, operando como um cordão umbilical eletrônico atado diretamente ao Sudeste e ao exterior.",
    "answer": "Certo"
  },
  {
    "name": "Teatro Amazonas (Manaus, AM)",
    "country": "Brasil 🇧🇷",
    "lat": -3.1302, "lng": -60.0234,
    "concept": "Rugosidades / Tempo Acumulado",
    "question": "A suntuosidade europeia do Teatro é uma 'rugosidade' indissociável das redes de comércio internacional do extinto Ciclo da Borracha. Como forma herdada de uma verticalidade mercantil pretérita, o edifício testemunha o tempo acumulado no espaço e a maneira cíclica como o capital internacional forja centralidades luxuosas em meio à selva e, após a crise da commodity, recua.",
    "answer": "Certo"
  },

  // ================= PARÁ (Amazônia) =================
  {
    "name": "Usina de Belo Monte (Vitória do Xingu, PA)",
    "country": "Brasil 🇧🇷",
    "lat": -3.1231, "lng": -51.7761,
    "concept": "Território Usado / Conflito de Racionalidades",
    "question": "Belo Monte materializa a violência inerente ao ordenamento macroestrutural sobre o 'espaço banal'. O Estado, aliado a corporações, rasgou o Rio Xingu introduzindo 'sistemas de engenharia' de altíssimo impacto com a justificativa técnica de gerar energia para o país. Tal processo ignora criminosamente a racionalidade, a temporalidade e o modo de vida milenar dos ribeirinhos que ali mantinham suas raízes.",
    "answer": "Certo"
  },
  {
    "name": "Mercado Ver-o-Peso (Belém, PA)",
    "country": "Brasil 🇧🇷",
    "lat": -1.4516, "lng": -48.5041,
    "concept": "Lugar / Porosidade / Espaço Banal",
    "question": "Na metrópole amazônica, o Ver-o-Peso desafia as assepsias dos espaços globais padronizados. Trata-se do triunfo do 'Lugar' e das horizontalidades, uma imensa feira caracterizada por enorme porosidade, onde o cheiro das raízes, a musicalidade do brega e a fricção dos corpos resistem vigorosamente à homogeneização pasteurizada promovida pela 'globalização como fábula'.",
    "answer": "Certo"
  },

  // ================= ACRE (Amazônia) =================
  {
    "name": "Reserva Extrativista Chico Mendes (Xapuri, AC)",
    "country": "Brasil 🇧🇷",
    "lat": -10.651, "lng": -68.504,
    "concept": "Outra Globalização / Horizontalidades",
    "question": "Os seringais representam uma luta intensa contra a monocultura corporativa que devasta a Amazônia. A espacialidade das Resex é fundamentada numa epistemologia solidária e de baixo impacto mecânico. Ali, a união das comunidades locais ensaia o que Milton Santos chamou de 'uma outra globalização', baseada nos laços essenciais das bases populares contra o rolo compressor hegemônico.",
    "answer": "Certo"
  },

  // ================= RONDÔNIA (Amazônia) =================
  {
    "name": "Complexo Hidrelétrico do Madeira (Porto Velho, RO)",
    "country": "Brasil 🇧🇷",
    "lat": -8.761, "lng": -63.903,
    "concept": "Redes de Eletricidade / Fluidez",
    "question": "As barragens no Rio Madeira operam com linhas de transmissão em corrente contínua que serpenteiam a Amazônia e o Centro-Oeste até chegar aos grandes centros industriais paulistas. Segundo a teoria santiana, essa formidável rede de cabos anula as distâncias físicas absolutas, operando como o nervo central que impõe, com extrema eficácia, as vontades do circuito inferior popular à vida corporativa de São Paulo.",
    "answer": "Errado" /* Pegadinha: As redes de transmissão (linhões) anulam distâncias para impor as necessidades de consumo corporativo/industrial do circuito SUPERIOR do Sudeste sobre a paisagem amazônica, jamais o contrário. */
  },

  // ================= RORAIMA (Amazônia) =================
  {
    "name": "Fronteira Brasil-Venezuela (Pacaraima, RR)",
    "country": "Brasil 🇧🇷",
    "lat": 4.475, "lng": -61.144,
    "concept": "O Território Usado / Fronteira Tensa",
    "question": "A fronteira seca no extremo norte desafia o ideário do território como algo fluido e sem barreiras apregoado pela globalização perversa. O espaço ali atua ativamente, onde a fricção institucional do Estado cria gargalos para a mobilidade humana dos refugiados venezuelanos, evidenciando que as redes de circulação de pessoas sofrem severas restrições técnicas, ao contrário do trânsito livre do capital especulativo.",
    "answer": "Certo"
  },

  // ================= AMAPÁ (Amazônia) =================
  {
    "name": "Monumento Marco Zero do Equador (Macapá, AP)",
    "country": "Brasil 🇧🇷",
    "lat": 0.0, "lng": -51.08,
    "concept": "A Natureza do Espaço / Posição Absoluta",
    "question": "A localização do obelisco em Macapá exalta o fenômeno astronômico equinocial. Contudo, em 'A Natureza do Espaço', Milton Santos assevera que, na atualidade do Meio Técnico, os atributos matemáticos ou naturais puros (latitudes e bacias hidrográficas) ditarão o poder de uma nação de maneira absoluta, bastando ter a natureza bruta para reinar na era da informação sem a necessidade de produzir infraestruturas.",
    "answer": "Errado" /* Pegadinha: Milton Santos argumenta exatamente o inverso: no MTCI, a "primeira natureza" perdeu centralidade. O que define o poder geográfico é a "segunda natureza" construída (redes, antenas, ciência, ciência técnica aplicada). Ter a natureza bruta sem técnica não garante hegemonia. */
  },

  // ================= TOCANTINS (Amazônia / Centro-Oeste Transição) =================
  {
    "name": "Ferrovia Norte-Sul (Palmas, TO)",
    "country": "Brasil 🇧🇷",
    "lat": -10.18, "lng": -48.33,
    "concept": "Integração Territorial / Fluxos",
    "question": "Criado na redemocratização, o Tocantins é um território cortado pela espinha dorsal logística da Ferrovia Norte-Sul. Tais fixos lineares são sistemas projetados com intencionalidade óbvia de aumentar a porosidade e a fluidez do Cerrado aos circuitos mercantilizados da globalização, acentuando a divisão inter-regional do trabalho pela exportação massiva das 'commodities' cultivadas no Matopiba.",
    "answer": "Certo"
  },

  // ================= REFORÇOS CONCEITUAIS ADICIONAIS (Circuitos, MTCI, Tempo) =================
  {
    "name": "Centro Expandido, Faria Lima (São Paulo, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.5856, "lng": -46.6775,
    "concept": "Circuito Superior / Globalização",
    "question": "Na Avenida Faria Lima observamos o grau máximo de especialização do 'circuito superior' marginalizado. É um espaço dominado por empresas de baixíssima densidade de capital, informalidade crônica nas contratações bancárias e total ausência de tecnologia informacional nas negociações de valores e fundos.",
    "answer": "Errado" /* Pegadinha: A Faria Lima é o epicentro nervoso do CIRCUITO SUPERIOR monopolista: hiper-informatizado, capital intensivo, oligopolizado pelas redes do capital financeiro global. O contrário do que diz a frase. */
  },
  {
    "name": "Complexo da Maré, Linhas Vermelha e Amarela (Rio de Janeiro, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.858, "lng": -43.241,
    "concept": "A Esquizofrenia do Espaço / Segregação",
    "question": "O contorno da Maré, aprisionado por imensas vias expressas, atesta a violência do meio mecânico contra as vivências horizontais. As pistas foram criadas sob uma racionalidade acelerada para que o capital (automóveis, cargas) sobrevoasse as pobrezas periféricas sem jamais interagir com elas, consubstanciando vias de escoamento vertical alienadas da organicidade do lugar.",
    "answer": "Certo"
  },
  {
    "name": "Ponte Rio-Niterói (Baía de Guanabara, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.871, "lng": -43.155,
    "concept": "Aceleração Espacial / Sistemas de Fixos",
    "question": "A imposição de uma estrutura faraônica de concreto sobre a Baía de Guanabara destruiu, em termos teóricos santianos, a distância e a fricção absoluta entre as duas metrópoles. Ao fazê-lo, a ponte ditou uma nova organização para o 'tempo e movimento' de milhões de trabalhadores na forma de fluxos pendulares diários subordinados à engrenagem metropolitana.",
    "answer": "Certo"
  },
  {
    "name": "Ceagesp (São Paulo, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.535, "lng": -46.741,
    "concept": "Redes de Abastecimento / Fluxos Materiais",
    "question": "O entreposto de alimentos paulista é um 'nó' assombroso onde convergem os fluxos horizontais das redes agrárias de norte a sul do Brasil. Como elemento estabilizador do território usado urbano, sua localização atende a uma complexa intencionalidade de conectar a produção de milhares de agricultores ao imenso circuito comercial da metrópole informacional.",
    "answer": "Certo"
  },
  {
    "name": "Aldeia Maracanã / Entorno do Estádio (Rio de Janeiro, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.912, "lng": -43.227,
    "concept": "Globalização como Fábula e Perversidade",
    "question": "A remoção de aldeamentos e populações periféricas para as obras das 'arenas padrão FIFA' é a face despudorada da globalização perversa operando na malha urbana. Em nome do espaço espetacular (fábula) e dos megaeventos corporativos, a lógica hegemônica expulsa violentamente o espaço banal comunitário, tratando o lugar como uma folha em branco submissa aos fluxos dos dólares transnacionais.",
    "answer": "Certo"
  },
  {
    "name": "Vila Germânica / Oktoberfest (Blumenau, SC)",
    "country": "Brasil 🇧🇷",
    "lat": -26.915, "lng": -49.076,
    "concept": "Rugosidades Culturais Inventadas / Forma",
    "question": "No Vale do Itajaí, as antigas formas europeias herdadas foram capturadas pelo moderno sistema de consumo turístico. Embora as edificações e festividades acionem um imaginário do passado formador do lugar, o fluxo financeiro gerado pela espetacularização dessa memória serve diretamente aos interesses mercantis da reprodução do capital contemporâneo no período técnico.",
    "answer": "Certo"
  },
  {
    "name": "Polo Gesseiro do Araripe (Araripina, PE)",
    "country": "Brasil 🇧🇷",
    "lat": -7.58, "lng": -40.49,
    "concept": "Sistemas de Objetos Precarizados / Técnica",
    "question": "A produção do gesso no sertão pernambucano revela uma face esquecida do meio técnico. Por estar alheio às modernizações do MTCI de ponta, o polo emprega sistemas de engenharia insalubres baseados em fornos a lenha. A globalização ali chega não com satélites ou fibra ótica, mas extraindo lucro através de horizontalidades altamente predatórias dos corpos dos trabalhadores e da biomassa nativa da caatinga.",
    "answer": "Certo"
  },
  {
    "name": "Transposição do Rio São Francisco (Cabrobó, PE)",
    "country": "Brasil 🇧🇷",
    "lat": -8.514, "lng": -39.310,
    "concept": "Meio Técnico / Redesenho do Território",
    "question": "Os faraônicos canais de concreto impostos ao sertão constituem uma intervenção onde o meio técnico tenciona corrigir as ditas falhas hídricas da primeira natureza. Em vez de redesenhar os laços sociais de concentração fundiária, o Estado opta pela saída das 'obras' — criando colossais 'sistemas de objetos' que artificializam o caminho da água para suportar novos fluxos agrícolas e imobiliários.",
    "answer": "Certo"
  },
  {
    "name": "Bairro do Brás (São Paulo, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.541, "lng": -46.615,
    "concept": "Circuito Inferior / Porosidade",
    "question": "A paisagem pulsante do comércio atacadista no Brás ilustra as engrenagens de um circuito inferior de amplitude supranacional (Bolívia, Peru, interior do Brasil). É um espaço que refuta o ordenamento rigoroso corporativo, sobrevivendo graças a extrema porosidade das leis laborais, abrigando imigrantes e trocas intensas e informais que contrariam a esterilização das fachadas de vidro da globalização limpa.",
    "answer": "Certo"
  },
  {
    "name": "Estaleiro Atlântico Sul / Suape (Ipojuca, PE)",
    "country": "Brasil 🇧🇷",
    "lat": -8.406, "lng": -34.965,
    "concept": "Redes de Comando / Forma-Conteúdo",
    "question": "Os estaleiros gigantes concebidos nas últimas décadas no Brasil obedecem perfeitamente à lógica das horizontalidades orgânicas defendidas por Milton Santos. Suas lógicas de instalação buscam o aprimoramento ambiental dos manguezais nordestinos sem nenhum auxílio do BNDES, priorizando a pequena cabotagem pesqueira comunitária frente à avidez do mercado naval.",
    "answer": "Errado" /* Pegadinha: Megaestaleiros são a essência das grandes imposições estatais e corporativas (verticalidades e macroprojetos). Eles impactam duramente a ecologia e as populações, buscando integrar o Brasil no restrito fluxo da engenharia global e extrativismo petrolífero (pré-sal). */
  },
  {
    "name": "Aterro do Flamengo (Rio de Janeiro, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.93, "lng": -43.175,
    "concept": "Técnica a Serviço do Paisagismo / Sistemas Urbanos",
    "question": "A monumental construção do Aterro sobre as águas da baía comprova que os 'sistemas de objetos' oriundos da capacidade de engenharia humana (meio mecânico) não servem exclusivamente à circulação do capital fabril. Ali, a modificação drástica da natureza gerou um novo território usado em prol da reprodução social, dotando a metrópole de fluxos voltados ao lazer e à oxigenação paisagística.",
    "answer": "Certo"
  },
  {
    "name": "Parque Eólico Eólicas de Osório (Osório, RS)",
    "country": "Brasil 🇧🇷",
    "lat": -29.911, "lng": -50.285,
    "concept": "A Natureza Racionalizada / Novos Objetos",
    "question": "As gigantes hélices nos pampas mostram o MTCI escravizando o meio atmosférico (ventos) sob a lógica de mercado. Tais implantações de objetos técnicos avançados alteram a leitura da paisagem litorânea, transformando a primeira natureza gaúcha num grande laboratório de extração elétrica atrelado umbilicalmente aos centros de faturamento corporativo no exterior.",
    "answer": "Certo"
  },
  {
    "name": "Shopping Center Iguatemi / JK (São Paulo, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.59, "lng": -46.689,
    "concept": "Templos do Consumo / Alienação Banal",
    "question": "Milton Santos caracterizou os grandes templos de consumo murados como enclaves da cidadania alienada. O ar-condicionado, os pisos brilhantes e a assepsia de vitrines constituem a vitória absoluta do circuito superior na paisagem urbana, onde as horizontalidades da convivência democrática e orgânica de rua dão lugar a 'fluxos' altamente monitorados e condicionados ao poder de compra dos frequentadores.",
    "answer": "Certo"
  },
  {
    "name": "Ferrovia do Trigo (Vespasiano Corrêa, RS)",
    "country": "Brasil 🇧🇷",
    "lat": -28.98, "lng": -51.87,
    "concept": "Tempo e Movimento / Técnica Brutal",
    "question": "Para garantir a superação dos obstáculos do relevo montanhoso, o meio técnico do século XX impôs uma colossal brutalidade através de dezenas de túneis rochosos e viadutos metálicos. O Estado sacrificou o tempo da natureza pela necessidade premente de acelerar o 'movimento' logístico do Rio Grande do Sul na divisão inter-regional do trabalho.",
    "answer": "Certo"
  },
  {
    "name": "Rodovia Transamazônica (Altamira, PA)",
    "country": "Brasil 🇧🇷",
    "lat": -3.203, "lng": -52.206,
    "concept": "Técnica Inacabada / Rugosidades Lamacentas",
    "question": "Traçada pelos regimes verticais militares para promover a suposta unificação nacional (Integrar para não entregar), a Transamazônica constitui um projeto alienígena à morfologia da floresta. Por não ter concluído sua metamorfose ao meio técnico integral, a rodovia expõe um ambiente onde as tecnologias mal sucedidas sofrem a vingança violenta das chuvas naturais, gerando interrupção crônica dos fluxos regionais.",
    "answer": "Certo"
  },
  {
    "name": "Cais Mauá (Porto Alegre, RS)",
    "country": "Brasil 🇧🇷",
    "lat": -30.027, "lng": -51.233,
    "concept": "Revitalização / Forma-Conteúdo",
    "question": "Os antigos armazéns industriais de ferro do Cais perderam totalmente o seu caráter de 'rugosidade' quando os trens abandonaram o lugar. A partir do momento da oxidação de seus trilhos, a área deixou de compor o arcabouço físico e patrimonial do território, tornando-se uma região inexistente do ponto de vista do espaço geográfico.",
    "answer": "Errado" /* Pegadinha: Nada deixa de existir espacialmente. As rugosidades permanecem no espaço como "formas" inativas aguardando um novo conteúdo social/especulativo/turístico para serem reintegradas nos fluxos do espaço banal atual. */
  },
  {
    "name": "Cidade de Deus (Rio de Janeiro, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.946, "lng": -43.361,
    "concept": "Planejamento Estatal / A Perversão do Espaço Banal",
    "question": "Os grandiosos conjuntos habitacionais cariocas das décadas passadas demonstram como o Estado mobilizou aparatos do meio técnico na tentativa de 'limpar' a vitrine imobiliária central, confinando as populações empobrecidas. Ali, formou-se um lugar de alta densidade demográfica, mas de escassíssima densidade informacional ou de serviços, condenando seus moradores às dificuldades crônicas do distanciamento físico.",
    "answer": "Certo"
  },
  {
    "name": "Ponte Newton Navarro (Natal, RN)",
    "country": "Brasil 🇧🇷",
    "lat": -5.761, "lng": -35.201,
    "concept": "Objetos Técnicos / Vetores de Segregação",
    "question": "Pontes de monumental escala técnica em orlas do Nordeste operam como conectores neutros que jamais interferem nos fluxos verticais do turismo de massas ou no valor da terra (especulação imobiliária), garantindo invariavelmente a manutenção irrestrita das moradias tradicionais nos vilarejos adjacentes.",
    "answer": "Errado" /* Pegadinha: Objetos super técnicos jamais são neutros. A inserção da ponte eleva a atração global de turismo e o preço da terra, forçando a verticalização agressiva dos bairros e ejetando populações originais de baixo rendimento (gentrificação e especulação). */
  },
  {
    "name": "Complexo Siderúrgico Volta Redonda (Volta Redonda, RJ)",
    "country": "Brasil 🇧🇷",
    "lat": -22.523, "lng": -44.104,
    "concept": "O Meio Puramente Técnico",
    "question": "Implantada no coração do Vale do Paraíba, a Companhia Siderúrgica Nacional materializa a transição do Brasil arcaico para o 'Meio Puramente Técnico e Mecânico' fordista. Esta monumental máquina fabril instalada na era Vargas redefiniu radicalmente as articulações regionais da força de trabalho, impondo os ritmos implacáveis da fumaça, do aço e dos turnos ininterruptos à vida operária citadina.",
    "answer": "Certo"
  },
  {
    "name": "Condomínio Alphaville (Barueri, SP)",
    "country": "Brasil 🇧🇷",
    "lat": -23.506, "lng": -46.845,
    "concept": "Enclaves Residenciais / Segregação Espacial",
    "question": "A profusão dos enclaves residenciais de alto padrão escancara a rejeição da elite frente ao 'espaço banal' compartilhado com o circuito inferior. Utilizando-se de vastos e perversos 'sistemas de objetos' de defesa (muros, catracas eletrônicas e câmeras do MTCI), tais condomínios forjam redes privativas alienadas da totalidade urbana onde estão inseridos.",
    "answer": "Certo"
  }
];