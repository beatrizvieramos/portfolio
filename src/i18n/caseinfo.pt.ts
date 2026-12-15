// Conteúdo estruturado das páginas de case (PT): pitch (frase do card), brief (desafio), did (o que fiz), out (entrega).
// Sem menção a IA e sem referências de terceiros; fatos tirados dos próprios arquivos de projeto.
export interface CaseInfo { pitch: string; brief: string; did: string[]; out: string[] }

export const caseInfoPT: Record<string, CaseInfo> = {
  'arcane-t1': {
    pitch: 'Site conceitual em que cada personagem muda a cor, o texto e o clima da página.',
    brief: 'Não existe um site oficial da série. O desafio foi imaginar como seria atravessar esse universo pelo navegador, com uma página que mudasse de atmosfera a cada personagem escolhido.',
    did: [
      'Desenhei a home como uma jornada: hero com troca de personagem, mundos em cartões que se erguem no hover, história em três atos, elenco, episódios e rodapé em grafite.',
      'Criei sete temas completos, que trocam paleta, texto e clima de uma só vez.',
      'Projetei as interações: o macaquinho que anda, bate os pratos e explode, a vitrola com lado B e o grafite do nome que pinta, brilha e escorre.',
      'Organizei variáveis de cor, tipografia e espaçamento em um design system.',
    ],
    out: ['Home para Desktop, Tablet e Mobile', 'Sete temas e nove episódios', 'Projeto de design, sem desenvolvimento'],
  },
  'genshin-impact': {
    pitch: 'Redesign com hierarquia clara, arquitetura revisada e paleta crepuscular.',
    brief: 'O site atual dá o mesmo peso a todas as seções, espalha conteúdos relacionados e oferece pouca imersão. O objetivo foi deixar a navegação mais clara e a experiência mais envolvente em qualquer tela.',
    did: [
      'Fiz uma leitura crítica do site e transformei cada problema encontrado em uma decisão de design.',
      'Defini escala tipográfica editorial, numerais de seção e um hero cinematográfico com troca de personagem.',
      'Reorganizei a arquitetura em um sitemap de quatro áreas, com menu em dropdown em Informações.',
      'Montei o design system com variáveis, estilos e componentes, e levei motion aos detalhes.',
    ],
    out: ['Paleta “twilight”: azul-tinta, dourado pérola e pastéis', 'Desktop, Tablet e Mobile, com alvos de toque de 44 px e menu em tela cheia'],
  },
  'coraline-movie': {
    pitch: 'One pager em capítulos, com porta interativa e três mundos de cor.',
    brief: 'Contar uma história inteira em uma única página: levar quem visita da porta pequena à escolha final, trocando de mundo, de cor e de clima ao longo da rolagem.',
    did: [
      'Estruturei a narrativa em capítulos: Palácio Rosa, passagem, Outro Mundo, Beldam, elenco, trailer, bastidores e veredito.',
      'Desenhei o hero interativo, com a porta que se abre em túnel.',
      'Defini uma paleta para cada mundo, com Almendra nos títulos, Lora no texto e Special Elite nos detalhes.',
      'Animei stop motion, fantasmas, a mão que pega a chave e vaga-lumes, e desenvolvi o front-end.',
    ],
    out: ['Página publicada, em inglês, português e espanhol', 'Design system com variáveis de cor, espaçamento, raio e idioma', 'Desktop, Tablet e Mobile'],
  },
  'renascimento': {
    pitch: 'Galeria virtual que se percorre como uma visita ao museu.',
    brief: 'Transformar conteúdo histórico em uma visita: quem entra pelo navegador passa por contexto, técnicas, mestres e obras sem se perder em meio a tanta informação.',
    did: [
      'Ordenei a home como um percurso: hero com moldura em arco, fases do período, técnicas, mestres, galeria, laboratório do olhar e linha do tempo.',
      'Criei a sala de cada obra, que se abre ao clicar no quadro e traz a ficha completa.',
      'Defini a identidade escura em ouro e vinho, com Playfair Display, Cormorant Garamond e Montserrat.',
      'Programei o loading, o cursor “Ver obra” e o Homem Vitruviano que se monta com a rolagem.',
    ],
    out: ['Sete obras em molduras douradas', 'Site publicado, para desktop e mobile'],
  },
  'nyxie-dead-air': {
    pitch: 'Landing page de jogo fictício, em estética gótico-kawaii.',
    brief: 'Apresentar mundo, personagem e jogabilidade de um jogo em uma única página, sem perder o tom gótico-kawaii nem a clareza das informações.',
    did: [
      'Compus a página em blocos: hero com arco de vídeo, trailer em modal, história, ficha da personagem, gameplay com HUD, mundos, edições e FAQ.',
      'Criei o seletor de 10 skins e a troca de personagem.',
      'Animei corações flutuantes, dividers e hovers de botões e cards.',
      'Organizei cores e componentes em Atomic Design.',
    ],
    out: ['Desktop de 1600 px, Tablet e Mobile, com menu aberto nos breakpoints menores', 'Versão publicada'],
  },
  'filmow-redesign': {
    pitch: 'Redesign completo em tema escuro, com o azul da marca como destaque.',
    brief: 'Uma rede de filmes e séries concentra muita informação. O objetivo foi organizar a home e as páginas internas em zonas claras de leitura, sem perder o clima do tema escuro.',
    did: [
      'Reorganizei a home em seis zonas numeradas: Em alta, Para você, Cinema, Notícias e listas, Comunidade e Explorar.',
      'Desenhei cards de pôster com estados de hover e assistido, além de abas, carrosséis e trailer.',
      'Estendi o redesign às listagens (filmes, séries, TV, listas, artistas, notícias e grupos), com filtros e ordenação, e às telas de login e cadastro.',
      'Criei o design system com variáveis dark e light e estilos de texto em Sora e Inter.',
    ],
    out: ['Azul #1BA3E6 como destaque sobre superfícies escuras', 'Home, listagens e telas de acesso'],
  },
  'musgo': {
    pitch: 'Identidade e mini site de um personagem peludo, feito para dar vontade de abraçar.',
    brief: 'Criar uma marca a partir de um personagem, um monstrinho verde-escuro de olhão central e chifres rosa, que precisava funcionar como logotipo, produto e jogo.',
    did: [
      'Desenvolvi briefing, conceito e rabiscos de construção do personagem.',
      'Defini logotipo, paleta e tipografia, com Bagel Fat One, Fredoka e Nunito.',
      'Apliquei a marca em pelúcia, funko, caneca, caderno e kit escolar.',
      'Desenhei o mini site (Home, Loja e Produto) em estilo sticker, com giro 360 e abraço.',
    ],
    out: ['Sistema de marca e biblioteca de componentes', 'Mini site em Desktop, Tablet e Mobile'],
  },
  'monogatari': {
    pitch: 'Revista digital fictícia sobre lendas do Japão, pensada como uma capa de revista.',
    brief: 'Dar a uma revista digital sobre mitos e lendas uma identidade e uma interface que parecessem uma capa de revista, com movimento sem excesso.',
    did: [
      'Criei a marca em torno do hanko vermelho, um carimbo imperfeito, e de um wordmark em Cormorant Garamond.',
      'Combinei Shippori Mincho nos kanji com Zen Kaku Gothic New no texto e na interface.',
      'Desenhei a home: foto que pisca, manifesto, rota de estações, destaque, histórias, kaidan à luz de vela e bestiário.',
      'Montei a biblioteca de componentes e os fundamentos.',
    ],
    out: ['Paleta de vermelho, tinta, dourado e papel', 'Telas em Desktop, Tablet e Mobile'],
  },
  'bad-name': {
    pitch: 'Site escuro com roxo de destaque que leva direto à contratação da banda.',
    brief: 'Uma banda cover vive de contratações. O site precisava mostrar shows, noites temáticas e músicos, e conduzir quem visita até o formulário.',
    did: [
      'Abri a home com o retrato da banda e uma headline que digita, seguida de linha do tempo, formatos de show, agenda e vocalista.',
      'Desenhei os cards dos músicos, a loja com página própria e o formulário de contratação com mascote.',
      'Criei o loader em TV de tubo: um boneco dança na barra de carregamento e a tela desliga antes de o site abrir.',
      'Padronizei Button, Nav Link, Tag e Musician Card.',
    ],
    out: ['Design system com variáveis, estilos de texto e componentes', 'Ticker, carrosséis e hovers'],
  },
  'alfama-web': {
    pitch: 'Site institucional da agência, redesenhado como sistema de páginas e componentes.',
    brief: 'Reunir em um único sistema todas as páginas do site da agência, de soluções a blog, com consistência entre dispositivos.',
    did: [
      'Desenhei Home, Sobre, Projetos, Blog, artigo, Contato e Política de Privacidade.',
      'Detalhei as páginas de Soluções: Websites, Simulador Imobiliário, Landing Pages, Web App, Intranets e Integração CRM.',
      'Montei a biblioteca de componentes, as variáveis e os estilos em Geist, Inter e Geist Mono.',
      'Especifiquei o motion e escrevi o documento de handoff.',
    ],
    out: ['Desktop, Tablet e Mobile', 'Documentação para o desenvolvimento'],
  },
  'gerador-de-criativos': {
    pitch: 'O corretor escolhe o empreendimento e baixa as artes oficiais, já com nome, celular e CRECI.',
    brief: 'Entregar aos corretores as artes oficiais de cada empreendimento, já personalizadas com os dados de cada um, em poucos passos e sem precisar pedir uma peça por vez.',
    did: [
      'Desenhei o fluxo do corretor: estado, cidade, empreendimento e até 3 categorias, com prévia em tempo real.',
      'Incluí a geração da imagem de uma ação comercial, aplicada sobre a moldura do produto.',
      'Projetei o admin: cadastro de empreendimentos, campanhas, categorias, molduras e permissões de usuários.',
      'Documentei o fluxo e preparei as telas para os três tamanhos.',
    ],
    out: ['Peças para Instagram Feed e Stories, com nome, celular e CRECI', 'Telas em Desktop, Tablet e Mobile'],
  },
  'terrah': {
    pitch: 'Landing institucional de urbanismo, com portfólio filtrável e mapa de localizações.',
    brief: 'Apresentar uma empresa de urbanismo do Grupo Partemp e a sua carteira de empreendimentos de um jeito simples de navegar.',
    did: [
      'Estruturei Home, A Terrah, Partemp Group, Empreendimentos, detalhe do empreendimento, Insights, Contato e Política de Privacidade.',
      'Destaquei na home as categorias, o portfólio com filtros por status e o mapa de localizações.',
      'Documentei fundamentos de cor e tipografia, variáveis e biblioteca de componentes.',
    ],
    out: ['Desktop, Tablet e Mobile', 'Insights com listagem e artigo'],
  },
  'gerador-de-landing-pages': {
    pitch: 'Gera landing pages de lançamentos a partir do CV CRM e devolve os leads ao CRM.',
    brief: 'Transformar os empreendimentos já cadastrados no CRM em landing pages de lançamento e devolver ao CRM os leads captados.',
    did: [
      'Desenhei o acesso completo: entrar, recuperar senha, convite, cadastro da empresa, conexão com o CV CRM e vínculo dos empreendimentos.',
      'Estruturei a criação em 7 passos: dados, formulário, SEO e campanha, estrutura, visual, revisão e publicação.',
      'Criei 6 estilos visuais: Contemporâneo, Minimalista, Alto padrão, Natural, Urbano e Premium.',
      'Projetei o painel da página publicada, com visitantes, leads, conversão, envios ao CRM, score e sugestões.',
    ],
    out: ['Kit de componentes das páginas geradas', 'Desktop, Tablet e Mobile, com documentação do fluxo'],
  },
  'hacasa-personalize': {
    pitch: 'O cliente personaliza a unidade e a gestão acompanha tudo em um painel.',
    brief: 'Permitir que o cliente personalize a unidade que comprou, escolhendo kits ou contratando um projeto com arquiteto, enquanto a gestão acompanha cada decisão.',
    did: [
      'Desenhei o lado do cliente: login, seleção da unidade e kits em duas etapas, Civil e Revestimentos, com opção padrão marcada, resumo de valores e aprovação com prazo.',
      'Criei o fluxo do projeto com arquiteto: solicitação, projetos, materiais, orçamento, execução, conversas e documentos.',
      'Montei o painel de gestão com visão geral, acompanhamento por unidade, lista mestra, quantitativos, prazos e integração com o CV CRM.',
      'Defini o design system em verde e terracota.',
    ],
    out: ['Tokens e biblioteca de componentes', 'Telas em Desktop'],
  },
  'primasa-camel': {
    pitch: 'Site de construtora, com vitrine de empreendimentos e menu e busca em overlay.',
    brief: 'Dar a uma construtora de Aracaju um site que mostrasse seus empreendimentos e cobrisse todo o conteúdo da marca, do pré-lançamento ao acompanhamento da obra.',
    did: [
      'Desenhei Home, Empreendimentos, o detalhe do Joya Residence, Sobre, Contato, Blog, Vídeos, Acompanhe sua obra, Pré-lançamento, Política de Privacidade e a página 404.',
      'Criei menu e busca em overlay.',
      'Organizei os componentes em Atomic Design, com tokens de cor.',
      'Documentei as rotas do site atual e as regras de interação, movimento e responsividade.',
    ],
    out: ['Desktop, Tablet e Mobile', 'Biblioteca de componentes documentada'],
  },
  'parque-arvoredo': {
    pitch: 'Landing de lançamento de um bairro parque, centrada em bem-estar e natureza.',
    brief: 'Comunicar um bairro parque planejado em Boituva/SP pelo que ele oferece de qualidade de vida e conexão com a natureza, e transformar visitas em contatos.',
    did: [
      'Estruturei a home: conceito, urbanismo e natureza, lazer integrado à rotina, localização, a realizadora GSP Loteamentos e o formulário.',
      'Desenhei uma página dedicada ao formulário de lançamento.',
      'Documentei foundations e componentes do design system.',
    ],
    out: ['Home e formulário de lançamento', 'Desktop, Tablet e Mobile'],
  },
  'entre-rios': {
    pitch: 'Redesign que preserva o copy e a marca, organizado em quatro linhas de produtos.',
    brief: 'Renovar o site da marca sem mexer no texto original nem na identidade atual, organizando melhor as quatro linhas de produtos.',
    did: [
      'Desenhei Home, A Entre Rios, Produtos, Sustentabilidade, Contato e Política de Privacidade.',
      'Criei uma página para cada linha: Água Mineral, Energéticos, Refrigerantes e Guaraná Mais.',
      'Defini o design system em Montserrat: cores, tipografia, espaçamento, raios, elevação e componentes.',
      'Conectei as telas no protótipo por links de navegação.',
    ],
    out: ['Menu em overlay nos breakpoints menores', 'Desktop, Tablet e Mobile'],
  },
  'iel': {
    pitch: 'Portal institucional com mapa do site, wireframes e 166 ícones.',
    brief: 'Organizar em um único portal os públicos do IEL Sergipe: empresas, estudantes e profissionais.',
    did: [
      'Estruturei o conteúdo em Institucional, Para sua Empresa, Para você (estudante e profissional), Observatório da Indústria, Notícias e Contato.',
      'Fiz mapa do site e wireframes antes das telas finais.',
      'Compus a home com soluções, notícias, observatório, quadro de vagas e canal de dúvidas.',
      'Documentei tokens e grid responsivo com 5 breakpoints.',
    ],
    out: ['166 ícones', '23 categorias de componentes e 346 variantes', 'Telas em Desktop, Tablet e Mobile'],
  },
  'fies': {
    pitch: 'Portal da federação das indústrias, com notícias filtráveis e mapa de conteúdo.',
    brief: 'Reunir em um portal a atuação da federação das indústrias de Sergipe, de serviços a notícias, com leitura simples.',
    did: [
      'Organizei a navegação em Institucional, Soluções e Serviços, Associativismo, Atuação, Notícias e Contato.',
      'Compus a home com o que a FIES oferece, as últimas notícias e o Observatório da Indústria.',
      'Desenhei a página de notícias com busca, filtro por categoria e destaque.',
      'Montei o mapa de conteúdo para organizar o que o cliente precisa enviar.',
    ],
    out: ['Tokens, grid, ícones e dark mode documentados', 'Componentes em atoms, molecules e organisms, e templates de página'],
  },
  'sesi': {
    pitch: 'Site institucional com páginas de educação, saúde e esporte por unidade.',
    brief: 'Reorganizar o site do SESI Sergipe para que quem procura educação, saúde ou atividades esportivas encontre cada serviço por unidade.',
    did: [
      'Desenhei Home, Institucional, Nossas Unidades, Notícias e Política de Privacidade.',
      'Criei as páginas de SESI Educação, SESI Saúde, atividades físicas e esportivas (Aracaju e Itabaiana), a página para sua empresa, Sesinho e EJA.',
      'Fiz wireframes e mapa de conteúdo.',
      'Documentei tokens, grid e componentes em atoms, molecules e organisms.',
    ],
    out: ['Mesmas telas e seções nos três breakpoints'],
  },
  'senai': {
    pitch: 'Site de formação profissional com 36 páginas em três breakpoints.',
    brief: 'Dar ordem a um site extenso do SENAI Sergipe, com cursos, serviços para empresas, plataformas e programas.',
    did: [
      'Organizei a arquitetura de informação em institucional, cursos, serviços para empresas, plataformas digitais e programas.',
      'Desenhei 36 páginas, entre elas Home, Itinerários Nacionais e Projeto de Interiorização.',
      'Documentei tokens, tipografia, grid e ícones, com biblioteca de componentes.',
    ],
    out: ['36 páginas em Desktop, Tablet e Mobile', 'Documentação das rotas do site'],
  },
  'yvaz': {
    pitch: 'Site de incorporadora de alto padrão, com menu em tela cheia e página de empreendimento.',
    brief: 'Traduzir o posicionamento de uma incorporadora de alto padrão, que trabalha propriedades raras entre campo e praia, em um site refinado.',
    did: [
      'Desenhei a home com a marca, o vídeo conceito, os projetos singulares e os escritórios.',
      'Criei a página Nalú Maraú, de lotes à beira-mar na Península de Maraú, Bahia, com destaques, acessos e formulário.',
      'Projetei o menu em tela cheia.',
      'Documentei os tokens: cor, tipografia, espaçamento, raio, borda, opacidade e elevação.',
    ],
    out: ['Desktop, Tablet e Mobile', 'Formulário de contato'],
  },
  'avendre-pay': {
    pitch: 'Site de plataforma de comissões, com caminhos separados para incorporadoras e corretoras.',
    brief: 'Explicar de forma direta uma plataforma que automatiza o pagamento de comissões imobiliárias, falando com dois públicos diferentes.',
    did: [
      'Desenhei a home com a proposta, as dores que a plataforma elimina e como ela resolve, com integração nativa ao CV CRM.',
      'Criei páginas separadas para incorporadoras e para corretoras, cada uma com seus benefícios e formulário.',
      'Montei a biblioteca de cards, botões e seções.',
    ],
    out: ['Versão mobile', 'Componentes reutilizáveis'],
  },
  'gerador-de-conteudo': {
    pitch: 'Ferramenta que gera os textos do site, com um passo por tela e linguagem simples.',
    brief: 'Permitir que o cliente final produza os textos do próprio site sem conhecimento técnico, com um passo por tela e linguagem simples.',
    did: [
      'Desenhei dois caminhos: a partir do layout no Figma, com textos no tamanho exato de cada espaço, e a partir do site atual, reescrevendo com foco em SEO e conversão.',
      'Criei o fluxo de cadastro e onboarding, com estados de erro, configurações e dados da empresa.',
      'Projetei ajuda contextual, stepper de 5 passos e revisão antes de usar os textos.',
      'Entreguei mapa do produto, marca, componentes e tokens.',
    ],
    out: ['Telas em Desktop', 'Mapa do produto e documentação'],
  },
  'cv-banco-de-talentos': {
    pitch: 'Portal de vagas com pesquisa, filtros e candidatura em um só fluxo.',
    brief: 'Aproximar candidatos e vagas do mercado imobiliário em um portal em que encontrar uma vaga e se candidatar seja rápido.',
    did: [
      'Desenhei a listagem de vagas, com pesquisa por palavras-chave, categoria, tipo de vaga e localização.',
      'Criei a página da vaga com o formulário de candidatura: nome, e-mail, telefone/WhatsApp, currículo e tempo de conhecimento do CV CRM.',
      'Finalizei o fluxo com a tela de confirmação.',
      'Reuni os componentes em uma página própria.',
    ],
    out: ['Desktop, Tablet e Mobile'],
  },
  'indica-cv': {
    pitch: 'Landing de programa de indicação, com simulador de ganhos e formulário.',
    brief: 'Explicar em poucos segundos como funciona um programa de indicação e convencer quem indica a participar.',
    did: [
      'Expliquei o programa em três passos: indicar uma empresa, o time entrar em contato e o indicador receber a recompensa.',
      'Criei o formulário de indicação e o simulador de ganhos.',
      'Montei a seção de diferenciais, os números dos clientes, a prova social e a escolha de segmento.',
      'Incluí um comparativo com outro programa e as perguntas frequentes.',
    ],
    out: ['R$ 500 por indicação concluída', 'Home em Desktop e Mobile'],
  },
  'lp-comercial-agente-de-ia': {
    pitch: 'Landing que convida a testar a análise do site informando só a URL.',
    brief: 'Levar o visitante a experimentar um diagnóstico automático do próprio site, com problemas técnicos, de conteúdo e de acessibilidade.',
    did: [
      'Criei o campo de URL no topo, com prévia do dashboard de SEO, performance, acessibilidade e conteúdo.',
      'Desenhei o comparativo entre auditoria manual e o agente.',
      'Organizei benefícios por área (SEO, performance e conversão), missão e perguntas frequentes.',
      'Montei o guia de design system: tipografia Inter, paleta e efeitos de botões.',
    ],
    out: ['Formulário para solicitar a análise', 'Desktop e Mobile'],
  },
  'aipim': {
    pitch: 'Site de empresa de tecnologia imobiliária, com produtos integrados ao CRM.',
    brief: 'Apresentar uma empresa de tecnologia para o mercado imobiliário e seus produtos integrados ao CRM de forma clara para quem decide a compra.',
    did: [
      'Desenhei a home: proposta, parceiros e clientes, benefícios e três produtos (SDR Digital, Assistente de Vendas e Pós-venda), com a conversa do agente ilustrada na tela.',
      'Criei a página interna do SDR Digital, com perguntas frequentes.',
      'Completei com Sobre nós, Trabalhe conosco e Política de Privacidade.',
      'Entreguei o mapa do site.',
    ],
    out: ['Todas as páginas com versão mobile'],
  },
  'lp-comercial-construtoras': {
    pitch: 'Landing comercial para construtoras e incorporadoras, com serviços e pedido de orçamento.',
    brief: 'Vender soluções digitais a construtoras e incorporadoras com uma página direta, que leva ao pedido de orçamento.',
    did: [
      'Montei a home com a proposta da agência, números de clientes, soluções e serviços.',
      'Distribuí chamadas para solicitar orçamento ao longo da página.',
      'Criei a página interna do serviço Sites Institucionais e a de Contato, com formulário e perguntas frequentes.',
      'Completei com política de privacidade, página 404 e documentação de Foundations e Components.',
    ],
    out: ['Versões mobile'],
  },
  'la-lena-fhv': {
    pitch: 'Portal de lotes e obra, com mapa de disponibilidade e relatórios.',
    brief: 'Dar ao time de vendas e ao cliente uma consulta confiável da disponibilidade de lotes e do andamento da obra.',
    did: [
      'Desenhei login, cadastro e a home com o mapa de disponibilidade: quadras e lotes com status, área e valor de tabela, espelhado do CV Vendas.',
      'Criei a atualização da obra, com relatórios, e os recados importantes com notificações.',
      'Previ a área administrativa.',
      'Organizei tudo em um design system com componentes e variáveis.',
    ],
    out: ['Versões para totem, tablet e mobile'],
  },
  'carrilho-infraestrutura': {
    pitch: 'Site de engenharia, com projetos filtrados por andamento, blog e contato.',
    brief: 'Mostrar uma empresa de infraestrutura e engenharia industrial pelos projetos que executa, em diferentes fases.',
    did: [
      'Desenhei Home, Quem Somos, Projetos com filtros (Todos, Em andamento, Concluídos e Entregues) e detalhe do projeto.',
      'Incluí Blog, post e Fale Conosco.',
      'Documentei cores, tipografia e grid, e componentes como Navbar, Footer e CTA, com diretrizes de acessibilidade.',
    ],
    out: ['Versões desktop e mobile'],
  },
  'alfama-personalizacao': {
    pitch: 'Painel para o cliente personalizar o aplicativo e ver o resultado na hora.',
    brief: 'Permitir que o cliente aplique a própria marca ao aplicativo, com a segurança de ver o resultado antes de salvar.',
    did: [
      'Desenhei o painel com boas-vindas, explicação de como funciona e dicas.',
      'Criei as telas de personalização da abertura (Splash Screen) e do login, com pré-visualização em tempo real, restaurar padrão e salvar.',
      'Incluí Alterar senha e Biblioteca de ícones.',
      'Documentei cores, tipografia e Design Tokens.',
    ],
    out: ['Desktop, Tablet e Mobile'],
  },
  'cepjss': {
    pitch: 'Site de escola da educação infantil ao ensino médio, com acesso ao portal acadêmico.',
    brief: 'Apresentar uma escola que vai da educação infantil ao ensino médio e organizar o conteúdo para as famílias.',
    did: [
      'Desenhei a home com Quem Somos, Nosso Ensino (Infantil, Fundamental, Médio e Robótica), Benefícios e Destaques com calendário letivo e programa semi-integrado.',
      'Incluí Blog, galeria de fotos e acesso ao Portal Acadêmico.',
      'Iniciei o design system: logo, cores, tipografia, espaçamento e componentes de base.',
    ],
    out: ['Versão mobile', 'Design system em andamento'],
  },
  'skill-mapa-de-conteudo': {
    pitch: 'Ferramenta que lê o layout no Figma e monta o mapa do conteúdo que o cliente envia.',
    brief: 'Evitar o vai e volta na coleta de conteúdo: mostrar ao cliente, seção por seção, exatamente o que ele precisa enviar.',
    did: [
      'Defini o formato da página: recorte da tela, textos com limite de caracteres, imagens e ícones com tamanho e formato, e links.',
      'Programei o salvamento do progresso no navegador.',
      'Criei a entrega final em um pacote com CSV, JSON e imagens.',
    ],
    out: ['Mapa do IEL usado como modelo', 'Página única em HTML'],
  },
  'plugin-wordpress-mapa-de-conteudo': {
    pitch: 'Plugin que hospeda o formulário do mapa de conteúdo no WordPress do cliente.',
    brief: 'Levar o formulário de conteúdo para dentro do WordPress do cliente, sem pedir login e com as respostas guardadas no próprio site.',
    did: [
      'Defini o acesso por link com código, sem login.',
      'Estruturei API REST e tabela própria para guardar as respostas.',
      'Criei a área da equipe para acompanhar as respostas e baixar o CSV.',
      'Escrevi e desenhei o guia de uso.',
    ],
    out: ['Guia de uso para a equipe'],
  },
};
