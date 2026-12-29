const screens = [...document.querySelectorAll('.screen')];
const toast = document.querySelector('#toast');

const modes = {
  plane: ['✈', 'Avião'], train: ['▣', 'Comboio'], metro: ['◉', 'Metro'],
  bus: ['▰', 'Autocarro'], walk: ['♙', 'A pé'], home: ['⌂', 'Em família'],
  mixed: ['↔', 'Metro + autocarro'], multi: ['↔', 'Autocarro + comboio + metro'],
  trainmetro: ['↔', 'Comboio + metro'], activity: ['✦', 'Momento do dia']
};

const cameraIcon = '<svg class="camera-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7.5h3l1.4-2h6.2l1.4 2h3A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5Z"/><circle cx="12" cy="13" r="3.5"/></svg>';

const tripDays = [
  {
    day: 1, date: 'Quarta-feira · 23 dezembro', title: 'Olá, Londres!',
    theme: 'Inverno', clothes: 'Casaco quente', distance: '6,9 km',
    distanceLabel: 'Percurso a pé calculado', stopNote: 'Até chegarmos a casa', routeHeading: 'Roteiro do dia',
    tip: 'O nome oficial do Big Ben pertence apenas ao sino. A torre chama-se Elizabeth Tower.',
    missionTitle: 'O primeiro postal da viagem', missionCopy: 'Fotografem a família com o Big Ben ao fundo.',
    discover: [
      ['A árvore de Trafalgar Square', 'É oferecida todos os anos pela Noruega, em agradecimento pelo apoio britânico durante a Segunda Guerra Mundial.', 'Trafalgar Square'],
      ['London Eye', 'Tem 135 metros de altura e uma volta completa dura cerca de 30 minutos.', 'London Eye'],
      ['Westminster Abbey', 'É aqui que são coroados os reis e rainhas britânicos.', 'Westminster Abbey'],
      ['Melhor fotografia', 'Westminster Bridge é o lugar escolhido para o retrato com o Big Ben ao fundo.', 'Westminster Bridge']
    ],
    stops: [
      ['Gatwick Airport', 'plane', 'Começamos a aventura em Londres.', 'Gatwick Airport'],
      ['Victoria Station', 'train', 'Seguimos de Southern Railway desde Gatwick.', 'Victoria Station London'],
      ['Astral Café', 'walk', 'Uma pausa acolhedora antes do primeiro passeio.', 'Astral Cafe 8 Regency Place London'],
      ['Westminster', 'walk', 'O primeiro encontro com o Tamisa e a cidade.', 'Westminster London'],
      ['Big Ben', 'walk', 'O sino mais famoso de Londres.', 'Big Ben London'],
      ['London Eye', 'walk', 'Atravessamos a ponte para ver a cidade junto ao rio.', 'London Eye'],
      ['Palácio de Westminster', 'walk', 'Um olhar mais demorado sobre o Parlamento.', 'Palace of Westminster'],
      ['Trafalgar Square', 'walk', 'Leões, fontes e a árvore de Natal.', 'Trafalgar Square'],
      ['Charing Cross Station', 'walk', 'Caminhamos desde Trafalgar Square até à estação.', 'Charing Cross Station'],
      ['Kidbrooke Station', 'train', 'Seguimos de Southeastern até ao bairro.', 'Kidbrooke Station'],
      ['Casa', 'walk', 'O último trajeto do dia, de Kidbrooke até casa, é feito a pé.', 'HOME']
    ]
  },
  {
    day: 2, date: 'Quinta-feira · 24 dezembro', title: 'Descobrir Camden',
    theme: 'Véspera', clothes: 'Calçado confortável', distance: '5,2 km',
    distanceLabel: 'Passeio calculado em Camden', stopNote: '4 paragens', routeHeading: 'Roteiro do dia',
    tip: 'Camden ficou famoso pela mistura de mercados, música, arte urbana e culturas de todo o mundo.',
    missionTitle: 'A descoberta mais original', missionCopy: 'Encontrem em Camden algo que não veriam em nenhum outro bairro.',
    discover: [
      ['Amy Winehouse', 'Camden guarda murais, homenagens e uma estátua dedicada à cantora.', 'Amy Winehouse Statue Camden'],
      ['Camden Market', 'Mais de mil lojas e bancas com artesanato, roupa vintage, arte e presentes.', 'Camden Market'],
      ['Street food', 'Hambúrgueres, tacos, ramen, pizza, doces e sabores do mundo inteiro.', 'Camden Market food stalls'],
      ['Cyberdog', 'Luzes néon, robôs, música eletrónica e uma das lojas mais inesperadas de Londres.', 'Cyberdog Camden'],
      ["Regent's Canal", 'Um passeio mais calmo entre barcos coloridos, pontes antigas e cafés.', "Regent's Canal Camden"]
    ],
    stops: [
      ['Casa', 'home', 'Ponto de partida.', 'HOME'],
      ['Camden Town', 'multi', 'Seguimos de autocarro, comboio e metro; em Camden, todo o passeio é feito a pé.', 'Camden Town London'],
      ['Casa da Catinha', 'multi', 'Regressamos de Camden de metro, comboio e autocarro para a consoada.', 'CATINHA'],
      ['Casa', 'walk', 'Depois da consoada, voltamos a pé para dormir.', 'HOME']
    ]
  },
  {
    day: 3, unit: 'momentos', date: 'Sexta-feira · 25 dezembro', title: 'O nosso dia de Natal',
    theme: 'Natal', clothes: 'Pijamas permitidos', distance: 'Em casa',
    distanceLabel: 'Dia de descanso', stopNote: '5 momentos', routeHeading: 'Programa do dia',
    tip: 'No Natal, grande parte dos transportes públicos de Londres não funciona. É o dia perfeito para ficar em família.',
    missionTitle: 'Campeonato oficial da família', missionCopy: 'Escolham os jogos, apontem os resultados e coroem o campeão do Natal.',
    discover: [],
    stops: [
      ['Manhã sem pressas', 'activity', 'Pequeno-almoço demorado, pijamas e conversa.', null],
      ['Pijamas e filmes', 'home', 'Uma história de Natal escolhida por todos.', null],
      ['Almoço de Natal', 'activity', 'A mesa, o prato vencedor e as histórias da família.', null],
      ['Campeonato da família', 'activity', 'Jogos, gargalhadas e muita competição saudável.', null],
      ['Cinema de Natal', 'home', 'Mantas, doces e a votação do filme da noite.', null]
    ]
  },
  {
    day: 4, date: 'Sábado · 26 dezembro', title: 'Londres pelo caminho',
    theme: 'História', clothes: 'Casaco e ténis', distance: '4,0 km',
    distanceLabel: 'Percurso público calculado', stopNote: '9 paragens', routeHeading: 'Roteiro do dia',
    tip: 'A linha que atravessa Greenwich marca o meridiano zero, referência mundial para medir longitudes e fusos horários.',
    missionTitle: 'Duas margens, muitas histórias', missionCopy: 'Escolham a vista favorita entre Greenwich, Tower Bridge e a City.',
    discover: [
      ['Greenwich Park', 'Um dos grandes espaços verdes da cidade, com vistas panorâmicas e o meridiano zero.', 'Greenwich Park London'],
      ['Cutty Sark', 'O veleiro de 1869 é um dos últimos grandes navios do transporte de chá.', 'Cutty Sark London'],
      ['Tower Bridge', 'A ponte basculante foi inaugurada em 1894 e ainda abre para deixar passar barcos.', 'Tower Bridge London'],
      ['Torre de Londres', 'Fortaleza, palácio e prisão com quase mil anos de história e os famosos corvos.', 'Tower of London'],
      ['Catedral de São Paulo', 'A cúpula domina a City; a Whispering Gallery é uma das curiosidades mais conhecidas.', 'St Paul’s Cathedral London']
    ],
    stops: [
      ['Casa', 'home', 'Ponto de partida.', 'HOME'],
      ['Casa da Catinha', 'walk', 'Vamos a pé até ao ponto de encontro da família.', 'CATINHA'],
      ['Greenwich Park', 'bus', 'Seguimos de autocarro até ao parque e ao observatório.', 'Greenwich Park London'],
      ['Cutty Sark', 'walk', 'Descemos a pé até ao histórico veleiro de Greenwich.', 'Cutty Sark London'],
      ['Tower Bridge', 'bus', 'Atravessamos a cidade de autocarro até à ponte.', 'Tower Bridge London'],
      ['Torre de Londres', 'walk', 'Fortaleza, corvos e histórias da coroa.', 'Tower of London'],
      ['Catedral de São Paulo', 'walk', 'Caminhamos pela City até à grande cúpula.', 'St Paul’s Cathedral London'],
      ['Casa da Catinha', 'bus', 'Regressamos de autocarro ao ponto de encontro.', 'CATINHA'],
      ['Casa', 'walk', 'O último troço do dia é sempre feito a pé.', 'HOME']
    ]
  },
  {
    day: 5, date: 'Domingo · 27 dezembro', title: 'O coração de Londres',
    theme: 'Luzes', clothes: 'Agasalho e ténis', distance: '6,5 km',
    distanceLabel: 'Percurso no centro calculado', stopNote: '12 paragens', routeHeading: 'Roteiro do dia',
    tip: 'Covent Garden começou como um mercado de frutas e legumes e hoje conserva a arquitetura vitoriana do século XIX.',
    missionTitle: 'Ver Londres iluminada', missionCopy: 'Olhem para cima, parem muitas vezes e escolham as luzes de Natal favoritas.',
    discover: [
      ['Borough Market', 'Está fechado no nosso Dia 5; mantemos a passagem exterior enquanto escolhemos uma alternativa para comer.', 'Borough Market London'],
      ['Harrods', 'Mais do que uma loja: os salões e as montras de Natal são uma atração por si só.', 'Harrods London'],
      ['Palácio de Buckingham', 'A residência oficial londrina do monarca e o cenário da fotografia de família.', 'Buckingham Palace'],
      ['Piccadilly e M&M’s', 'Painéis luminosos, movimento e quatro pisos de cor e diversão.', 'Piccadilly Circus'],
      ['Chinatown', 'Lanternas, restaurantes e uma missão: provar qualquer coisa nova.', 'Chinatown London'],
      ['Covent Garden', 'Mercado coberto, artistas de rua e a decoração de Natal do West End.', 'Covent Garden London']
    ],
    stops: [
      ['Casa', 'home', 'Ponto de partida.', 'HOME'],
      ['Casa da Catinha', 'walk', 'Vamos a pé até ao ponto de encontro.', 'CATINHA'],
      ['Borough Market', 'train', 'Seguimos de comboio para a zona do mercado, que estará fechado; fazemos apenas uma passagem exterior.', 'Borough Market London'],
      ['Harrods', 'metro', 'Seguimos de metro até Knightsbridge para ver as montras e os salões.', 'Harrods London'],
      ['Palácio de Buckingham', 'walk', 'A residência real no centro da cidade.', 'Buckingham Palace'],
      ['Piccadilly Circus', 'walk', 'Luzes, movimento e os famosos painéis.', 'Piccadilly Circus'],
      ["M&M’s London", 'walk', 'Uma paragem colorida e divertida.', 'M&M’s World London'],
      ['Chinatown', 'walk', 'Portas orientais, lanternas e restaurantes.', 'Chinatown London'],
      ['Covent Garden', 'walk', 'Mercado coberto, artistas e decoração de Natal.', 'Covent Garden London'],
      ['Leicester Square', 'walk', 'Cinema, animação e o centro do West End.', 'Leicester Square London'],
      ['Casa da Catinha', 'train', 'Regressamos de comboio ao ponto de encontro.', 'CATINHA'],
      ['Casa', 'walk', 'Terminamos a última noite com o caminho a pé até casa.', 'HOME']
    ]
  },
  {
    day: 6, date: 'Segunda-feira · 28 dezembro', title: 'Até à próxima, Londres',
    theme: 'Despedida', clothes: 'Casaco e mala leve', distance: '3,3 km',
    distanceLabel: 'Percurso no bairro calculado', stopNote: '7 paragens', routeHeading: 'Roteiro do dia',
    tip: 'Notting Hill é conhecido pelas casas coloridas, pelo Carnaval e por um dos mercados de antiguidades mais famosos do mundo.',
    missionTitle: 'Despedirmo-nos de Londres', missionCopy: 'Uma última fotografia, uma última caminhada e uma memória para levar connosco.',
    discover: [
      ['Casas coloridas', 'Fachadas em tons pastel, pequenas mews e a arquitetura típica do bairro.', 'Notting Hill London'],
      ['A livraria', 'A livraria associada ao filme continua a ser um dos pontos mais fotografados.', 'The Notting Hill Bookshop'],
      ['Portobello Road Market', 'Um mercado histórico conhecido por antiguidades, objetos vintage e colecionáveis.', 'Portobello Road Market'],
      ['Holland Park', 'Um refúgio tranquilo entre jardins, caminhos escondidos e zonas arborizadas.', 'Holland Park London'],
      ['Kyoto Garden', 'Um jardim japonês com cascata, lago de carpas e lanternas de pedra.', 'Kyoto Garden London']
    ],
    stops: [
      ['Casa', 'home', 'Última saída da viagem.', 'HOME'],
      ['Casa da Catinha', 'walk', 'Vamos a pé até ao ponto de encontro antes do passeio.', 'CATINHA'],
      ['Notting Hill', 'trainmetro', 'Seguimos de comboio e metro até às ruas coloridas do bairro.', 'Notting Hill London'],
      ['Portobello Road Market', 'walk', 'Antiguidades, bancas e fachadas cheias de cor.', 'Portobello Road Market'],
      ['Holland Park', 'walk', 'Uma pausa verde no oeste de Londres.', 'Holland Park London'],
      ['Kyoto Garden', 'walk', 'O jardim japonês e o último momento de calma.', 'Kyoto Garden London'],
      ['Gatwick Airport', 'plane', 'Levamos Londres connosco para casa.', 'Gatwick Airport']
    ]
  }
];

const checklistGroups = [
  { title: 'Documentos', icon: '◇', items: ['Passaporte', 'Bilhete/Cartão de embarque', 'ETA aprovada', 'Cartão bancário'] },
  { title: 'Tecnologia', icon: '⌁', items: ['Telemóvel', 'Carregador', 'Powerbank'] },
  { title: 'Roupa de inverno', icon: '❄', items: ['Casaco quente', 'Luvas', 'Gorro e cachecol', 'Calçado confortável', 'Roupa para a consoada', 'Guarda-chuva pequeno'] },
  { title: 'Malas e presentes', icon: '✦', items: ['Presente do Amigo Secreto 😁', 'Medicamentos', 'Produtos de higiene', 'Mochila/Mala para os passeios', 'Garrafa de água', 'Espaço para recordações'] }
];

const transportDays = [
  {
    day: 1, steps: [
      ['plane', 'Chegada a Gatwick', 'Depois de recolher as malas, seguir as indicações para a estação ferroviária.'],
      ['train', 'Gatwick → Victoria', 'Comboio Southern até London Victoria. Confirmar a plataforma nos painéis.'],
      ['walk', 'Westminster a pé', 'Victoria, Astral Café, Westminster, Big Ben, London Eye e Trafalgar Square.'],
      ['train', 'Charing Cross → Kidbrooke', 'Comboio Southeastern e, depois, autocarro até casa.']
    ]
  },
  {
    day: 2, steps: [
      ['bus', 'Casa → Woolwich', 'Autocarro até Woolwich; a linha exata será confirmada no TfL Go.'],
      ['metro', 'Woolwich → Tottenham Court Road', 'Elizabeth line em direção ao centro de Londres.'],
      ['metro', 'Tottenham Court Road → Camden Town', 'Mudar para a Northern line, sentido norte.'],
      ['walk', 'Camden a pé', 'Mercado, lojas, canal e street food fazem-se a caminhar.'],
      ['mixed', 'Camden → Casa da Catinha', 'Metro e autocarro para a consoada; depois regressamos a pé a casa.']
    ]
  },
  {
    day: 3, steps: [
      ['home', 'Natal em família', 'Dia inteiramente em casa, sem depender de transportes públicos.']
    ]
  },
  {
    day: 4, steps: [
      ['walk', 'Casa → Casa da Catinha', 'O primeiro troço é sempre feito a pé.'],
      ['bus', 'Casa da Catinha → Greenwich Park', 'Autocarro; confirmar a melhor linha no próprio dia.'],
      ['walk', 'Greenwich Park → Cutty Sark', 'Descida a pé pelo percurso de Greenwich.'],
      ['bus', 'Cutty Sark → Tower Bridge', 'Autocarro para a zona da Tower Bridge.'],
      ['walk', 'Tower Bridge → Torre de Londres', 'Troço curto junto ao Tamisa.'],
      ['walk', 'Torre de Londres → São Paulo', 'Caminhada pela City até à catedral.'],
      ['bus', 'São Paulo → Casa da Catinha', 'Regresso de autocarro e último troço a pé até casa.']
    ]
  },
  {
    day: 5, steps: [
      ['walk', 'Casa → Casa da Catinha', 'Vamos a pé até ao ponto de encontro.'],
      ['bus', 'Casa da Catinha → Borough Market', 'Autocarro até à zona do mercado, que estará fechado neste dia.'],
      ['bus', 'Borough Market → Harrods', 'Depois da passagem exterior, seguimos de autocarro até Knightsbridge.'],
      ['walk', 'Centro de Londres a pé', 'Harrods, Buckingham, Piccadilly, Chinatown, Covent Garden e Leicester Square.'],
      ['bus', 'Leicester Square → Casa da Catinha', 'Regresso de autocarro e caminhada final até casa.']
    ]
  },
  {
    day: 6, steps: [
      ['walk', 'Casa → Casa da Catinha', 'Última caminhada até ao ponto de encontro.'],
      ['mixed', 'Casa da Catinha → Notting Hill', 'Autocarro e metro; confirmar no TfL Go a opção com menos mudanças.'],
      ['walk', 'Notting Hill → Kyoto Garden', 'Casas coloridas, Portobello Road e Holland Park, tudo a pé.'],
      ['mixed', 'Kyoto Garden → Gatwick', 'Seguir para Victoria e apanhar o comboio Southern para o aeroporto.']
    ]
  }
];

const photoMissions = [
  ['O primeiro postal', 'A família com o Big Ben ao fundo.'],
  ['Camden irreverente', 'Camden Lock, a estátua de Amy Winehouse ou a fachada mais inesperada.'],
  ['O nosso Natal', 'A mesa da família e uma fotografia espontânea de todos juntos.'],
  ['A ponte de Londres', 'A família com a Tower Bridge como cenário.'],
  ['Londres iluminada', 'Todos em frente ao Palácio de Buckingham e as luzes favoritas da noite.'],
  ['A última memória', 'Uma casa colorida de Notting Hill ou a cascata do Kyoto Garden.']
];

const mealMysteries = [
  {
    id: 'meal-23', day: 1, date: '23 dezembro', meal: 'Jantar',
    title: 'Uma comida de conforto que atravessou o Atlântico',
    clue: [
      'É difícil imaginar que uma combinação tão simples tenha uma história tão longa.',
      'Preparações que juntavam massa e queijo já eram conhecidas na Europa há séculos, mas foi no século XVIII que uma versão muito próxima daquela que conhecemos hoje começou a aparecer nos livros de cozinha britânicos.',
      'Em 1769, Elizabeth Raffald publicou uma receita que combinava massa, queijo, manteiga e creme e que era levada ao forno.',
      'Naquela época, este tipo de preparação podia ser considerado bastante sofisticado. Com o passar do tempo, tornou-se muito mais acessível e transformou-se naquilo que hoje chamamos de comfort food.',
      'Depois atravessou o Atlântico e ganhou uma segunda vida nos Estados Unidos, onde se tornou ainda mais famosa.',
      'É curioso pensar que um prato hoje associado a refeições simples e familiares tem as suas raízes numa cozinha europeia do século XVIII.'
    ]
  },
  {
    id: 'meal-24', day: 2, date: '24 dezembro', meal: 'Jantar · Christmas Eve',
    title: 'Uma tradição portuguesa que atravessou o Canal da Mancha',
    clue: [
      'Este prato não nasceu em Inglaterra. Para muitas famílias portuguesas, o seu ingrediente principal está tão ligado ao Natal que a sua ausência seria quase estranha da mesa de 24 de dezembro.',
      'A história deste alimento está ligada ao mar, às viagens e à necessidade de conservar comida durante longos períodos. Portugal desenvolveu ao longo dos séculos uma relação tão forte com ele que acabou por se tornar um dos símbolos mais reconhecidos da nossa gastronomia.',
      'Mas este ano a tradição viaja. Chega a Inglaterra e encontra uma forma diferente de ser preparada.',
      'A versão portuguesa tradicional utiliza um processo de conservação que lhe dá uma identidade muito própria. Nós vamos fazer uma adaptação: utilizar a mesma ideia e o mesmo protagonista, mas numa forma fresca e com uma preparação que não seria a habitual numa mesa portuguesa de Natal.',
      'Os acompanhamentos continuam a olhar para Portugal. O prato, porém, pertence aos dois lugares.'
    ]
  },
  {
    id: 'meal-25-lunch', day: 3, date: '25 dezembro', meal: 'Almoço · Christmas Lunch',
    title: 'Uma ave que veio de outro continente',
    clue: [
      'Antes do século XVI, os europeus não conheciam esta ave. Foi depois da chegada dos europeus às Américas que ela atravessou o Atlântico e começou a aparecer nas mesas europeias.',
      'Em Inglaterra, foi gradualmente associada às grandes refeições festivas. No período Tudor já fazia parte das refeições de algumas famílias abastadas, mas a sua transformação no grande símbolo da mesa de Natal britânica aconteceu muito mais tarde.',
      'Durante a época vitoriana, a imagem do grande jantar de Natal começou a ganhar a forma que hoje reconhecemos.',
      'Ao seu lado aparecem os vegetais do inverno britânico — alguns familiares também em Portugal, outros muito mais associados à paisagem e à cozinha inglesa.',
      'São legumes que resistem ao frio e que durante gerações fizeram parte da alimentação dos meses de Inverno.',
      'Este ano, a preparação ainda é uma surpresa: poderá seguir uma tradição britânica mais elaborada ou simplesmente deixar a ave inteira ser a protagonista.',
      'Mas a ideia é a mesma:',
      'Uma grande refeição de família, com duas tradições à mesma mesa.'
    ]
  },
  {
    id: 'meal-25-dinner', day: 3, date: '25 dezembro', meal: 'Jantar',
    title: 'Uma refeição simples que se tornou britânica',
    clue: [
      'Nem todos os clássicos britânicos têm centenas de anos. Este ganhou popularidade sobretudo durante o século XX.',
      'Até o nome tem uma pequena história: em Inglaterra, existe uma palavra usada para descrever a forma como um determinado alimento é cozinhado inteiro, mantendo aquilo que o envolve naturalmente, como se tivesse um pequeno casaco.',
      'Um dos seus acompanhamentos mais conhecidos atravessou o Atlântico e chegou à Grã-Bretanha no início do século XX. Vendido sobretudo em lata, tornou-se presença habitual nas casas, cafés e cantinas britânicas.',
      'Juntos, transformaram-se numa refeição simples, económica e muito característica da vida quotidiana britânica.'
    ]
  },
  {
    id: 'meal-26', day: 4, date: '26 dezembro', meal: 'Jantar',
    title: 'Quando nada podia ser desperdiçado',
    clue: [
      'Nos séculos XVIII e XIX, a carne era demasiado preciosa para ser desperdiçada. Uma refeição de ontem podia tornar-se o jantar de hoje.',
      'Foi nesse espírito que surgiu este prato: pegar no que tinha sobrado, transformar aquilo numa preparação nova e levá-la novamente ao forno.',
      'O nome que acabou por receber está ligado às casas humildes onde este tipo de comida era particularmente comum.',
      'Existe ainda um prato quase gémeo, preparado de maneira muito semelhante, cujo nome vem de outro animal. A distinção entre os dois tornou-se mais clara com o tempo.',
      'Hoje, aquilo que começou como uma forma económica de aproveitar sobras tornou-se um dos clássicos da cozinha britânica.'
    ]
  },
  {
    id: 'meal-27', day: 5, date: '27 dezembro', meal: 'Jantar',
    title: 'O prato que ganhou o nome durante a guerra',
    clue: [
      'Durante a Primeira Guerra Mundial, a Grã-Bretanha enfrentou enormes dificuldades no abastecimento alimentar. A carne era racionada e as receitas tiveram de se adaptar aos ingredientes disponíveis.',
      'Um alimento muito comum passou a conter mais água e outros ingredientes. Quando era colocado numa frigideira quente, podia acontecer uma coisa bastante inesperada: rebentava.',
      'Foi assim que ganhou o curioso nome pelo qual ainda hoje é conhecido.',
      'A outra metade desta refeição é uma preparação muito mais antiga, feita com um dos alimentos mais importantes da alimentação britânica.',
      'Juntos, tornaram-se um dos grandes clássicos dos pubs e da comida caseira britânica. E, para completar a refeição, há também uma pequena referência ao campo britânico.'
    ],
    closing: 'Este Natal não é uma tentativa de escolher entre Portugal e Inglaterra. É uma mesa onde as duas histórias se podem sentar juntas.'
  }
];

const dessertMysteries = [
  {
    id: 'dessert-apple', group: 'Começamos por Inglaterra 🇬🇧',
    title: 'Uma sobremesa que quase podia ser um símbolo britânico',
    clue: ['Poucas sobremesas estão tão ligadas à cozinha britânica como esta. Fruta cozida no forno, muitas vezes envolvida numa massa, numa sobremesa que atravessou gerações e chegou muito além das cozinhas onde nasceu. É daquelas receitas que aparecem em livros de cozinha britânicos há muito tempo e que hoje são imediatamente reconhecidas como um clássico.']
  },
  {
    id: 'dessert-bread', group: 'Começamos por Inglaterra 🇬🇧',
    title: 'Uma sobremesa feita para aproveitar o que já existia em casa',
    clue: ['Há uma antiga tradição britânica de transformar pão que já não estava fresco numa sobremesa completamente diferente. Em vez de o deitar fora, juntavam-se ingredientes simples e levava-se tudo ao forno, criando algo quente, reconfortante e muito próprio dos dias frios.']
  },
  {
    id: 'dessert-victoria', group: 'Começamos por Inglaterra 🇬🇧',
    title: 'Um bolo com sangue real',
    clue: ['O meu nome ficou ligado a uma rainha e a uma época inteira da história britânica. Tornei-me especialmente associado ao famoso afternoon tea e acabei por me transformar num dos bolos britânicos mais conhecidos.', 'Levo o nome de uma rainha. Mas não preciso de uma coroa para aparecer à nossa mesa.']
  },
  {
    id: 'dessert-mince-pies', group: 'Começamos por Inglaterra 🇬🇧',
    title: 'Pequenas tartes com séculos de Natal',
    clue: ['Tenho uma história muito antiga e, apesar de hoje ser difícil imaginar o Natal britânico sem mim, a minha origem é bem mais curiosa do que parece.', 'Durante séculos, a minha receita foi mudando e aquilo que hoje se encontra no meu interior já não é exatamente aquilo que lhe deu o nome. Tornei-me, sobretudo, um pequeno símbolo da época natalícia britânica.', 'Este ano, haverá para partilhar à mesa.']
  },
  {
    id: 'dessert-christmas', group: 'Começamos por Inglaterra 🇬🇧',
    title: 'Quando o Natal se transforma numa sobremesa',
    clue: ['Há sobremesas que são apenas doces de Natal. E depois há aquelas que, para muita gente, praticamente são o Natal britânico.', 'A minha história foi sendo construída ao longo de séculos, até me tornar especialmente associada ao Natal britânico. Este ano não vamos passar horas a preparar-me — vamos comprar-me — mas não podia faltar.']
  },
  {
    id: 'dessert-pao-lo', group: 'Agora atravessamos o Canal 🇵🇹',
    title: 'Um bolo português com séculos de história',
    clue: ['Sou um dos grandes clássicos da doçaria portuguesa e a minha história é bastante antiga.', 'A minha receita parece simples, mas há uma razão para existirem tantas versões diferentes: em Portugal, várias regiões criaram a sua própria maneira de me fazer. Algumas versões ficam altas e leves, outras mais húmidas e cremosas.', 'Sou presença habitual em festas, mesas de família e épocas especiais — e há poucos portugueses que não reconheçam o meu nome.']
  },
  {
    id: 'dessert-cloud', group: 'Agora atravessamos o Canal 🇵🇹',
    title: 'Uma nuvem com nome inesperado',
    clue: ['O meu nome parece pertencer a outro lugar e a outro contexto histórico, mas em Portugal transformou-se no nome de uma sobremesa muito leve e delicada.', 'É um daqueles doces que parecem simples à primeira vista, mas cuja preparação exige algum cuidado. Tornou-se um clássico da doçaria portuguesa e continua a aparecer em muitas mesas de festa.', 'O meu nome é provavelmente a maior pista de todas — mas será que conseguem perceber porquê?']
  },
  {
    id: 'dessert-rice', group: 'A mesma ideia, dois países 🇵🇹 🇬🇧',
    title: 'A mesma sobremesa, dois países',
    clue: ['Portugal e Inglaterra têm duas sobremesas que partem praticamente da mesma ideia: transformar um ingrediente muito simples numa sobremesa cremosa e reconfortante.', 'Os nomes são diferentes, a preparação também, e o resultado final não é exatamente igual. Este Natal vamos fazer uma pequena comparação entre as duas.']
  },
  {
    id: 'dessert-joao', group: 'E depois há as nossas receitas ❤️',
    title: 'Um clássico que todos adoram',
    clue: ['Há receitas que podem até não ter uma história de séculos, mas têm uma coisa igualmente importante: são daquelas que todos esperam encontrar na mesa.', 'Esta é a receita da Maria João e tornou-se um daqueles clássicos da família que simplesmente têm de aparecer no Natal. E, para alguém nesta mesa, é difícil imaginar uma sobremesa melhor.']
  },
  {
    id: 'dessert-fernanda', group: 'E depois há as nossas receitas ❤️',
    title: 'Uma tradição que veio com a família',
    clue: ['Há sobremesas que passam a fazer parte da nossa vida quando as famílias se juntam.', 'Esta é uma receita da Fernanda e, desde que as nossas famílias se juntaram, passou também a fazer parte das nossas mesas e das nossas memórias.', 'Hoje já não é apenas “a sobremesa da Fernanda”. É uma das nossas.']
  }
];

let currentPhotoDay = 1;
let photoUrls = [];
let pendingPhotoContext = null;
let currentDiaryDay = 1;

let currentDay = 1;

function goTo(id) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => {
    const target = button.dataset.go === 'day' ? 'maps' : button.dataset.go;
    if (target === 'maps') {
      const requestedDay = Number(button.dataset.tripDay);
      if (requestedDay >= 1 && requestedDay <= tripDays.length) currentDay = requestedDay;
      renderMap(currentDay);
    }
    if (button.dataset.go === 'checklist') renderChecklist();
    if (button.dataset.go === 'transport') renderTransport(currentDay);
    if (button.dataset.go === 'photos') renderPhotos(currentDay);
    if (button.dataset.go === 'diary') renderDiary(currentDay);
    if (button.dataset.go === 'markets') renderMarkets();
    if (button.dataset.go === 'weather') renderWeather();
    if (button.dataset.go === 'mystery') renderMysteries();
    goTo(target);
  });
});

document.querySelector('#toggle-all').addEventListener('click', event => {
  const grid = document.querySelector('.card-grid');
  const expanded = grid.classList.toggle('expanded');
  event.currentTarget.textContent = expanded ? 'Mostrar menos' : 'Ver tudo';
});

function mapHref(place) {
  if (place === 'HOME') {
    const address = localStorage.getItem('family-trips-home-address');
    return address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` : '';
  }
  if (place === 'CATINHA') {
    const address = localStorage.getItem('family-trips-catinha-address');
    return address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` : '';
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

function routeHref(day) {
  const homeAddress = localStorage.getItem('family-trips-home-address');
  const catinhaAddress = localStorage.getItem('family-trips-catinha-address');
  const publicStops = day.stops.map(stop => {
    if (stop[3] === 'HOME') return homeAddress;
    if (stop[3] === 'CATINHA') return catinhaAddress;
    return stop[3];
  }).filter(Boolean);
  if (!publicStops.length) return '';
  if (publicStops.length === 1) return mapHref(publicStops[0]);
  const origin = encodeURIComponent(publicStops[0]);
  const destination = encodeURIComponent(publicStops[publicStops.length - 1]);
  const waypoints = publicStops.slice(1, -1).map(encodeURIComponent).join('%7C');
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${waypoints ? `&waypoints=${waypoints}` : ''}`;
}

function completionKey(day) { return `family-trips-day-${day}-completed`; }
function getCompleted(day) {
  try { return JSON.parse(localStorage.getItem(completionKey(day)) || '[]'); }
  catch { return []; }
}
function saveCompleted(day, completed) { localStorage.setItem(completionKey(day), JSON.stringify(completed)); }

function renderDay(dayNumber) {
  const day = tripDays.find(item => item.day === dayNumber) || tripDays[0];
  currentDay = day.day;
  document.querySelector('#day-ribbon').textContent = `DIA ${day.day}`;
  document.querySelector('#day-date').textContent = day.date;
  document.querySelector('#day-title').textContent = day.title;
  document.querySelector('#day-theme').textContent = day.theme;
  document.querySelector('#day-clothes').textContent = day.clothes;
  document.querySelector('#day-distance').textContent = day.distance;
  document.querySelector('#day-distance-label').textContent = day.distanceLabel;
  const unit = day.unit || (day.stops.length === 1 ? 'paragem' : 'paragens');
  document.querySelector('#day-stop-count').textContent = `${day.stops.length} ${unit}`;
  document.querySelector('#day-stop-note').textContent = day.stopNote;
  document.querySelector('#route-heading').textContent = day.routeHeading;
  document.querySelector('#day-pill').textContent = `${day.stops.length} ${unit}`;
  document.querySelector('#day-tip').textContent = day.tip;
  document.querySelector('#mission-title').textContent = day.missionTitle;
  document.querySelector('#mission-copy').textContent = day.missionCopy;
  document.querySelector('#discover-source').hidden = day.day === 1;

  const completed = getCompleted(day.day);
  document.querySelector('#timeline').innerHTML = day.stops.map((stop, index) => {
    const [name, mode, description, place] = stop;
    const [icon, modeLabel] = modes[mode];
    const isDone = completed.includes(index);
    const placeAction = place
      ? `<a class="maps-link" target="_blank" rel="noopener" href="${mapHref(place)}">Abrir no Maps ↗</a>`
      : '<span class="private-place">Local familiar privado</span>';
    const photoAction = `<button class="stop-photo-button" type="button" data-photo-day="${day.day}" data-photo-stop="${index}" data-photo-name="${escapeHtml(name)}" data-photo-compact="false" aria-label="Tirar fotografia em ${escapeHtml(name)}">${cameraIcon}<span class="stop-photo-label">Fotografar</span></button>`;
    return `<li class="${isDone ? 'done' : ''}" data-stop="${index}">
      <button class="timeline-dot" aria-label="Marcar ${name} como ${isDone ? 'não concluído' : 'concluído'}">${isDone ? '✓' : index + 1}</button>
      <div><span class="transport ${mode}">${icon} ${modeLabel}</span><h4>${name}</h4><p>${description}</p><div class="stop-actions">${placeAction}${photoAction}</div></div>
    </li>`;
  }).join('');
  updateStopPhotoCounts(day.day);

  document.querySelector('#discover-grid').innerHTML = day.discover.map(item => {
    const [title, copy, place] = item;
    const action = place
      ? `<a class="discover-link" target="_blank" rel="noopener" href="${mapHref(place)}">Ver no Maps ↗</a>`
      : '';
    return `<article class="discover-card"><span class="discover-star">✦</span><h4>${title}</h4><p>${copy}</p>${action}</article>`;
  }).join('');

  document.querySelectorAll('#day-selector button').forEach(button => {
    const isCurrent = Number(button.dataset.day) === day.day;
    button.classList.toggle('active', isCurrent);
    button.setAttribute('aria-current', isCurrent ? 'page' : 'false');
  });

  const missionButton = document.querySelector('#mission-button');
  const accepted = localStorage.getItem(`family-trips-day-${day.day}-mission`) === 'yes';
  missionButton.classList.toggle('accepted', accepted);
  missionButton.textContent = accepted ? 'Missão aceite ✓' : 'Aceitar missão';
}

function renderMap(dayNumber) {
  const day = tripDays.find(item => item.day === dayNumber) || tripDays[0];
  currentDay = day.day;
  document.querySelector('#map-day-label').textContent = `Dia ${day.day} · ${day.date.split('·')[0].trim()}`;
  document.querySelector('#map-day-title').textContent = day.title;
  document.querySelector('#map-distance').textContent = day.distance === 'Em casa' ? 'Dia sem percurso' : `${day.distance} a pé`;

  document.querySelector('#map-route').innerHTML = day.stops.map((stop, index) => {
    const [name, mode, description, place] = stop;
    const [icon, modeLabel] = modes[mode];
    const href = place ? mapHref(place) : '';
    const isPrivatePlace = !place || place === 'HOME' || place === 'CATINHA';
    const action = href
      ? `<a target="_blank" rel="noopener" href="${href}" aria-label="Abrir ${name} no Maps">↗</a>`
      : place === 'HOME' ? '<button class="map-address-config" data-address="home" type="button" aria-label="Configurar morada de Casa">⌂</button>'
      : place === 'CATINHA' ? '<button class="map-address-config" data-address="catinha" type="button" aria-label="Configurar morada da Casa da Catinha">⌂</button>' : '';
    const photoAction = `<button class="map-stop-photo stop-photo-button" type="button" data-photo-day="${day.day}" data-photo-stop="${index}" data-photo-name="${escapeHtml(name)}" data-photo-compact="true" aria-label="Tirar fotografia em ${escapeHtml(name)}">${cameraIcon}</button>`;
    return `<article class="map-stop ${isPrivatePlace ? 'private' : ''}">
      <span class="map-node">${index + 1}</span>
      <div><small>${icon} ${modeLabel}</small><h4>${name}</h4><p>${description}</p></div><div class="map-stop-actions">${action}${photoAction}</div>
    </article>`;
  }).join('');
  updateStopPhotoCounts(day.day);

  const routeButton = document.querySelector('#map-route-button');
  const href = routeHref(day);
  routeButton.hidden = !href;
  if (href) routeButton.href = href;
  document.querySelectorAll('#map-day-selector button').forEach(button => {
    const active = Number(button.dataset.mapDay) === day.day;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });

  document.querySelector('#map-discover-grid').innerHTML = day.discover.map(item => {
    const [title, copy, place] = item;
    const action = place ? `<a class="discover-link" target="_blank" rel="noopener" href="${mapHref(place)}">Ver no Maps ↗</a>` : '';
    return `<article class="discover-card"><span class="discover-star">✦</span><h4>${title}</h4><p>${copy}</p>${action}</article>`;
  }).join('');
  document.querySelector('#map-discover-section').hidden = day.discover.length === 0;
  document.querySelector('#map-day-tip').textContent = day.tip;
  document.querySelector('#map-mission-title').textContent = day.missionTitle;
  document.querySelector('#map-mission-copy').textContent = day.missionCopy;
  const missionButton = document.querySelector('#map-mission-button');
  const accepted = localStorage.getItem(`family-trips-day-${day.day}-mission`) === 'yes';
  missionButton.classList.toggle('accepted', accepted);
  missionButton.textContent = accepted ? 'Missão aceite ✓' : 'Aceitar missão';
}

function checklistKey(groupIndex, itemIndex) { return `family-trips-check-v2-${groupIndex}-${itemIndex}`; }

function renderChecklist() {
  const groups = document.querySelector('#checklist-groups');
  groups.innerHTML = checklistGroups.map((group, groupIndex) => `
    <section class="check-group">
      <div class="check-group-title"><span>${group.icon}</span><h3>${group.title}</h3></div>
      ${group.items.map((item, itemIndex) => {
        const checked = localStorage.getItem(checklistKey(groupIndex, itemIndex)) === 'yes';
        return `<label class="check-item ${checked ? 'checked' : ''}">
          <input type="checkbox" data-group="${groupIndex}" data-item="${itemIndex}" ${checked ? 'checked' : ''}>
          <span class="check-box">✓</span><span>${item}</span>
        </label>`;
      }).join('')}
    </section>`).join('');
  updateChecklistProgress();
}

function renderTransport(dayNumber) {
  const day = tripDays.find(item => item.day === dayNumber) || tripDays[0];
  const transport = transportDays.find(item => item.day === day.day) || transportDays[0];
  document.querySelector('#transport-day-label').textContent = `Dia ${day.day} · ${day.date.split('·')[0].trim()}`;
  document.querySelector('#transport-day-title').textContent = day.title;
  document.querySelector('#transport-day-count').textContent = `${transport.steps.length} ${transport.steps.length === 1 ? 'troço' : 'troços'}`;
  document.querySelector('#transport-steps').innerHTML = transport.steps.map((step, index) => {
    const [mode, title, copy] = step;
    const [icon, label] = modes[mode];
    return `<article><span class="transport-step-icon ${mode}">${icon}</span><div><small>${label}</small><h4>${title}</h4><p>${copy}</p></div><span class="transport-step-number">${index + 1}</span></article>`;
  }).join('');
  document.querySelectorAll('#transport-day-selector button').forEach(button => {
    const active = Number(button.dataset.transportDay) === day.day;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });
}

function updateChecklistProgress() {
  const inputs = [...document.querySelectorAll('#checklist-groups input')];
  const done = inputs.filter(input => input.checked).length;
  document.querySelector('#checklist-progress-text').textContent = `${done} de ${inputs.length} prontos`;
  document.querySelector('#checklist-progress-bar').style.width = `${inputs.length ? (done / inputs.length) * 100 : 0}%`;
}

function diaryStorageKey(day) { return `family-trips-diary-day-${day}`; }

function getDiaryEntries(day) {
  try { return JSON.parse(localStorage.getItem(diaryStorageKey(day)) || '[]'); }
  catch { return []; }
}

function saveDiaryEntries(day, entries) {
  localStorage.setItem(diaryStorageKey(day), JSON.stringify(entries));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

function renderDiary(dayNumber) {
  currentDiaryDay = dayNumber;
  const day = tripDays.find(item => item.day === dayNumber) || tripDays[0];
  const entries = getDiaryEntries(day.day).sort((a, b) => b.createdAt - a.createdAt);
  document.querySelector('#diary-day-title').textContent = `Dia ${day.day} · ${day.title}`;
  document.querySelector('#diary-count').textContent = `${entries.length} ${entries.length === 1 ? 'entrada' : 'entradas'}`;
  document.querySelector('#diary-empty').hidden = entries.length > 0;
  document.querySelectorAll('#diary-day-selector button').forEach(button => {
    const active = Number(button.dataset.diaryDay) === day.day;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });
  document.querySelector('#diary-entries').innerHTML = entries.map(entry => {
    const date = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(entry.createdAt));
    return `<article class="diary-entry" data-entry="${entry.id}">
      <div class="diary-entry-top"><span class="entry-mood">${escapeHtml(entry.moodSymbol)}</span><div><b>${escapeHtml(entry.author)}</b><small>${escapeHtml(entry.mood)} · ${date}</small></div><button class="diary-remove" aria-label="Eliminar memória">×</button></div>
      <p>${escapeHtml(entry.text).replace(/\n/g, '<br>')}</p>
    </article>`;
  }).join('');
}

function renderMarkets() {
  document.querySelectorAll('.market-card[data-market]').forEach(card => {
    const button = card.querySelector('.market-save');
    if (!button) return;
    const saved = localStorage.getItem(`family-trips-market-${card.dataset.market}`) === 'yes';
    button.classList.toggle('saved', saved);
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-pressed', saved ? 'true' : 'false');
  });
}

const weatherCodeLabels = {
  0: ['Sol', '☀'], 1: ['Pouco nublado', '☀'], 2: ['Parcialmente nublado', '☁'], 3: ['Nublado', '☁'],
  45: ['Nevoeiro', '≋'], 48: ['Nevoeiro', '≋'], 51: ['Chuvisco', '☂'], 53: ['Chuvisco', '☂'], 55: ['Chuvisco', '☂'],
  61: ['Chuva', '☂'], 63: ['Chuva', '☂'], 65: ['Chuva forte', '☂'], 71: ['Neve', '❄'], 73: ['Neve', '❄'], 75: ['Neve', '❄'],
  80: ['Aguaceiros', '☂'], 81: ['Aguaceiros', '☂'], 82: ['Aguaceiros fortes', '☂'], 95: ['Trovoada', 'ϟ']
};

function clothingAdvice(maximum, rain) {
  const warmth = maximum <= 6 ? 'casaco muito quente, camisola térmica, gorro e luvas' : maximum <= 10 ? 'casaco quente, camisola e cachecol' : 'casaco e roupa por camadas';
  return rain >= 50 ? `${warmth}; levar impermeável e guarda-chuva.` : `${warmth}; calçado confortável.`;
}

async function renderWeather() {
  const start = new Date('2026-12-23T00:00:00Z');
  const end = new Date('2026-12-28T23:59:59Z');
  const now = new Date();
  const daysUntil = Math.ceil((start - now) / 86400000);
  const status = document.querySelector('#forecast-status');
  const container = document.querySelector('#weather-days');
  const tripDates = tripDays.map(day => `<article class="weather-card waiting"><div><span>DIA ${day.day}</span><small>${day.date.split('·')[0].trim()}</small></div><strong>—</strong><p>Previsão a confirmar</p><small>Roupa recomendada mais perto da viagem.</small></article>`).join('');

  if (now > end || daysUntil > 16) {
    status.innerHTML = `<span>☁</span><div><b>A previsão ainda não está disponível</b><p>Faltam ${Math.max(0, daysUntil)} dias. A aplicação tentará atualizar automaticamente cerca de duas semanas antes da partida.</p></div>`;
    container.innerHTML = tripDates;
    return;
  }

  status.innerHTML = '<span>↻</span><div><b>A atualizar Londres…</b><p>A obter a previsão para os dias da viagem.</p></div>';
  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FLondon&start_date=2026-12-23&end_date=2026-12-28';
    const response = await fetch(url);
    if (!response.ok) throw new Error('forecast unavailable');
    const data = await response.json();
    container.innerHTML = data.daily.time.map((date, index) => {
      const code = weatherCodeLabels[data.daily.weather_code[index]] || ['Tempo variável', '☁'];
      const maximum = Math.round(data.daily.temperature_2m_max[index]);
      const minimum = Math.round(data.daily.temperature_2m_min[index]);
      const rain = data.daily.precipitation_probability_max[index] ?? 0;
      return `<article class="weather-card"><div><span>DIA ${index + 1}</span><small>${new Intl.DateTimeFormat('pt-PT', { weekday: 'long', day: 'numeric' }).format(new Date(`${date}T12:00:00`))}</small></div><strong>${code[1]}</strong><h3>${maximum}° / ${minimum}°</h3><p>${code[0]} · ${rain}% chuva</p><small>${clothingAdvice(maximum, rain)}</small></article>`;
    }).join('');
    status.innerHTML = `<span>✓</span><div><b>Previsão atualizada</b><p>Dados indicativos para Londres · ${new Intl.DateTimeFormat('pt-PT', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date())}</p></div>`;
  } catch {
    container.innerHTML = tripDates;
    status.innerHTML = '<span>!</span><div><b>Não foi possível atualizar agora</b><p>Usa a ligação do Met Office abaixo e tenta novamente mais tarde.</p></div>';
  }
}

function openPhotoDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('family-trips-photos', 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains('photos')) {
        const store = database.createObjectStore('photos', { keyPath: 'id' });
        store.createIndex('day', 'day');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function photoStore(mode, action) {
  const database = await openPhotoDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction('photos', mode);
    const store = transaction.objectStore('photos');
    const result = action(store);
    transaction.oncomplete = () => { database.close(); resolve(result?.result); };
    transaction.onerror = () => { database.close(); reject(transaction.error); };
  });
}

async function getPhotos(day) {
  const database = await openPhotoDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction('photos', 'readonly');
    const request = transaction.objectStore('photos').index('day').getAll(day);
    request.onsuccess = () => resolve(request.result.sort((a, b) => b.createdAt - a.createdAt));
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => database.close();
  });
}

async function getAllPhotos() {
  const database = await openPhotoDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction('photos', 'readonly');
    const request = transaction.objectStore('photos').getAll();
    request.onsuccess = () => resolve(request.result.sort((a, b) => a.createdAt - b.createdAt));
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => database.close();
  });
}

async function updateStopPhotoCounts(dayNumber) {
  try {
    const photos = await getPhotos(dayNumber);
    const counts = photos.reduce((result, photo) => {
      if (Number.isInteger(photo.stopIndex)) result[photo.stopIndex] = (result[photo.stopIndex] || 0) + 1;
      return result;
    }, {});
    document.querySelectorAll(`.stop-photo-button[data-photo-day="${dayNumber}"]`).forEach(button => {
      const count = counts[Number(button.dataset.photoStop)] || 0;
      const hasPhoto = count > 0;
      const compact = button.dataset.photoCompact === 'true';
      const placeName = button.dataset.photoName;
      button.classList.toggle('has-photo', hasPhoto);
      button.innerHTML = hasPhoto
        ? `<span class="photo-done-icon" aria-hidden="true">✓</span>${compact ? '' : '<span class="stop-photo-label">Concluída</span>'}`
        : `${cameraIcon}${compact ? '' : '<span class="stop-photo-label">Fotografar</span>'}`;
      button.setAttribute('aria-label', hasPhoto
        ? `Fotografia concluída em ${placeName}. Tirar outra fotografia`
        : `Tirar fotografia em ${placeName}`);
    });
  } catch { /* O botão continua funcional mesmo sem o estado concluído. */ }
}

async function preparePhoto(file) {
  if (!window.createImageBitmap) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const maximum = 1600;
    const scale = Math.min(1, maximum / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return await new Promise(resolve => canvas.toBlob(blob => resolve(blob || file), 'image/jpeg', .84));
  } catch { return file; }
}

async function savePhotoFiles(files, context) {
  const images = [...files].filter(file => file.type.startsWith('image/'));
  if (!images.length) return 0;
  for (const file of images) {
    const blob = await preparePhoto(file);
    const id = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;
    await photoStore('readwrite', store => store.put({
      id,
      day: context.day,
      stopIndex: Number.isInteger(context.stopIndex) ? context.stopIndex : null,
      stopName: context.stopName || 'Outras fotografias',
      blob,
      favorite: false,
      createdAt: Date.now(),
      name: file.name
    }));
  }
  return images.length;
}

function photoCardMarkup(photo, dayNumber) {
  const url = URL.createObjectURL(photo.blob);
  photoUrls.push(url);
  return `<article class="photo-card" data-photo="${photo.id}">
    <img src="${url}" alt="${escapeHtml(photo.stopName || `Recordação do Dia ${dayNumber}`)}">
    <span class="photo-place-label">${escapeHtml(photo.stopName || 'Outra fotografia')}</span>
    <div class="photo-card-actions">
      <button class="photo-heart ${photo.favorite ? 'saved' : ''}" aria-label="${photo.favorite ? 'Retirar dos favoritos' : 'Marcar como favorita'}">${photo.favorite ? '♥' : '♡'}</button>
      <button class="photo-remove" aria-label="Remover fotografia">×</button>
    </div>
  </article>`;
}

async function renderPhotos(dayNumber) {
  currentPhotoDay = dayNumber;
  const day = tripDays.find(item => item.day === dayNumber) || tripDays[0];
  const mission = photoMissions[day.day - 1];
  document.querySelector('#photo-mission-title').textContent = mission[0];
  document.querySelector('#photo-mission-copy').textContent = mission[1];
  document.querySelector('#album-title').textContent = `Álbum do Dia ${day.day}`;
  document.querySelectorAll('#photo-day-selector button').forEach(button => {
    const active = Number(button.dataset.photoDay) === day.day;
    button.classList.toggle('active', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });

  photoUrls.forEach(URL.revokeObjectURL);
  photoUrls = [];
  try {
    const photos = await getPhotos(day.day);
    document.querySelector('#album-count').textContent = `${photos.length} ${photos.length === 1 ? 'fotografia' : 'fotografias'}`;
    document.querySelector('#photo-empty').hidden = photos.length > 0;
    const groups = new Map();
    photos.forEach(photo => {
      const label = photo.stopName || 'Outras fotografias';
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(photo);
    });
    document.querySelector('#photo-groups').innerHTML = [...groups.entries()].map(([label, groupPhotos]) => `
      <section class="photo-place-group">
        <div class="photo-place-heading"><h4>${escapeHtml(label)}</h4><span>${groupPhotos.length}</span></div>
        <div class="photo-grid">${groupPhotos.map(photo => photoCardMarkup(photo, day.day)).join('')}</div>
      </section>`).join('');
    const allPhotos = await getAllPhotos();
    document.querySelector('#photo-total-count').textContent = allPhotos.length
      ? `${allPhotos.length} ${allPhotos.length === 1 ? 'fotografia pronta' : 'fotografias prontas'} para exportar.`
      : 'Ainda não há fotografias neste telemóvel.';
    document.querySelector('#photo-export-all').disabled = allPhotos.length === 0;
  } catch {
    showToast('Não foi possível abrir o álbum neste navegador');
  }
}

let crcTable;
function photoCrc32(bytes) {
  if (!crcTable) {
    crcTable = Array.from({ length: 256 }, (_, number) => {
      let value = number;
      for (let bit = 0; bit < 8; bit += 1) value = (value & 1) ? (0xedb88320 ^ (value >>> 1)) : (value >>> 1);
      return value >>> 0;
    });
  }
  let crc = 0xffffffff;
  bytes.forEach(byte => { crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8); });
  return (crc ^ 0xffffffff) >>> 0;
}

function zipDateTime(timestamp) {
  const date = new Date(timestamp || Date.now());
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
    date: ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate()
  };
}

function safePhotoName(value) {
  return String(value || 'fotografia').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'fotografia';
}

async function createPhotoZip(photos) {
  const encoder = new TextEncoder();
  const fileChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (let index = 0; index < photos.length; index += 1) {
    const photo = photos[index];
    const data = new Uint8Array(await photo.blob.arrayBuffer());
    const extension = photo.blob.type === 'image/png' ? 'png' : photo.blob.type === 'image/webp' ? 'webp' : 'jpg';
    const filename = `Dia-${photo.day}/${String(index + 1).padStart(3, '0')}-${safePhotoName(photo.stopName)}.${extension}`;
    const name = encoder.encode(filename);
    const crc = photoCrc32(data);
    const stamp = zipDateTime(photo.createdAt);

    const local = new Uint8Array(30 + name.length);
    const localView = new DataView(local.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0x0800, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, stamp.time, true);
    localView.setUint16(12, stamp.date, true);
    localView.setUint32(14, crc, true);
    localView.setUint32(18, data.length, true);
    localView.setUint32(22, data.length, true);
    localView.setUint16(26, name.length, true);
    localView.setUint16(28, 0, true);
    local.set(name, 30);
    fileChunks.push(local, data);

    const central = new Uint8Array(46 + name.length);
    const centralView = new DataView(central.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0x0800, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, stamp.time, true);
    centralView.setUint16(14, stamp.date, true);
    centralView.setUint32(16, crc, true);
    centralView.setUint32(20, data.length, true);
    centralView.setUint32(24, data.length, true);
    centralView.setUint16(28, name.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, offset, true);
    central.set(name, 46);
    centralChunks.push(central);
    offset += local.length + data.length;
  }

  const centralSize = centralChunks.reduce((total, chunk) => total + chunk.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, photos.length, true);
  endView.setUint16(10, photos.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);
  return new Blob([...fileChunks, ...centralChunks, end], { type: 'application/zip' });
}

async function savePhotoArchive(blob, filename) {
  const url = URL.createObjectURL(blob);
  const supportsDownload = 'download' in document.createElement('a');
  if (supportsDownload) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 120000);
    return;
  }

  const file = typeof File === 'function' ? new File([blob], filename, { type: 'application/zip' }) : null;
  if (file && navigator.canShare?.({ files: [file] })) {
    URL.revokeObjectURL(url);
    await navigator.share({ title: 'Londres em Família 2026', files: [file] });
    return;
  }

  window.location.assign(url);
  window.setTimeout(() => URL.revokeObjectURL(url), 120000);
}

async function exportAllPhotos() {
  const button = document.querySelector('#photo-export-all');
  const photos = await getAllPhotos();
  if (!photos.length) return showToast('Ainda não há fotografias para guardar');
  button.disabled = true;
  button.textContent = 'A preparar…';
  try {
    const blob = await createPhotoZip(photos);
    const filename = 'londres-em-familia-fotografias.zip';
    await savePhotoArchive(blob, filename);
    showToast('ZIP guardado nas transferências ✓');
  } catch (error) {
    if (error?.name !== 'AbortError') showToast('Não foi possível preparar as fotografias');
  } finally {
    button.disabled = false;
    button.textContent = 'Guardar todas em ZIP';
  }
}

document.querySelector('#day-selector').innerHTML = tripDays
  .map(day => `<button type="button" data-day="${day.day}" aria-label="Abrir o Dia ${day.day}">${day.day}</button>`)
  .join('');

document.querySelector('#map-day-selector').innerHTML = tripDays
  .map(day => `<button type="button" data-map-day="${day.day}" aria-label="Abrir o itinerário do Dia ${day.day}">${day.day}</button>`)
  .join('');

document.querySelector('#transport-day-selector').innerHTML = tripDays
  .map(day => `<button type="button" data-transport-day="${day.day}" aria-label="Abrir os transportes do Dia ${day.day}">${day.day}</button>`)
  .join('');

document.querySelector('#photo-day-selector').innerHTML = tripDays
  .map(day => `<button type="button" data-photo-day="${day.day}" aria-label="Abrir o álbum do Dia ${day.day}">${day.day}</button>`)
  .join('');

document.querySelector('#diary-day-selector').innerHTML = tripDays
  .map(day => `<button type="button" data-diary-day="${day.day}" aria-label="Abrir o diário do Dia ${day.day}">${day.day}</button>`)
  .join('');

document.querySelector('#day-selector').addEventListener('click', event => {
  const button = event.target.closest('[data-day]');
  if (!button) return;
  renderDay(Number(button.dataset.day));
  window.scrollTo({ top: 310, behavior: 'smooth' });
});

function openStopCamera(button) {
  pendingPhotoContext = {
    day: Number(button.dataset.photoDay),
    stopIndex: Number(button.dataset.photoStop),
    stopName: button.dataset.photoName
  };
  document.querySelector('#stop-photo-choice-name').textContent = pendingPhotoContext.stopName;
  document.querySelector('#stop-photo-choice').showModal();
}

document.querySelector('#stop-photo-choice').addEventListener('click', event => {
  const source = event.target.closest('[data-photo-source]')?.dataset.photoSource;
  if (!source) return;
  document.querySelector('#stop-photo-choice').close();
  if (source === 'cancel') { pendingPhotoContext = null; return; }
  document.querySelector(source === 'camera' ? '#stop-photo-input' : '#stop-gallery-input').click();
});

document.querySelector('#stop-photo-choice').addEventListener('cancel', () => { pendingPhotoContext = null; });

document.querySelector('#timeline').addEventListener('click', event => {
  const photoButton = event.target.closest('.stop-photo-button');
  if (photoButton) return openStopCamera(photoButton);
  const button = event.target.closest('.timeline-dot');
  if (!button) return;
  const item = button.closest('li');
  const stopIndex = Number(item.dataset.stop);
  const completed = getCompleted(currentDay);
  const position = completed.indexOf(stopIndex);
  if (position >= 0) completed.splice(position, 1); else completed.push(stopIndex);
  saveCompleted(currentDay, completed);
  renderDay(currentDay);
  showToast(position >= 0 ? 'Paragem novamente no roteiro' : 'Paragem concluída!');
});

document.querySelector('#map-day-selector').addEventListener('click', event => {
  const button = event.target.closest('[data-map-day]');
  if (!button) return;
  renderMap(Number(button.dataset.mapDay));
  window.scrollTo({ top: 240, behavior: 'smooth' });
});

document.querySelector('#map-route').addEventListener('click', event => {
  const photoButton = event.target.closest('.stop-photo-button');
  if (photoButton) return openStopCamera(photoButton);
  const button = event.target.closest('.map-address-config');
  if (!button) return;
  goTo('info');
  document.querySelector(button.dataset.address === 'catinha' ? '#catinha-address' : '#home-address').focus();
  showToast('Configura a morada apenas neste telemóvel');
});

document.querySelector('#transport-day-selector').addEventListener('click', event => {
  const button = event.target.closest('[data-transport-day]');
  if (!button) return;
  renderTransport(Number(button.dataset.transportDay));
  window.scrollTo({ top: 240, behavior: 'smooth' });
});

document.querySelector('#photo-day-selector').addEventListener('click', event => {
  const button = event.target.closest('[data-photo-day]');
  if (!button) return;
  renderPhotos(Number(button.dataset.photoDay));
  window.scrollTo({ top: 240, behavior: 'smooth' });
});

document.querySelector('#diary-day-selector').addEventListener('click', event => {
  const button = event.target.closest('[data-diary-day]');
  if (!button) return;
  renderDiary(Number(button.dataset.diaryDay));
  window.scrollTo({ top: 240, behavior: 'smooth' });
});

document.querySelector('#diary-text').addEventListener('input', event => {
  document.querySelector('#diary-character-count').textContent = `${event.target.value.length} / 1200`;
});

document.querySelector('#diary-form').addEventListener('submit', event => {
  event.preventDefault();
  const author = document.querySelector('#diary-author').value.trim();
  const textValue = document.querySelector('#diary-text').value.trim();
  if (!author || !textValue) return;
  const selectedMood = document.querySelector('input[name="diary-mood"]:checked');
  const moodSymbols = { Feliz: '☺', Aventura: '✦', Mágico: '★', Cansado: '☾' };
  const entries = getDiaryEntries(currentDiaryDay);
  entries.push({
    id: window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`,
    author,
    text: textValue,
    mood: selectedMood.value,
    moodSymbol: moodSymbols[selectedMood.value],
    createdAt: Date.now()
  });
  saveDiaryEntries(currentDiaryDay, entries);
  localStorage.setItem('family-trips-diary-author', author);
  document.querySelector('#diary-text').value = '';
  document.querySelector('#diary-character-count').textContent = '0 / 1200';
  renderDiary(currentDiaryDay);
  showToast('Memória guardada no diário ♡');
});

document.querySelector('#diary-entries').addEventListener('click', event => {
  const remove = event.target.closest('.diary-remove');
  if (!remove) return;
  if (!window.confirm('Eliminar esta memória deste dispositivo?')) return;
  const card = remove.closest('.diary-entry');
  const entries = getDiaryEntries(currentDiaryDay).filter(entry => entry.id !== card.dataset.entry);
  saveDiaryEntries(currentDiaryDay, entries);
  renderDiary(currentDiaryDay);
  showToast('Memória eliminada');
});

async function handlePhotoSelection(input, context) {
  const files = [...input.files].filter(file => file.type.startsWith('image/'));
  if (!files.length) return;
  showToast(files.length === 1 ? 'A guardar fotografia…' : `A guardar ${files.length} fotografias…`);
  try {
    const saved = await savePhotoFiles(files, context);
    input.value = '';
    await updateStopPhotoCounts(context.day);
    if (document.querySelector('#photos').classList.contains('active')) await renderPhotos(context.day);
    showToast(saved === 1 ? `Fotografia guardada em ${context.stopName || 'Outras fotografias'} ✓` : `${saved} fotografias guardadas ✓`);
  } catch {
    showToast('Não foi possível guardar as fotografias');
  }
}

['#stop-photo-input', '#stop-gallery-input'].forEach(selector => document.querySelector(selector).addEventListener('change', async event => {
  const context = pendingPhotoContext;
  pendingPhotoContext = null;
  if (context) await handlePhotoSelection(event.target, context);
}));

document.querySelector('#photo-take-button').addEventListener('click', () => {
  document.querySelector('#album-camera-input').click();
});

document.querySelector('#photo-pick-button').addEventListener('click', () => {
  document.querySelector('#photo-input').click();
});

document.querySelector('#album-camera-input').addEventListener('change', event => {
  handlePhotoSelection(event.target, { day: currentPhotoDay, stopIndex: null, stopName: 'Outras fotografias' });
});

document.querySelector('#photo-input').addEventListener('change', event => {
  handlePhotoSelection(event.target, { day: currentPhotoDay, stopIndex: null, stopName: 'Outras fotografias' });
});

document.querySelector('#photo-groups').addEventListener('click', async event => {
  const card = event.target.closest('.photo-card');
  if (!card) return;
  if (event.target.closest('.photo-heart')) {
    const database = await openPhotoDatabase();
    const transaction = database.transaction('photos', 'readwrite');
    const store = transaction.objectStore('photos');
    const request = store.get(card.dataset.photo);
    request.onsuccess = () => {
      const photo = request.result;
      photo.favorite = !photo.favorite;
      store.put(photo);
    };
    transaction.oncomplete = () => { database.close(); renderPhotos(currentPhotoDay); showToast('Favoritos atualizados'); };
  }
  if (event.target.closest('.photo-remove')) {
    if (!window.confirm('Remover esta fotografia deste dispositivo?')) return;
    await photoStore('readwrite', store => store.delete(card.dataset.photo));
    await renderPhotos(currentPhotoDay);
    await updateStopPhotoCounts(currentPhotoDay);
    showToast('Fotografia removida');
  }
});

document.querySelector('#photo-export-all').addEventListener('click', exportAllPhotos);

document.querySelector('#checklist-groups').addEventListener('change', event => {
  const input = event.target.closest('input[type="checkbox"]');
  if (!input) return;
  localStorage.setItem(checklistKey(input.dataset.group, input.dataset.item), input.checked ? 'yes' : 'no');
  input.closest('.check-item').classList.toggle('checked', input.checked);
  updateChecklistProgress();
  showToast(input.checked ? 'Item preparado ✓' : 'Item novamente por preparar');
});

document.querySelectorAll('.food-favourite').forEach(button => {
  const key = `family-trips-food-${button.dataset.food}`;
  const refresh = () => {
    const saved = localStorage.getItem(key) === 'yes';
    button.classList.toggle('saved', saved);
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-label', saved ? 'Remover Wasabi dos favoritos' : 'Guardar Wasabi nos favoritos');
  };
  refresh();
  button.addEventListener('click', () => {
    const saved = localStorage.getItem(key) !== 'yes';
    localStorage.setItem(key, saved ? 'yes' : 'no');
    refresh();
    showToast(saved ? 'Wasabi guardado nos favoritos ♥' : 'Wasabi removido dos favoritos');
  });
});

document.querySelector('#market-list').addEventListener('click', event => {
  const button = event.target.closest('.market-save');
  if (!button) return;
  const card = button.closest('.market-card');
  const key = `family-trips-market-${card.dataset.market}`;
  const saved = localStorage.getItem(key) !== 'yes';
  localStorage.setItem(key, saved ? 'yes' : 'no');
  renderMarkets();
  showToast(saved ? 'Mercado guardado nos favoritos ♥' : 'Mercado removido dos favoritos');
});

document.querySelector('#copy-app-link').addEventListener('click', async () => {
  const appUrl = 'https://elsacrcosta.github.io/paper-lantern-k7m4q9x2/';
  try {
    await navigator.clipboard.writeText(appUrl);
    showToast('Ligação copiada ✓');
  } catch {
    window.prompt('Copia esta ligação:', appUrl);
  }
});

document.querySelectorAll('[data-mystery-tab]').forEach(button => {
  button.addEventListener('click', () => {
    const tab = button.dataset.mysteryTab;
    document.querySelectorAll('[data-mystery-tab]').forEach(item => {
      const active = item.dataset.mysteryTab === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-mystery-panel]').forEach(panel => {
      const active = panel.dataset.mysteryPanel === tab;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
  });
});

document.querySelector('#mystery').addEventListener('click', event => {
  const button = event.target.closest('.mystery-save');
  if (!button) return;
  const input = document.querySelector(`[data-guess-input="${button.dataset.guessId}"]`);
  const guess = input.value.trim();
  if (!guess) {
    showToast('Escreve primeiro o teu palpite');
    input.focus();
    return;
  }
  localStorage.setItem(mysteryGuessKey(button.dataset.guessType, button.dataset.guessId), guess);
  button.textContent = 'Guardado ✓';
  button.classList.add('saved');
  updateMysteryProgress();
  showToast('Palpite guardado neste telemóvel ✓');
});

document.querySelector('#mission-button').addEventListener('click', event => {
  const key = `family-trips-day-${currentDay}-mission`;
  const accepted = localStorage.getItem(key) !== 'yes';
  localStorage.setItem(key, accepted ? 'yes' : 'no');
  event.currentTarget.classList.toggle('accepted', accepted);
  event.currentTarget.textContent = accepted ? 'Missão aceite ✓' : 'Aceitar missão';
  showToast(accepted ? `Missão guardada para o Dia ${currentDay}` : 'Missão removida');
});

document.querySelector('#map-mission-button').addEventListener('click', event => {
  const key = `family-trips-day-${currentDay}-mission`;
  const accepted = localStorage.getItem(key) !== 'yes';
  localStorage.setItem(key, accepted ? 'yes' : 'no');
  event.currentTarget.classList.toggle('accepted', accepted);
  event.currentTarget.textContent = accepted ? 'Missão aceite ✓' : 'Aceitar missão';
  showToast(accepted ? `Missão guardada para o Dia ${currentDay}` : 'Missão removida');
});

const homeAddressInput = document.querySelector('#home-address');
const homeAddressStatus = document.querySelector('#home-address-status');
const storedHomeAddress = localStorage.getItem('family-trips-home-address') || '';
homeAddressInput.value = storedHomeAddress;
if (storedHomeAddress) homeAddressStatus.textContent = 'Morada configurada neste telemóvel ✓';

document.querySelector('#save-home-address').addEventListener('click', () => {
  const address = homeAddressInput.value.trim();
  if (!address) {
    localStorage.removeItem('family-trips-home-address');
    homeAddressStatus.textContent = 'Ainda não configurada neste telemóvel.';
    renderMap(currentDay);
    showToast('Morada removida deste telemóvel');
    return;
  }
  localStorage.setItem('family-trips-home-address', address);
  homeAddressStatus.textContent = 'Morada configurada neste telemóvel ✓';
  renderMap(currentDay);
  showToast('Morada guardada apenas neste telemóvel ✓');
});

const catinhaAddressInput = document.querySelector('#catinha-address');
const catinhaAddressStatus = document.querySelector('#catinha-address-status');
const storedCatinhaAddress = localStorage.getItem('family-trips-catinha-address') || '';
catinhaAddressInput.value = storedCatinhaAddress;
if (storedCatinhaAddress) catinhaAddressStatus.textContent = 'Morada configurada neste telemóvel ✓';

document.querySelector('#save-catinha-address').addEventListener('click', () => {
  const address = catinhaAddressInput.value.trim();
  if (!address) {
    localStorage.removeItem('family-trips-catinha-address');
    catinhaAddressStatus.textContent = 'Ainda não configurada neste telemóvel.';
    renderMap(currentDay);
    showToast('Morada da Casa da Catinha removida deste telemóvel');
    return;
  }
  localStorage.setItem('family-trips-catinha-address', address);
  catinhaAddressStatus.textContent = 'Morada configurada neste telemóvel ✓';
  renderMap(currentDay);
  showToast('Morada da Casa da Catinha guardada apenas neste telemóvel ✓');
});

document.querySelectorAll('.nav-card:not([data-go]), .bottom-nav button:not([data-go])').forEach(button => {
  button.addEventListener('click', () => showToast('Esta área chega na próxima etapa'));
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function testDayFromUrl() {
  const value = Number(new URLSearchParams(window.location.search).get('testDay'));
  return value >= 1 && value <= 6 ? value : 0;
}

function mysteryGuessKey(type, id) {
  return `family-trips-${type}-guess-${id}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function mysteryGuessForm(type, item) {
  const key = mysteryGuessKey(type, item.id);
  const guess = localStorage.getItem(key) || '';
  return `<div class="mystery-guess">
    <label for="guess-${item.id}">Quem sou eu?</label>
    <div><input id="guess-${item.id}" data-guess-input="${item.id}" maxlength="100" value="${escapeHtml(guess)}" placeholder="Escreve o teu palpite"><button type="button" class="mystery-save" data-guess-type="${type}" data-guess-id="${item.id}">${guess ? 'Guardado ✓' : 'Guardar palpite'}</button></div>
  </div>`;
}

function mysteryClue(item) {
  return item.clue.map(paragraph => `<p>${paragraph}</p>`).join('');
}

function updateMysteryProgress() {
  const mealSaved = mealMysteries.filter(item => localStorage.getItem(mysteryGuessKey('meal', item.id))).length;
  const dessertSaved = dessertMysteries.filter(item => localStorage.getItem(mysteryGuessKey('dessert', item.id))).length;
  document.querySelector('#meal-progress').textContent = `${mealSaved} / ${mealMysteries.length}`;
  document.querySelector('#dessert-progress').textContent = `${dessertSaved} / ${dessertMysteries.length}`;
}

async function renderMysteries() {
  const now = await getCurrentDate();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const mealList = document.querySelector('#meal-mystery-list');
  mealList.innerHTML = mealMysteries.map(item => {
    const unlockDate = Date.UTC(2026, 11, 22 + item.day);
    const unlocked = today >= unlockDate;
    const isToday = today === unlockDate;
    if (!unlocked) {
      return `<article class="mystery-locked-card"><span aria-hidden="true">◇</span><div><small>Dia ${item.day} · ${item.meal}</small><h4>Segredo fechado</h4><p>Abre automaticamente a ${item.date}.</p></div></article>`;
    }
    return `<details class="mystery-card" ${isToday ? 'open' : ''}>
      <summary><div><small>Dia ${item.day} · ${item.date} · ${item.meal}</small><h4>${item.title}</h4></div><span aria-hidden="true">+</span></summary>
      <div class="mystery-clue">${mysteryClue(item)}${mysteryGuessForm('meal', item)}${item.closing ? `<blockquote><strong>Uma mesa, muitas histórias</strong>${item.closing}</blockquote>` : ''}</div>
    </details>`;
  }).join('');

  const dessertList = document.querySelector('#dessert-mystery-list');
  const dessertsUnlocked = today >= Date.UTC(2026, 11, 23);
  if (!dessertsUnlocked) {
    dessertList.innerHTML = '<article class="dessert-locked"><span aria-hidden="true">◇</span><h4>A mesa doce ainda está fechada</h4><p>As nove pistas abrem em conjunto a 23 de dezembro.</p></article>';
  } else {
    let previousGroup = '';
    dessertList.innerHTML = dessertMysteries.map((item, index) => {
      const heading = item.group !== previousGroup ? `<h4 class="mystery-group-title">${item.group}</h4>` : '';
      previousGroup = item.group;
      return `${heading}<details class="mystery-card dessert-card" ${index === 0 ? 'open' : ''}>
        <summary><div><small>Mistério doce ${index + 1}</small><h4>${item.title}</h4></div><span aria-hidden="true">+</span></summary>
        <div class="mystery-clue">${mysteryClue(item)}${mysteryGuessForm('dessert', item)}</div>
      </details>`;
    }).join('');
  }
  updateMysteryProgress();
}

function setupTestMode() {
  const testDay = testDayFromUrl();
  if (!testDay) return;
  document.body.classList.add('test-mode');
  const panel = document.querySelector('#test-mode-panel');
  panel.hidden = false;
  document.querySelector('#test-mode-label').textContent = `A simular o Dia ${testDay} · ${22 + testDay} dezembro`;
  document.querySelector('#test-day-buttons').innerHTML = tripDays.map(day => `<button type="button" data-test-day="${day.day}" class="${day.day === testDay ? 'active' : ''}" aria-label="Simular Dia ${day.day}">${day.day}</button>`).join('');
  document.querySelectorAll('[data-test-day]').forEach(button => {
    button.addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.searchParams.set('testDay', button.dataset.testDay);
      window.location.href = url.toString();
    });
  });
  currentDay = testDay;
  renderDay(testDay);
  renderMap(testDay);
  document.querySelector('.card-grid').classList.add('expanded');
  document.querySelector('#toggle-all').textContent = 'Mostrar menos';
  goTo('home');
}

async function getCurrentDate() {
  const testDay = testDayFromUrl();
  if (testDay) return new Date(Date.UTC(2026, 11, 22 + testDay, 12));
  try {
    const response = await fetch(`/manifest.webmanifest?clock=${Date.now()}`, { cache: 'no-store' });
    const serverDate = response.headers.get('date');
    const parsed = serverDate ? new Date(serverDate) : null;
    if (parsed && !Number.isNaN(parsed.getTime())) return parsed;
  } catch (_) {
    // Sem ligação, usamos a data do telemóvel para a aplicação continuar funcional.
  }
  return new Date();
}

async function updateCountdown() {
  const now = await getCurrentDate();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const tripStart = Date.UTC(2026, 11, 23);
  const tripEnd = Date.UTC(2026, 11, 28);
  const daysUntil = Math.ceil((tripStart - today) / 86400000);
  const countdown = document.querySelector('#countdown');
  const countdownLabel = document.querySelector('#countdown-label');
  const countdownNote = document.querySelector('#countdown-note');

  if (today < tripStart) {
    countdownLabel.hidden = false;
    countdownLabel.textContent = 'Até fazermos as malas';
    countdownNote.textContent = 'O Natal está quase a chegar';
  } else {
    countdownLabel.hidden = true;
    countdownNote.textContent = 'O Natal chegou';
  }

  const homeCards = [
    { day: 1, number: '23', month: 'DEZ', label: 'Dia 1 · Chegada', title: 'Westminster à nossa espera', summary: 'Gatwick · Victoria · Big Ben' },
    { day: 2, number: '24', month: 'DEZ', label: 'Dia 2 · Véspera de Natal', title: 'Descobrir Camden', summary: 'Camden Town · mercados · consoada' },
    { day: 3, number: '25', month: 'DEZ', label: 'Dia 3 · Natal', title: 'O nosso dia de Natal', summary: 'Família · jogos · cinema de Natal' },
    { day: 4, number: '26', month: 'DEZ', label: 'Dia 4 · Londres', title: 'Londres pelo caminho', summary: 'Greenwich · Tower Bridge · St. Paul’s' },
    { day: 5, number: '27', month: 'DEZ', label: 'Dia 5 · Centro de Londres', title: 'O coração de Londres', summary: 'Buckingham · Piccadilly · Covent Garden' },
    { day: 6, number: '28', month: 'DEZ', label: 'Dia 6 · Despedida', title: 'Até à próxima, Londres', summary: 'Notting Hill · Kyoto Garden · Gatwick' }
  ];
  const homeDay = today < tripStart
    ? 1
    : today > tripEnd
      ? 6
      : Math.floor((today - tripStart) / 86400000) + 1;
  const homeCard = homeCards[homeDay - 1];
  document.querySelector('#home-day-number').textContent = homeCard.number;
  document.querySelector('#home-day-month').textContent = homeCard.month;
  document.querySelector('#home-day-label').textContent = homeCard.label;
  document.querySelector('#home-day-title').textContent = homeCard.title;
  document.querySelector('#home-day-summary').textContent = homeCard.summary;
  const homeButton = document.querySelector('#home-day-button');
  homeButton.dataset.tripDay = String(homeCard.day);
  homeButton.setAttribute('aria-label', `Abrir o itinerário do Dia ${homeCard.day}`);

  if (daysUntil > 0) {
    countdown.textContent = `${daysUntil} dias`;
  } else if (today <= tripEnd) {
    const tripDay = Math.floor((today - tripStart) / 86400000) + 1;
    countdown.textContent = `Dia ${tripDay} de 6`;
  } else {
    countdown.textContent = 'Que aventura!';
  }
}

updateCountdown();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateCountdown();
});
window.addEventListener('pageshow', updateCountdown);
window.setInterval(updateCountdown, 60 * 60 * 1000);
document.querySelector('#diary-author').value = localStorage.getItem('family-trips-diary-author') || '';
renderDay(1);
renderMap(1);
renderChecklist();
renderTransport(1);
renderPhotos(1);
renderDiary(1);
renderMarkets();
renderWeather();
renderMysteries();
setupTestMode();

const footerIcons = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5V20h-5v-5h-6v5H4z"/></svg>',
  day: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6-6.3 6-11a6 6 0 1 0-12 0c0 4.7 6 11 6 11z"/><circle cx="12" cy="10" r="2"/></svg>',
  maps: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/></svg>',
  food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7M4 3v5a3 3 0 0 0 6 0V3M7 10v11M17 3c-2 2-3 5-3 9h3v9M17 3v9"/></svg>',
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></svg>',
  diary: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15.5 4 9a4 4 0 0 1 7-2.7L12 7.5l1-1.2A4 4 0 0 1 20 9c0 6.5-8 11-8 11z"/></svg>',
  checklist: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="m8 11 8-4M8 13l8 4"/></svg>',
  weather: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 17h11a4 4 0 0 0 0-8 6 6 0 0 0-11-1.5A4.8 4.8 0 0 0 6 17z"/><path d="m9 19-1 2M14 19l-1 2"/></svg>',
  photos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h5l2-3h4l2 3h5v13H3z"/><circle cx="12" cy="13" r="4"/></svg>',
  mystery: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19h18M6 18a6 6 0 0 1 12 0M12 8V5M9.5 5h5"/></svg>'
};
document.querySelectorAll('.bottom-nav button[data-go] > span').forEach(icon => {
  const button = icon.closest('button');
  const markup = footerIcons[button.dataset.go];
  if (markup) icon.innerHTML = markup;
});

const headerIcons = {
  maps: footerIcons.day,
  checklist: footerIcons.checklist,
  share: footerIcons.share,
  weather: footerIcons.weather,
  info: footerIcons.info,
  food: footerIcons.food,
  transport: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="17" rx="3"/><path d="M8 7h8M7 13h10M8 20v2M16 20v2"/><circle cx="8.5" cy="16.5" r="1"/><circle cx="15.5" cy="16.5" r="1"/></svg>',
  photos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3"/></svg>',
  markets: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 4 6h-2l5 7h-4l4 6H5l4-6H5l5-7H8zM12 21v2"/></svg>',
  mystery: footerIcons.mystery,
  diary: footerIcons.diary
};
document.querySelectorAll('.screen[id] .header-mark').forEach(icon => {
  const screen = icon.closest('.screen');
  const markup = headerIcons[screen.id];
  if (markup) icon.innerHTML = markup;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js?v=35').catch(() => {}));
}

