// Vanilla JavaScript (ES6+) Bilingual Translation Engine, English Snapshot Cache, Flag Switcher & "Save As" Resume Downloader
(() => {
  const STORAGE_KEY = 'portfolio_lang';
  const DEFAULT_LANG = 'en';

  const RESUME_FILES = {
    en: {
      relativePath: 'assets/images/Luam_Freitas_Resume%20ENG.pdf',
      suggestedName: 'Luam_Freitas_Resume_ENG.pdf'
    },
    pt: {
      relativePath: 'assets/images/Luam_Freitas_Curriculo_PT.pdf',
      suggestedName: 'Luam_Freitas_Curriculo_PT.pdf'
    }
  };

  /* ==========================================================================
     1. Keyed Translation Dictionary (data-i18n / data-i18n-html)
     ========================================================================== */
  const TRANSLATIONS = {
    en: {
      // Navigation & Header
      'nav.about': 'About',
      'nav.experiences': 'Experiences',
      'nav.cases': 'Cases',
      'nav.lab': 'Lab',
      'nav.contact': 'Contact',
      'nav.resume': 'Resume',

      // Hero Section
      'hero.roleDesign': 'Product design',
      'hero.roleDev': 'UI Developer',

      // About Section
      'about.title': 'About',
      'about.headlineHtml':
        'Brazilian, based in <span class="highlight-brand">Florianópolis</span> and designing since <span class="highlight-brand">2012</span>.',
      'about.description':
        'Generalist Product Designer with experience ranging from large corporations to 0-to-1 startups. Proficient in UI, Design Systems, Research, Data Analysis, and product/design methodologies. Currently looking to expand my knowledge in development and AI.',
      'about.deg1': 'Graphic design',
      'about.deg2': 'Analysis and System Development',
      'about.graduation': 'Graduation',
      'about.toolbox': 'Toolbox',
      'about.certifications': 'Certifications',
      'about.projects': 'Projects',

      // Experience Section — Metadata, Roles & Block Headings
      'exp.title': 'Experience',
      'exp.subtitle': 'Professional Timeline',
      'exp.loadMore': 'Load more experiences',
      'exp.descTitle': 'Description',
      'exp.respTitle': 'Responsibilities',
      'exp.toolsTitle': 'Tools',
      'exp.casesTitle': 'Cases',
      'exp.remote': 'Remote',
      'exp.now': '2026 - Now',
      'exp.aroundWorld': 'Around the world',
      'exp.brazil': 'Brazil',
      'exp.usa': 'USA',
      'exp.florianopolis': 'Florianópolis',
      'exp.greaterFlorianopolis': 'Greater Florianópolis',
      'exp.roleProductDesigner': 'Product designer',
      'exp.roleSeniorProductDesigner': 'Senior Product Designer',
      'exp.roleUxUiDesigner': 'UX/UI Designer',

      // Experience Item 1: Freelancer
      'exp.freelancer.period': '2026 - Now',
      'exp.freelancer.desc':
        'Independent Product Designer partnering with global early-stage startups and established businesses to design, prototype, and ship end-to-end digital products across web and mobile platforms.',
      'exp.freelancer.resp1':
        'Product Discovery & Research: Led stakeholder interviews, competitive benchmarking, and user testing to validate product-market fit.',
      'exp.freelancer.resp2':
        'UX/UI Architecture: Designed user flows, wireframes, and responsive high-fidelity interfaces in Figma.',
      'exp.freelancer.resp3':
        'Design Systems & Frontend Handoff: Built reusable token-driven component libraries and collaborated with engineering teams using HTML5, CSS3, and JavaScript.',

      // Experience Item 2: Digitalk CXM
      'exp.digitalk.period': 'Jul 2025 - May 2026',
      'exp.digitalk.desc':
        'Led UX strategy and product design for enterprise Customer Experience Management (CXM) and AI-powered customer support solutions.',
      'exp.digitalk.resp1':
        'AI Customer Support Tools: Led UX for AI-powered agent copilot and automated resolution workflows, driving measurable average handling time (AHT) reduction.',
      'exp.digitalk.resp2':
        'Design System Scaling: Scaled and documented the multi-product Design System to accelerate frontend delivery.',
      'exp.digitalk.resp3':
        'Product Analytics & AI Prototyping: Leveraged Mixpanel, Gemini, Claude, and Lovable to validate workflows and rapidly iterate with product and engineering teams.',

      // Experience Item 3: Webera
      'exp.webera.period': '2023 - 2025',
      'exp.webera.desc':
        'I design digital products for national and international startups (Twomatches, Studyflow, Sourcr), leading projects from concept to final handoff. My role includes:',
      'exp.webera.descList1':
        'MVP Development & Product Discovery: Conducted market and user research, competitive analysis, and usability testing to validate product ideas.',
      'exp.webera.descList2':
        'UX/UI Design: Created wireframes, user flows, and high-fidelity interfaces for web and mobile platforms.',
      'exp.webera.descList3':
        'Design Systems & Prototyping: Built scalable design systems, interactive prototypes, and design documentation to streamline development.',
      'exp.webera.descList4':
        'Collaboration & Delivery: Partnered with product managers and developers to ensure efficient handoff and maintain design quality throughout the lifecycle.',
      'exp.webera.resp1':
        'I design digital products for national and international startups (Twomatches, Studyflow, Sourcr), leading projects from concept to final handoff.',
      'exp.webera.resp2':
        'MVP Development & Product Discovery: Conducted market and user research, competitive analysis, and usability testing to validate product ideas.',
      'exp.webera.resp3':
        'UX/UI Design: Created wireframes, user flows, and high-fidelity interfaces for web and mobile platforms.',
      'exp.webera.resp4':
        'Design Systems & Prototyping: Built scalable design systems, interactive prototypes, and design documentation to streamline development.',
      'exp.webera.resp5':
        'Collaboration & Delivery: Partnered with product managers and developers to ensure efficient handoff and maintain design quality throughout the lifecycle.',

      // Experience Item 4: Mobly
      'exp.mobly.period': '2021 - 2023',
      'exp.mobly.desc':
        "Product Designer at Brazil's leading home & furniture e-commerce platform, optimizing high-traffic shopping journeys, checkout conversion funnels, and omnichannel customer experiences.",
      'exp.mobly.resp1':
        'E-Commerce Optimization: Analyzed behavioral heatmaps and analytics funnels to reduce cart abandonment and improve product discovery.',
      'exp.mobly.resp2':
        'Cross-Functional Squads: Collaborated with PMs, data analysts, and engineers to ship iterative A/B experiments and UI enhancements.',
      'exp.mobly.resp3':
        'Design System Governance: Maintained consistency across web and mobile app touchpoints.',

      // Experience Item 5: Rede Vistorias
      'exp.redevistorias.period': 'Feb 2021 - Aug 2021',
      'exp.redevistorias.desc':
        "Designed and unified digital inspection products and internal operational platforms for Brazil's largest real estate property inspection network.",
      'exp.redevistorias.resp1':
        'Multi-Product Ownership: Led UX/UI across 4 concurrent digital products serving surveyors, franchises, and real estate agencies.',
      'exp.redevistorias.resp2':
        'ERP Integration: Designed seamless workflows integrating with Sankhya ERP to automate back-office and billing operations.',
      'exp.redevistorias.resp3':
        'Component Library: Created a shared UI component library to standardize interfaces and speed up development.',

      // Experience Item 6: Icarus Tech
      'exp.icarus.period': 'May 2019 - Feb 2021',
      'exp.icarus.desc':
        'Crafted user-centric B2B SaaS, healthcare, and employee recognition platforms for international and domestic clients.',
      'exp.icarus.resp1':
        'Crewhu Redesign: Redesigned the employee recognition and customer feedback SaaS platform to modernize UX and boost engagement.',
      'exp.icarus.resp2':
        'Key Product Initiatives: Designed end-to-end interfaces and user flows for Brasil Convênios, Heromedic, and Notifeye.',
      'exp.icarus.resp3':
        'Prototyping & Usability: Delivered interactive Adobe XD prototypes and collaborated closely with developers through sprint cycles.',

      // Cases Section (Home & Directory)
      'cases.title': 'Cases',
      'cases.homeSubtitle':
        'For while I only developed the landingpage if you click bellow you are going to my behance',
      'cases.pageSubtitle': 'Selected case studies & product solutions.',
      'cases.loadMore': 'Load more',
      'cases.sortNewest': 'Newest',
      'cases.sortOldest': 'Oldest',
      'cases.filterAll': 'All',
      'cases.filterAi': 'AI',
      'cases.filterSales': 'Sales & CRM',
      'cases.filterHealthcare': 'Healthcare',
      'cases.filterLogistics': 'Logistics',
      'cases.filterZeroToOne': '0\u21921',
      'cases.filterRedesign': 'Redesign / Legacy',
      'cases.filterMobile': 'Mobile',
      'cases.filterResearch': 'Research',
      'cases.filterDesignSystem': 'Design System',
      'cases.moblyDesc': 'Data collector for the Logistics Team',
      'cases.thesusDesc': 'Two managing projects for health industry',
      'cases.doozDesc': 'Medication managing app',

      // Lab Section & Modal
      'lab.title': 'Lab',
      'lab.subtitle': 'A little bit of experimentation with a little help from my friends',
      'lab.tagMusic': 'Music',
      'lab.tagGame': 'Game',
      'lab.tagNutrition': 'Nutricion',
      'lab.tagWebApp': 'Web App',
      'lab.roleDesignDev': 'Design / Development',
      'lab.roleDesignDevPipe': 'Design | Development',
      'lab.roleProductDesign': 'Product Design',
      'lab.roleArchDev': 'Architecture \u00b7 Dev',
      'lab.typePersonal': 'Personal',
      'lab.typePartnership': 'Partnership',
      'lab.typeSolo': 'Solo Project',
      'lab.cardAltSume': 'Sumé — personal management system cover',
      'lab.cardAriaSume': 'Open details for Sumé - Web App project',
      'lab.myRole': 'My role',
      'lab.partners': 'Partners',
      'lab.goToWebsite': 'Go to website',

      // Breadcrumbs & Case Pagination
      'breadcrumb.home': 'Home',
      'breadcrumb.cases': 'Cases',
      'case.backToCases': 'Back to Cases',
      'case.nextMobly': 'Next Case: Mobly',
      'case.nextThesus': 'Next Case: Thesus Health',
      'case.nextDooz': 'Next Case: Dooz AI',

      // Contact & Footer
      'footer.contact': 'Contact',
      'footer.copy': '[Copy]',
      'footer.copied': '[Copied!]',
      'footer.credits': 'Designed and Developed by Luam Freitas built with Antigravity'
    },

    pt: {
      // Navigation & Header
      'nav.about': 'Sobre',
      'nav.experiences': 'Experiências',
      'nav.cases': 'Cases',
      'nav.lab': 'Lab',
      'nav.contact': 'Contato',
      'nav.resume': 'Currículo',

      // Hero Section
      'hero.roleDesign': 'Product design',
      'hero.roleDev': 'UI Developer',

      // About Section
      'about.title': 'Sobre',
      'about.headlineHtml':
        'Brasileiro, morando em <span class="highlight-brand">Florianópolis</span> e projetando desde <span class="highlight-brand">2012</span>.',
      'about.description':
        'Product Designer Generalista com experiência desde grandes corporações até startups 0 a 1. Proficiente em UI, Design Systems, Pesquisa, Análise de Dados e metodologias de produto e design. Atualmente expandindo meus conhecimentos em desenvolvimento e IA.',
      'about.deg1': 'Design Gráfico',
      'about.deg2': 'Análise e Desenvolvimento de Sistemas',
      'about.graduation': 'Graduação',
      'about.toolbox': 'Ferramentas',
      'about.certifications': 'Certificações',
      'about.projects': 'Projetos',

      // Experience Section — Metadata, Roles & Block Headings
      'exp.title': 'Experiência',
      'exp.subtitle': 'Trajetória Profissional',
      'exp.loadMore': 'Carregar mais experiências',
      'exp.descTitle': 'Descrição',
      'exp.respTitle': 'Responsabilidades',
      'exp.toolsTitle': 'Ferramentas',
      'exp.casesTitle': 'Cases',
      'exp.remote': 'Remoto',
      'exp.now': '2026 - Atual',
      'exp.aroundWorld': 'Global',
      'exp.brazil': 'Brasil',
      'exp.usa': 'EUA',
      'exp.florianopolis': 'Florianópolis',
      'exp.greaterFlorianopolis': 'Grande Florianópolis',
      'exp.roleProductDesigner': 'Product Designer',
      'exp.roleSeniorProductDesigner': 'Product Designer Sênior',
      'exp.roleUxUiDesigner': 'UX/UI Designer',

      // Experience Item 1: Freelancer
      'exp.freelancer.period': '2026 - Atual',
      'exp.freelancer.desc':
        'Product Designer independente atuando em parceria com startups globais em estágio inicial e empresas consolidadas para projetar, prototipar e entregar produtos digitais ponta a ponta para plataformas web e mobile.',
      'exp.freelancer.resp1':
        'Product Discovery & Pesquisa: Condução de entrevistas com stakeholders, benchmarking competitivo e testes com usuários para validar o product-market fit.',
      'exp.freelancer.resp2':
        'Arquitetura de UX/UI: Criação de fluxos de usuário, wireframes e interfaces responsivas de alta fidelidade no Figma.',
      'exp.freelancer.resp3':
        'Design Systems & Handoff Frontend: Construção de bibliotecas de componentes reutilizáveis baseadas em tokens e colaboração próxima com times de engenharia utilizando HTML5, CSS3 e JavaScript.',

      // Experience Item 2: Digitalk CXM
      'exp.digitalk.period': 'Jul 2025 - Mai 2026',
      'exp.digitalk.desc':
        'Liderei a estratégia de UX e o design de produto para soluções corporativas de Gestão de Experiência do Cliente (CXM) e atendimento potencializado por Inteligência Artificial.',
      'exp.digitalk.resp1':
        'Ferramentas de Atendimento com IA: Liderei a experiência de usuário para o copiloto de agentes com IA e fluxos de resolução automatizada, gerando redução mensurável no tempo médio de atendimento (TMA).',
      'exp.digitalk.resp2':
        'Escala de Design System: Escalei e documentei o Design System multiproduto para acelerar a entrega de frontend.',
      'exp.digitalk.resp3':
        'Product Analytics & Prototipagem com IA: Utilizei Mixpanel, Gemini, Claude e Lovable para validar fluxos e iterar rapidamente com os times de produto e engenharia.',

      // Experience Item 3: Webera
      'exp.webera.period': '2023 - 2025',
      'exp.webera.desc':
        'Projeto produtos digitais para startups nacionais e internacionais (Twomatches, Studyflow, Sourcr), liderando projetos desde o conceito até o handoff final. Minha atuação inclui:',
      'exp.webera.descList1':
        'Desenvolvimento de MVP & Product Discovery: Condução de pesquisas de mercado e usuários, análise competitiva e testes de usabilidade para validar ideias de produto.',
      'exp.webera.descList2':
        'UX/UI Design: Criação de wireframes, fluxos de usuário e interfaces de alta fidelidade para plataformas web e mobile.',
      'exp.webera.descList3':
        'Design Systems & Prototipagem: Construção de design systems escaláveis, protótipos interativos e documentação de design para otimizar o desenvolvimento.',
      'exp.webera.descList4':
        'Colaboração & Entrega: Parceria direta com Product Managers e desenvolvedores para garantir um handoff eficiente e manter a qualidade de design em todo o ciclo de vida.',
      'exp.webera.resp1':
        'Projeto produtos digitais para startups nacionais e internacionais (Twomatches, Studyflow, Sourcr), liderando iniciativas do conceito ao handoff final.',
      'exp.webera.resp2':
        'Desenvolvimento de MVP & Product Discovery: Condução de pesquisas de mercado e usuários, análise competitiva e testes de usabilidade para validar hipóteses.',
      'exp.webera.resp3':
        'UX/UI Design: Criação de wireframes, fluxos de usuário e interfaces de alta fidelidade para web e mobile.',
      'exp.webera.resp4':
        'Design Systems & Prototipagem: Construção de design systems escaláveis, protótipos interativos e documentação técnica para agilizar o desenvolvimento.',
      'exp.webera.resp5':
        'Colaboração & Entrega: Atuação conjunta com Product Managers e desenvolvedores para assegurar handoff preciso e consistência visual até o lançamento.',

      // Experience Item 4: Mobly
      'exp.mobly.period': '2021 - 2023',
      'exp.mobly.desc':
        'Product Designer no maior e-commerce de móveis e decoração do Brasil, otimizando jornadas de compra de alto tráfego, funis de conversão de checkout e experiências omnichannel.',
      'exp.mobly.resp1':
        'Otimização de E-Commerce: Análise de mapas de calor comportamentais e funis de analytics para reduzir abandono de carrinho e melhorar a descoberta de produtos.',
      'exp.mobly.resp2':
        'Squads Multifuncionais: Colaboração com PMs, analistas de dados e engenheiros para lançar experimentos A/B iterativos e melhorias de interface.',
      'exp.mobly.resp3':
        'Governança de Design System: Manutenção da consistência visual e funcional entre os pontos de contato web e aplicativo mobile.',

      // Experience Item 5: Rede Vistorias
      'exp.redevistorias.period': 'Fev 2021 - Ago 2021',
      'exp.redevistorias.desc':
        'Projetei e unifiquei produtos digitais de vistoria e plataformas operacionais internas para a maior rede de vistorias imobiliárias do Brasil.',
      'exp.redevistorias.resp1':
        'Gestão Multiproduto: Liderei UX/UI em 4 produtos digitais simultâneos atendendo vistoriadores, franquias e imobiliárias.',
      'exp.redevistorias.resp2':
        'Integração com ERP: Projetei fluxos integrados ao ERP Sankhya para automatizar operações de back-office e faturamento.',
      'exp.redevistorias.resp3':
        'Biblioteca de Componentes: Criei uma biblioteca de componentes UI compartilhada para padronizar interfaces e acelerar o desenvolvimento.',

      // Experience Item 6: Icarus Tech
      'exp.icarus.period': 'Mai 2019 - Fev 2021',
      'exp.icarus.desc':
        'Projetei plataformas B2B SaaS, soluções de saúde e sistemas de reconhecimento corporativo centrados no usuário para clientes nacionais e internacionais.',
      'exp.icarus.resp1':
        'Redesign Crewhu: Redesenhei a plataforma SaaS de reconhecimento de colaboradores e feedback de clientes para modernizar a experiência e elevar o engajamento.',
      'exp.icarus.resp2':
        'Iniciativas de Produto: Projetei interfaces ponta a ponta e fluxos de usuário para Brasil Convênios, Heromedic e Notifeye.',
      'exp.icarus.resp3':
        'Prototipagem & Usabilidade: Entreguei protótipos interativos no Adobe XD e colaborei diretamente com desenvolvedores ao longo das sprints.',

      // Cases Section (Home & Directory)
      'cases.title': 'Cases',
      'cases.homeSubtitle':
        'Confira abaixo alguns dos meus principais estudos de caso e soluções de produto',
      'cases.pageSubtitle': 'Estudos de caso e soluções de produto selecionados.',
      'cases.loadMore': 'Ver mais',
      'cases.sortNewest': 'Mais recentes',
      'cases.sortOldest': 'Mais antigos',
      'cases.filterAll': 'Todos',
      'cases.filterAi': 'IA',
      'cases.filterSales': 'Vendas & CRM',
      'cases.filterHealthcare': 'Saúde',
      'cases.filterLogistics': 'Logística',
      'cases.filterZeroToOne': '0\u21921',
      'cases.filterRedesign': 'Redesign / Legado',
      'cases.filterMobile': 'Mobile',
      'cases.filterResearch': 'Pesquisa',
      'cases.filterDesignSystem': 'Design System',
      'cases.moblyDesc': 'Coletor de dados para o time de logística',
      'cases.thesusDesc': 'Dois projetos de gestão para o setor de saúde',
      'cases.doozDesc': 'Aplicativo de gestão de medicamentos',

      // Lab Section & Modal
      'lab.title': 'Lab',
      'lab.subtitle': 'Um pouco de experimentação com uma pequena ajuda dos meus amigos',
      'lab.tagMusic': 'Música',
      'lab.tagGame': 'Jogo',
      'lab.tagNutrition': 'Nutrição',
      'lab.tagWebApp': 'Web App',
      'lab.roleDesignDev': 'Design / Desenvolvimento',
      'lab.roleDesignDevPipe': 'Design | Desenvolvimento',
      'lab.roleProductDesign': 'Product Design',
      'lab.roleArchDev': 'Arquitetura \u00b7 Dev',
      'lab.typePersonal': 'Pessoal',
      'lab.typePartnership': 'Parceria',
      'lab.typeSolo': 'Projeto Solo',
      'lab.cardAltSume': 'Sumé — capa do sistema de gestão pessoal',
      'lab.cardAriaSume': 'Abrir detalhes do projeto Sumé - Web App',
      'lab.myRole': 'Meu papel',
      'lab.partners': 'Parceiros',
      'lab.goToWebsite': 'Acessar site',

      // Breadcrumbs & Case Pagination
      'breadcrumb.home': 'Início',
      'breadcrumb.cases': 'Cases',
      'case.backToCases': 'Voltar para Cases',
      'case.nextMobly': 'Próximo Case: Mobly',
      'case.nextThesus': 'Próximo Case: Thesus Health',
      'case.nextDooz': 'Próximo Case: Dooz AI',

      // Contact & Footer
      'footer.contact': 'Contato',
      'footer.copy': '[Copiar]',
      'footer.copied': '[Copiado!]',
      'footer.credits': 'Projetado e Desenvolvido por Luam Freitas construído com Antigravity'
    }
  };

  /* ==========================================================================
     2. Selector-Based Case Study Page Translations (Snapshot + PT-BR Override)
     ========================================================================== */
  const CASE_STUDY_PAGE_TRANSLATIONS = {
    'dooz-ai': {
      // Hero & Metadata
      '.case-tags-row .case-pill:nth-child(1)': 'SAÚDE',
      '.case-tags-row .case-pill:nth-child(2)': 'Aplicativo Android SaaS',
      '.case-tags-row .case-pill:nth-child(3)': 'Product Design',
      '.case-tags-row .case-pill:nth-child(4)': 'Flutter',
      '.case-tags-row .case-pill:nth-child(5)': 'Mobile',
      '.case-tags-row .case-pill:nth-child(6)': '0&rarr;1',
      '.case-main-subtitle':
        'Simplificando a gestão de medicamentos para pacientes ao reunir acompanhamento diário, controle de estoque e insights sobre o tratamento em uma plataforma intuitiva.',
      '.case-meta-item:nth-child(1) .case-meta-label': 'EMPRESA',
      '.case-meta-item:nth-child(1) .case-meta-value': 'Dooz AI (via Webera)',
      '.case-meta-item:nth-child(2) .case-meta-label': 'PAPEL',
      '.case-meta-item:nth-child(2) .case-meta-value': 'Product Designer Sênior (Ponta a Ponta)',
      '.case-meta-item:nth-child(3) .case-meta-label': 'PERÍODO',
      '.case-meta-item:nth-child(3) .case-meta-value': '6 Meses',
      '.case-meta-item:nth-child(4) .case-meta-label': 'TIME',
      '.case-meta-item:nth-child(4) .case-meta-value': '1 PD, 1 Dev, 1 SM',
      '.case-meta-item:nth-child(5) .case-meta-label': 'PLATAFORMAS',
      '.case-meta-item:nth-child(5) .case-meta-value': 'Smartphone &amp; Tablet',
      '.case-meta-item:nth-child(6) .case-meta-label': 'FERRAMENTAS',
      '.case-meta-item:nth-child(6) .case-meta-value': 'Figma, FigJam, Flutter',

      // 30-Second Executive Summary
      '.case-exec-summary .case-box-heading': 'RESUMO EM 30 SEGUNDOS',
      '.case-exec-col:nth-child(1) .case-exec-label': 'O PROBLEMA',
      '.case-exec-col:nth-child(1) .case-exec-text':
        'Idosos que vivem de forma independente frequentemente esquecem ou confundem os horários de seus medicamentos, comprometendo a adesão ao tratamento, enquanto familiares e cuidadores remotos não têm visibilidade para acompanhar as doses com segurança.',
      '.case-exec-col:nth-child(2) .case-exec-label': 'O QUE EU FIZ',
      '.case-exec-col:nth-child(2) .case-exec-text':
        'Liderei o design de UX/UI ponta a ponta para um aplicativo mobile e site 0 a 1, conduzi testes rápidos de usabilidade com idosos (70+) usando o método FFF, construí um Design System acessível e entreguei o MVP e o MMP em uma squad enxuta de 3 pessoas.',
      '.case-exec-col:nth-child(3) .case-exec-label': 'O RESULTADO',
      '.case-exec-col:nth-child(3) .case-exec-text':
        'Alcançamos <strong>90% de retenção</strong> em um grupo piloto de 100 usuários, lançando um MVP funcional em <strong>3 meses</strong> e entregando o MMP no prazo para viabilizar o investimento em recursos de IA.',

      // Section 2: Context & My Role
      '#context-heading': 'CONTEXTO E MEU PAPEL',
      'section[aria-labelledby="context-heading"] .case-lead-paragraph':
        'A Dooz AI nasceu com a missão de tornar o cuidado com a saúde mais simples e seguro. Sabemos o quão desafiador é acompanhar o uso correto de medicamentos no dia a dia; por isso, criamos um sistema completo para gerenciar, monitorar e aprender sobre o seu tratamento. Do acompanhamento diário ao controle de estoque, simplificamos e fortalecemos a jornada do paciente.',
      'section[aria-labelledby="context-heading"] .case-box-heading': 'MINHAS RESPONSABILIDADES',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(1) p':
        'Conduzi pesquisas enxutas com usuários e testes rápidos de usabilidade com o público idoso (70+) utilizando a metodologia Friends, Family &amp; Fools (FFF) para validar hipóteses antes da codificação',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(2) p':
        'Defini funcionalidades de forma colaborativa, mapeei fluxos de usuário e construí wireframes e protótipos interativos priorizando acessibilidade para pessoas com baixa familiaridade digital',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(3) p':
        'Estabeleci a fundação de UI Design (tipografia Nunito, iconografia Material Design, paleta teal de alto contraste) e projetei tanto o aplicativo mobile quanto o site institucional',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(4) p':
        '<strong>[Não foi meu escopo]</strong> Desenvolvimento mobile em Flutter, implementação de backend e engenharia de hardware do futuro Dooz Dispenser (executados pela engenharia)',

      // Section 3: Problem and Target Users
      '#problem-heading': 'PROBLEMA E PÚBLICO-ALVO',
      '.case-core-box .case-box-heading': 'O PROBLEMA CENTRAL',
      '.case-core-box .case-core-text':
        'Gerenciar prescrições diárias de forma independente é arriscado para idosos com declínio de memória &mdash; resultando em doses esquecidas ou confundidas &mdash; enquanto cuidadores familiares não possuem visibilidade para apoiar a adesão à distância.',
      '.case-persona-card:nth-child(1) .persona-quote':
        '&ldquo;Eu frequentemente <strong>esqueço</strong> meus remédios. Só preciso de algo simples que me ajude a <strong>manter a rotina em dia</strong>.&rdquo;',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(2) .persona-col-title':
        'Informações Pessoais',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(2) .persona-age': '78 anos',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(2) .persona-sub-label': 'Sobre',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(2) .persona-detail':
        'Homem idoso, viúvo, mora sozinho',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(3) .persona-col-title':
        'Objetivos',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(3) .persona-detail:nth-of-type(1)':
        'Busca independência, mas enfrenta dificuldades de memória',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(3) .persona-sub-label':
        'Dores:',
      '.case-persona-card:nth-child(1) .persona-info-col:nth-child(3) .persona-detail:nth-of-type(2)':
        'Esquece de tomar os medicamentos nos horários corretos',
      '.case-persona-card:nth-child(2) .persona-quote':
        'Eu me preocupo com os remédios do meu pai. Gostaria de poder ajudá-lo mesmo quando não estou por perto.',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(2) .persona-col-title':
        'Informações Pessoais',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(2) .persona-age': '34 anos',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(2) .persona-sub-label': 'Sobre',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(2) .persona-detail':
        'Mãe de 2 filhos, trabalha como administradora',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(3) .persona-col-title':
        'Objetivos',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(3) .persona-detail:nth-of-type(1)':
        'Preocupada com a saúde e segurança do pai idoso',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(3) .persona-sub-label':
        'Dores:',
      '.case-persona-card:nth-child(2) .persona-info-col:nth-child(3) .persona-detail:nth-of-type(2)':
        'Não consegue monitorar a medicação do pai remotamente',

      // Section 4: Process & Constraints
      '#process-heading': 'PROCESSO E RESTRIÇÕES',
      '.case-process-grid .process-card:nth-child(1) .process-phase-label': '0 a 1',
      '.case-process-grid .process-card:nth-child(1) .process-card-title':
        'Restrições de Execução',
      '.case-process-grid .process-card:nth-child(1) .process-card-desc':
        'Operando do zero, sem base de usuários prévia, sem código legado e sem orçamento para recrutamento formal &mdash; exigindo validação rápida de usabilidade com idosos 70+ antes de escrever código de produção.',
      '.case-process-grid .process-card:nth-child(2) .process-phase-label': 'Fase 1',
      '.case-process-grid .process-card:nth-child(2) .process-card-title':
        'Lean Discovery &amp; Definição de Escopo',
      '.case-process-grid .process-card:nth-child(2) .process-card-desc':
        'Identificamos os principais desafios de adesão medicamentosa e alinhamos prioridades de forma colaborativa com a squad de 3 pessoas para definir um escopo enxuto de MVP.',
      '.case-process-grid .process-card:nth-child(3) .process-phase-label': 'Fase 2',
      '.case-process-grid .process-card:nth-child(3) .process-card-title':
        'Design Acessível &amp; Prototipagem',
      '.case-process-grid .process-card:nth-child(3) .process-card-desc':
        'Criamos fluxos de usuário, wireframes e protótipos interativos adaptados para baixa familiaridade tecnológica, estabelecendo uma base de UI escalável com tipografia Nunito, iconografia Material Design e paleta de alto contraste.',
      '.case-process-grid .process-card:nth-child(4) .process-phase-label': 'Fase 3',
      '.case-process-grid .process-card:nth-child(4) .process-card-title':
        'Validação de Usabilidade &amp; Entrega',
      '.case-process-grid .process-card:nth-child(4) .process-card-desc':
        'Realizamos testes rápidos de usabilidade com a estratégia Friends, Family &amp; Fools, lançamos o MVP funcional em 3 meses (Nov 2024 &ndash; Jan 2025) e evoluímos para o MMP (Jan 2025 &ndash; Mai 2025) com base no feedback do piloto.',

      // Section 5: Solution: MVP & MMP Features
      '#solution-heading': 'SOLUÇÃO: FUNCIONALIDADES DO MVP E MMP',
      '.case-release-block:nth-of-type(1) .case-release-title': 'FUNCIONALIDADES DO MVP',
      '.case-release-block:nth-of-type(1) .case-release-period':
        '(NOVEMBRO 2024 &ndash; JANEIRO 2025)',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(1) .showcase-feature-title':
        'Ajudando usuários a começar com clareza',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(1) .showcase-feature-desc':
        'Ao abrir o aplicativo pela primeira vez, o usuário é recebido por uma interface limpa e acolhedora. Um estado vazio (empty state) bem estruturado orienta a primeira ação essencial: cadastrar um medicamento.',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(2) .showcase-feature-title':
        'Cadastro de medicamentos simples e guiado',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(2) .showcase-feature-desc':
        'Projetamos um fluxo direto para adicionar novos medicamentos, com campos claros e orientação contextual passo a passo, ideal para usuários com pouca familiaridade tecnológica.',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(3) .showcase-feature-title':
        'Agendamento flexível para rotinas reais',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(3) .showcase-feature-desc':
        'Os usuários podem escolher entre doses com horários fixos ou medicamentos de uso conforme necessário (SOS). A interface se adapta dinamicamente, tornando a configuração intuitiva e personalizada.',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(4) .showcase-feature-title':
        'Notificações pontuais para apoiar a adesão',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(4) .showcase-feature-desc':
        'Alarmes personalizados ajudam o paciente a manter o tratamento em dia. O objetivo foi entregar lembretes eficazes no momento certo, sem gerar sobrecarga ou intrusão.',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(5) .showcase-feature-title':
        'Gestão centralizada de medicamentos',
      '.case-release-block:nth-of-type(1) .showcase-split:nth-child(5) .showcase-feature-desc':
        'Uma visão geral clara exibe todos os medicamentos cadastrados, permitindo verificar próximas doses e acessar informações detalhadas com rapidez.',

      '.case-release-block:nth-of-type(2) .case-release-title': 'FUNCIONALIDADES DO MMP',
      '.case-release-block:nth-of-type(2) .case-release-period':
        '(JANEIRO 2025 &ndash; MAIO 2025)',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(1) .showcase-feature-title':
        'Interação mais inteligente com lembretes de medicação',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(1) .showcase-feature-desc':
        'Os usuários agora podem adiar (snooze), ver detalhes ou confirmar a ingestão do medicamento diretamente na tela inicial, tornando o uso diário mais rápido e intuitivo.',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(2) .showcase-feature-title':
        'Um hub central para preferências do usuário',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(2) .showcase-feature-desc':
        'A seção de perfil reúne dados pessoais, configurações de idioma e preferências de saúde, permitindo uma experiência muito mais personalizada no aplicativo.',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(3) .showcase-feature-title':
        'Cuidado conectado entre pacientes e cuidadores',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(3) .showcase-feature-desc':
        'Pacientes podem convidar um cuidador ou familiar por e-mail. Após aceitar o convite, o cuidador pode visualizar os dados de medicação e ajudar a gerenciar a rotina remotamente.',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(4) .showcase-feature-title':
        'Histórico completo de atividades e doses',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(4) .showcase-feature-desc':
        'Os usuários podem revisar doses tomadas, esquecidas ou puladas. Esse histórico apoia o acompanhamento comportamental e facilita conversas médicas.',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(5) .showcase-feature-title':
        'Alertas flexíveis para imprevistos da rotina',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(5) .showcase-feature-desc':
        'Quando um alerta toca, o usuário pode adiar o lembrete em 5, 10 ou 15 minutos. A função soneca melhora a adesão sem gerar pressão.',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(6) .showcase-feature-title':
        'Visão organizada de medicamentos com filtros inteligentes',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(6) .showcase-feature-desc':
        'Uma interface otimizada para gerenciar todos os medicamentos, filtrar por status (agendados ou conforme necessário) e editar ou remover itens com facilidade.',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(7) .showcase-feature-title':
        'Registro diário de bem-estar para melhores insights',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(7) .showcase-feature-desc':
        'O preenchimento guiado do perfil e histórico clínico permite capturar informações de saúde essenciais para personalizar o acompanhamento diário.',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(8) .showcase-feature-title':
        'Controle total sobre alarmes e horários',
      '.case-release-block:nth-of-type(2) .case-showcase-stage > div:nth-child(8) .showcase-feature-desc':
        'Os alarmes são totalmente editáveis, permitindo ajustar horário, dosagem e frequência a partir de uma interface única e centralizada.',

      // Section 6: Results & Quantitative Impact
      '#results-heading': 'RESULTADOS E IMPACTO QUANTITATIVO',
      '.case-quant-grid .quant-item:nth-child(1) .quant-title': 'Retenção no Piloto',
      '.case-quant-grid .quant-item:nth-child(1) .quant-desc':
        'Alcançada no grupo piloto de usuários idosos e cuidadores',
      '.case-quant-grid .quant-item:nth-child(2) .quant-title': 'Total de Usuários',
      '.case-quant-grid .quant-item:nth-child(2) .quant-desc':
        'Proto-usuários ativos e participantes do piloto antes do lançamento do MMP',
      '.case-quant-grid .quant-item:nth-child(3) .quant-number': '3 MESES',
      '.case-quant-grid .quant-item:nth-child(3) .quant-title': 'Entrega do MVP',
      '.case-quant-grid .quant-item:nth-child(3) .quant-desc':
        'MVP funcional lançado dentro do cronograma (Nov 2024 &ndash; Jan 2025)',
      '.case-quant-grid .quant-item:nth-child(4) .quant-number': 'NO PRAZO',
      '.case-quant-grid .quant-item:nth-child(4) .quant-title': 'Entrega do MMP',
      '.case-quant-grid .quant-item:nth-child(4) .quant-desc':
        'Entregue em maio de 2025, garantindo aprovação para recursos de IA e monitoramento de sintomas',
      '.case-qual-box .case-box-heading': 'IMPACTO QUALITATIVO E FEEDBACK DO TIME',
      '.case-qual-box .case-qual-tag': 'Evolução Lado a Lado',
      '.case-qual-box .qual-inner-card:nth-child(1) .qual-card-label':
        'TESTES FRIENDS, FAMILY &amp; FOOLS (FFF)',
      '.case-qual-box .qual-inner-card:nth-child(1) .qual-card-text':
        'Validamos hipóteses de usabilidade com idosos (70+) e cuidadores rapidamente e sem orçamento formal de recrutamento, confirmando que hierarquia visual clara e ações simples eliminaram a confusão diária.',
      '.case-qual-box .qual-inner-card:nth-child(2) .qual-card-label':
        'COLABORAÇÃO EM SQUAD ENXUTA',
      '.case-qual-box .qual-inner-card:nth-child(2) .qual-card-text':
        'A colaboração próxima em um time de 3 pessoas (1 Designer, 1&ndash;2 Desenvolvedores) alinhou a estratégia e acelerou a iteração do MVP para o MMP.',
      '.case-retro-grid .retro-card:nth-child(1) .case-box-heading': 'O QUE NÃO FUNCIONOU',
      '.case-retro-grid .retro-card:nth-child(1) .retro-card-text':
        'Tentar priorizar funcionalidades avançadas de IA logo no início com recursos limitados, base de usuários zero e nenhum orçamento de recrutamento.',
      '.case-retro-grid .retro-card:nth-child(2) .case-box-heading': 'LIÇÃO APRENDIDA',
      '.case-retro-grid .retro-card:nth-child(2) .retro-card-text':
        'Adotar a estratégia Friends, Family &amp; Fools mostrou que, em startups early-stage, a velocidade de aprendizado supera a perfeição do processo. Priorizar a &ldquo;utilidade essencial&rdquo; (um lembrete que realmente funciona) em vez de recursos &ldquo;chamativos&rdquo; de IA no início foi crucial para conquistar os 90% de retenção posteriormente.'
    },

    'mobly-next-data-collector': {
      // Hero & Metadata
      '.case-tags-row .case-pill:nth-child(1)': 'LOGÍSTICA',
      '.case-tags-row .case-pill:nth-child(2)': 'Aplicativo Android SaaS',
      '.case-tags-row .case-pill:nth-child(3)': 'Product Design',
      '.case-tags-row .case-pill:nth-child(4)': 'Material Design',
      '.case-tags-row .case-pill:nth-child(5)': 'Mobile',
      '.case-tags-row .case-pill:nth-child(6)': 'Legado',
      '.case-main-subtitle':
        'Plataforma Logística Ponta a Ponta &amp; Sistema de Coletor de Dados para Armazéns',
      '.case-meta-item:nth-child(1) .case-meta-label': 'EMPRESA',
      '.case-meta-item:nth-child(1) .case-meta-value': 'Mobly &amp; Next Hub (Divisão de Logística)',
      '.case-meta-item:nth-child(2) .case-meta-label': 'PAPEL',
      '.case-meta-item:nth-child(2) .case-meta-value': 'Product Designer (Ponta a Ponta)',
      '.case-meta-item:nth-child(3) .case-meta-label': 'PERÍODO',
      '.case-meta-item:nth-child(3) .case-meta-value': '2021 &ndash; 2023',
      '.case-meta-item:nth-child(4) .case-meta-label': 'TIME',
      '.case-meta-item:nth-child(4) .case-meta-value': '1 PD, 1 PM, 4 Devs (Android &amp; Web)',
      '.case-meta-item:nth-child(5) .case-meta-label': 'PLATAFORMAS',
      '.case-meta-item:nth-child(5) .case-meta-value':
        'Coletor Android Robusto (Urovo) &amp; Web Desktop',
      '.case-meta-item:nth-child(6) .case-meta-label': 'FERRAMENTAS',
      '.case-meta-item:nth-child(6) .case-meta-value': 'Figma, Miro, Hotjar, Material Design',

      // 30 Seconds Summary
      '.case-exec-summary .case-box-heading': 'RESUMO EM 30 SEGUNDOS',
      '.case-exec-col:nth-child(1) .case-exec-label': 'O GATILHO',
      '.case-exec-col:nth-child(1) .case-exec-text':
        'O hipercrescimento da Mobly e a expansão do marketplace 3P sobrecarregaram o Centro de Distribuição de Cajamar, onde as telas legadas de WMS baseadas em terminal não acompanhavam o volume físico das docas.',
      '.case-exec-col:nth-child(2) .case-exec-label': 'A DOR',
      '.case-exec-col:nth-child(2) .case-exec-text':
        'Operadores de doca dependiam de pranchetas de papel fragmentadas e coletores legados pouco ergonômicos, gerando alto tempo de recebimento (dock-to-stock), erros de endereçamento de SKUs e pontos cegos na triagem de logística reversa.',
      '.case-exec-col:nth-child(3) .case-exec-label': 'O OBJETIVO',
      '.case-exec-col:nth-child(3) .case-exec-text':
        'Redesenhar o ecossistema de armazém ponta a ponta &mdash; combinando um <strong>Data Collector Android</strong> operável com uma só mão para o chão de fábrica com o <strong>Next Hub</strong>, uma torre de controle web em tempo real para gestores logísticos.',

      // Section 2: Context & My Role
      '#context-heading': 'CONTEXTO E MEU PAPEL',
      'section[aria-labelledby="context-heading"] .case-lead-paragraph':
        'No maior e-commerce de móveis e decoração do Brasil, a eficiência do armazém determina diretamente o SLA de entrega e a satisfação do cliente. A logística de móveis envolve SKUs multivolume de grande porte (sofás, guarda-roupas, mesas de vidro), onde uma única caixa extraviada ou espelho avariado trava todo o pedido. Liderei o design de produto ponta a ponta conectando a operação física nas docas em coletores robustos ao back-office gerencial web.',
      'section[aria-labelledby="context-heading"] .case-box-heading': 'MINHAS RESPONSABILIDADES',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(1) p':
        'Conduzi imersão contextual in loco e shadowing no Centro de Distribuição de Cajamar, mapeando restrições físicas reais (uso de EPIs/luvas, leitura com uma mão, iluminação industrial, zonas sem Wi-Fi)',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(2) p':
        'Arquitetei os fluxos multiplataforma conectando a leitura de código de barras no coletor (Recebimento, Endereçamento, Ajuste, Triagem) à camada de controle web do Next Hub',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(3) p':
        'Construí um UI Kit de alto contraste baseado em Material Design, otimizado para coletores Android Urovo e tabelas densas de dados para supervisores de armazém',
      'section[aria-labelledby="context-heading"] .responsibility-item:nth-child(4) p':
        'Liderei testes de usabilidade no galpão com 38 operadores durante o piloto de produção em 5 docas, iterando áreas de toque, mapeamento de gatilhos físicos e recuperação de erros',

      // Section 3: Discovery & Research
      '#discovery-heading': 'DISCOVERY E PESQUISA',
      'section[aria-labelledby="discovery-heading"] .case-callout-quote':
        'A imersão no chão de fábrica revelou que os erros digitais eram sintomas de atrito físico &mdash; os operadores precisavam equilibrar caixas pesadas, gatilhos a laser e telas minúsculas simultaneamente.',
      '.case-discovery-grid > div:nth-child(1) .case-box-heading':
        'IMERSÃO EM CAMPO (CD DE CAJAMAR)',
      '.case-discovery-grid > div:nth-child(1) .qual-inner-card:nth-child(1) .qual-card-label':
        'AMBIENTE E ERGONOMIA',
      '.case-discovery-grid > div:nth-child(1) .qual-inner-card:nth-child(1) .qual-card-text':
        'Os operadores trabalhavam em pé ou movimentando paletes por corredores extensos sob iluminação industrial intensa, muitas vezes segurando volumes com uma mão enquanto operavam o leitor Urovo com a outra.',
      '.case-discovery-grid > div:nth-child(1) .qual-inner-card:nth-child(2) .qual-card-label':
        'SOBRECARGA COGNITIVA',
      '.case-discovery-grid > div:nth-child(1) .qual-inner-card:nth-child(2) .qual-card-text':
        'As telas legadas exigiam a leitura de códigos densos e digitação manual de quantidades em teclados virtuais minúsculos, causando gargalos sempre que móveis multivolume chegavam parcialmente avariados.',
      '.case-discovery-grid > div:nth-child(2) .case-box-heading': 'MAPEAMENTO DO WMS LEGADO',
      '.case-discovery-grid > div:nth-child(2) .qual-inner-card:nth-child(1) .qual-card-label':
        'ZERO VISIBILIDADE EM TEMPO REAL',
      '.case-discovery-grid > div:nth-child(2) .qual-inner-card:nth-child(1) .qual-card-text':
        'Supervisores não possuíam painel ao vivo para acompanhar docas ativas, tempo dock-to-stock ou filas de quarentena &mdash; dependendo de planilhas e chamadas de rádio para localizar cargas paradas.',
      '.case-discovery-grid > div:nth-child(2) .qual-inner-card:nth-child(2) .qual-card-label':
        'GARGALO NA LOGÍSTICA REVERSA',
      '.case-discovery-grid > div:nth-child(2) .qual-inner-card:nth-child(2) .qual-card-text':
        'Itens devolvidos e embalagens avariadas não contavam com um fluxo estruturado de inspeção fotográfica, atrasando decisões de reestoque e a conciliação com sellers 3P.',

      // Section 4: Strategy, Architecture & Trade-Offs
      '#strategy-heading': 'ESTRATÉGIA, ARQUITETURA E TRADE-OFFS (PARTE 1)',
      'section[aria-labelledby="strategy-heading"] .case-lead-paragraph':
        'Para entregar um MVP confiável em 3 meses sem interromper os envios nacionais diários, priorizamos os gargalos de maior frequência no galpão e fizemos trade-offs arquiteturais deliberados entre restrições de hardware e controle de back-office.',
      'section[aria-labelledby="strategy-heading"] .case-box-heading':
        'PRINCIPAIS TRADE-OFFS DE ARQUITETURA',
      '.case-tradeoffs-list .tradeoff-row:nth-child(1) .tradeoff-title':
        'GATILHO FÍSICO A LASER PRIMEIRO, TOQUE NA TELA DEPOIS',
      '.case-tradeoffs-list .tradeoff-row:nth-child(1) .tradeoff-desc':
        'Mapeamos a confirmação primária e a captura de código de barras diretamente para os botões físicos do coletor Urovo, reservando o toque na tela estritamente para tratamento de exceções e seleção de status.',
      '.case-tradeoffs-list .tradeoff-row:nth-child(2) .tradeoff-title':
        'RECEBIMENTO CEGO DESACOPLADO DA CONCILIAÇÃO GERENCIAL',
      '.case-tradeoffs-list .tradeoff-row:nth-child(2) .tradeoff-desc':
        'Removemos a resolução complexa de divergências fiscais (NF-e) do aplicativo portátil para que os operadores pudessem bipar e descarregar caminhões continuamente, roteando divergências automaticamente para o Next Hub Desktop.',
      '.case-tradeoffs-list .tradeoff-row:nth-child(3) .tradeoff-title':
        'FEEDBACK SEMÂNTICO DE ALTO CONTRASTE ACIMA DE UI DECORATIVA',
      '.case-tradeoffs-list .tradeoff-row:nth-child(3) .tradeoff-desc':
        'Adotamos blocos de cores semânticas fortes (Verde para Validado, Vermelho para Avaria/Quarentena, Roxo para Ação Primária) e alvos de toque ampliados (56px+) para garantir leitura instantânea à distância do braço.',

      // Section 5: Prototyping & Usability Testing
      '#testing-heading': 'PROTOTIPAGEM E TESTES DE USABILIDADE (O PONTO DE VIRADA)',
      '.testing-insights-box .case-box-heading': 'INSIGHTS DE VALIDAÇÃO NO GALPÃO',
      '.testing-findings-list li:nth-child(1)':
        '<strong>Reorganização para Zona do Polegar (Uma Mão):</strong> Os primeiros protótipos posicionavam ações secundárias no topo da tela; os testes em campo mostraram que os operadores não conseguiam alcançá-las segurando caixas, levando a uma barra de ações ancorada na base.',
      '.testing-findings-list li:nth-child(2)':
        '<strong>Estados de Leitura com Feedback Visual e Sonoro Instantâneo:</strong> Em um galpão ruidoso, notificações sutis passavam despercebidas. Introduzimos banners de status em largura total e sinais sonoros/hápticos distintos para códigos válidos vs. divergentes.',
      '.testing-findings-list li:nth-child(3)':
        '<strong>Clareza de Progresso Multivolume:</strong> Para móveis divididos em 3 ou mais caixas (ex.: &ldquo;Volume 1/3&rdquo;), contadores explícitos de progresso evitaram que operadores fechassem paletes prematuramente.',

      // Section 6: UI Craft & Flows
      '#ui-craft-heading': 'UI CRAFT &amp; FLUXOS &mdash; MOBILE &amp; DESKTOP',
      'section[aria-labelledby="ui-craft-heading"] > .case-container > .case-lead-paragraph':
        'Um ecossistema operacional unificado construído sob medida para dois ambientes distintos: execução portátil de alta velocidade nas docas e governança abrangente em tempo real no back-office.',
      '.mobly-craft-stage > .craft-overview-block:nth-of-type(1) .case-box-heading':
        'DATA COLLECTOR (CRAFT MOBILE &mdash; COLETORES ANDROID UROVO ROBUSTOS)',
      '.mobly-craft-stage > .craft-overview-block:nth-of-type(1) .qual-inner-card:nth-child(1) .qual-card-label':
        'ERGONOMIA PARA USO COM UMA MÃO',
      '.mobly-craft-stage > .craft-overview-block:nth-of-type(1) .qual-inner-card:nth-child(1) .qual-card-text':
        'Projetado especificamente para terminais Urovo robustos de 5 polegadas, com CTAs primários na parte inferior, tipografia de alto contraste e zero rolagem horizontal.',
      '.mobly-craft-stage > .craft-overview-block:nth-of-type(1) .qual-inner-card:nth-child(2) .qual-card-label':
        'FEEDBACK DE LEITURA INSTANTÂNEO E PREVENÇÃO DE ERROS',
      '.mobly-craft-stage > .craft-overview-block:nth-of-type(1) .qual-inner-card:nth-child(2) .qual-card-text':
        'Fluxos lineares passo a passo guiam o operador desde o check-in do caminhão até o fechamento do palete, impedindo pulos acidentais ou substituições de SKU não verificadas.',

      '.mobly-craft-stage > .mobly-flow-block:nth-of-type(2) .mobly-flow-title':
        'RECEBIMENTO DE PRODUTOS NAS DOCAS',
      '.mobly-craft-stage > .mobly-flow-block:nth-of-type(2) .mobly-flow-subtitle':
        'Check-in de caminhões passo a passo, leitura de código de barras de NF-e e criação de paletes projetados para operação rápida com uma mão nas docas.',
      '.mobly-craft-stage > .mobly-flow-block:nth-of-type(3) .mobly-flow-title':
        'AJUSTE DE POSIÇÃO DE PRODUTO',
      '.mobly-craft-stage > .mobly-flow-block:nth-of-type(3) .mobly-flow-subtitle':
        'Leitura em tempo real de SKU/endereço e atualização de estoque multivolume com validação visual instantânea para evitar extravios.',
      '.mobly-craft-stage > .mobly-flow-block:nth-of-type(4) .mobly-flow-title':
        'CLASSIFICAÇÃO E TRIAGEM DE PRODUTOS',
      '.mobly-craft-stage > .mobly-flow-block:nth-of-type(4) .mobly-flow-subtitle':
        'Inspeção guiada de itens, categorização de avarias e roteamento para quarentena diretamente pelo coletor portátil.',

      '.craft-overview-desktop .case-box-heading':
        'NEXT HUB (CRAFT DESKTOP &mdash; CAMADA DE CONTROLE PARA GESTORES)',
      '.craft-overview-desktop .qual-inner-card:nth-child(1) .qual-card-label':
        'MONITORAMENTO DE DOCAS E SLA EM TEMPO REAL',
      '.craft-overview-desktop .qual-inner-card:nth-child(1) .qual-card-text':
        'Consolida a telemetria ao vivo de cada coletor portátil no galpão em cards de KPI acionáveis, cronômetros dock-to-stock e feeds de alertas.',
      '.craft-overview-desktop .qual-inner-card:nth-child(2) .qual-card-label':
        'GOVERNANÇA DE SELLERS 3P E QUARENTENA',
      '.craft-overview-desktop .qual-inner-card:nth-child(2) .qual-card-text':
        'Capacita líderes de armazém a auditar estoques multisseller, inspecionar paletes avariados e gerenciar permissões de coletores em um console web unificado.',
      '.desktop-carousel-section .mobly-flow-title': 'MÓDULOS PRINCIPAIS DO NEXT HUB',
      '.desktop-carousel-section .mobly-flow-subtitle':
        'Governança de armazém ponta a ponta abrangendo docas de recebimento, filas de triagem e quarentena, estoque em tempo real e controle de acesso da equipe.',

      // Section 7: MVP Production Pilot & Continuous Monitoring
      '#pilot-heading': 'PILOTO DE PRODUÇÃO DO MVP E MONITORAMENTO CONTÍNUO',
      'section[aria-labelledby="pilot-heading"] .quant-item:nth-child(1) .quant-title':
        'Docas de recebimento',
      'section[aria-labelledby="pilot-heading"] .quant-item:nth-child(1) .quant-desc':
        'Ambiente controlado de piloto ao vivo no Centro de Distribuição de Cajamar',
      'section[aria-labelledby="pilot-heading"] .quant-item:nth-child(2) .quant-title':
        'Total de Usuários',
      'section[aria-labelledby="pilot-heading"] .quant-item:nth-child(2) .quant-desc':
        'Operadores de armazém e líderes de turno validando ativamente o MVP todos os dias',
      'section[aria-labelledby="pilot-heading"] .quant-item:nth-child(3) .quant-number': '3 MESES',
      'section[aria-labelledby="pilot-heading"] .quant-item:nth-child(3) .quant-title':
        'Entrega do MVP',
      'section[aria-labelledby="pilot-heading"] .quant-item:nth-child(3) .quant-desc':
        'Da descoberta em campo até a implantação ao vivo nas docas e rastreamento de telemetria',
      'section[aria-labelledby="pilot-heading"] .case-retro-grid .retro-card:nth-child(1) .case-box-heading':
        'QUANTITATIVO',
      'section[aria-labelledby="pilot-heading"] .case-retro-grid .retro-card:nth-child(1) .retro-card-text':
        'Rastreamos timestamps reais de dock-to-stock, taxas de erro de leitura de código de barras e velocidade de conclusão de tarefas nas 5 docas piloto usando logs do sistema e painéis de BI.',
      'section[aria-labelledby="pilot-heading"] .case-retro-grid .retro-card:nth-child(2) .case-box-heading':
        'QUALITATIVO',
      'section[aria-labelledby="pilot-heading"] .case-retro-grid .retro-card:nth-child(2) .retro-card-text':
        'Conduzimos debriefings semanais pós-turno com os 38 operadores do piloto, refinando taxas de contraste, atalhos de teclas físicas e alertas de exceção com base no feedback direto do chão de fábrica.',

      // Section 8: Impact & Key Results
      '#impact-heading': 'IMPACTO E PRINCIPAIS RESULTADOS',
      'section[aria-labelledby="impact-heading"] .case-lead-paragraph':
        'Ganhos operacionais mensuráveis validados durante o rollout de produção no Centro de Distribuição de Cajamar.',
      'section[aria-labelledby="impact-heading"] .case-kpi-table thead th:nth-child(1)':
        'MÉTRICA / KPI',
      'section[aria-labelledby="impact-heading"] .case-kpi-table thead th:nth-child(2)': 'IMPACTO',
      'section[aria-labelledby="impact-heading"] .case-kpi-table thead th:nth-child(3)':
        'CONTEXTO OPERACIONAL',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(1) th':
        'Tempo de Processamento',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(1) td:nth-child(3)':
        'Redução no tempo médio de recebimento e check-in (dock-to-stock) por caminhão',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(2) th':
        'Precisão dos Dados',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(2) td:nth-child(3)':
        'Acurácia de estoque e endereçamento de SKU após validação guiada de código de barras e multivolume',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(3) th':
        'Velocidade de Entrega',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(3) td:nth-child(3)':
        'Melhoria no SLA geral de expedição de pedidos impulsionada pela disponibilidade mais rápida do estoque recebido',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(4) th':
        'Aprovação dos Operadores',
      'section[aria-labelledby="impact-heading"] .case-kpi-table tbody tr:nth-child(4) td:nth-child(3)':
        'Preferência unânime pelo novo fluxo no coletor Android em relação ao terminal WMS legado',
      'section[aria-labelledby="impact-heading"] .case-retro-grid .retro-card:nth-child(1) .case-box-heading':
        'EXPANSÃO E ROLLOUT',
      'section[aria-labelledby="impact-heading"] .case-retro-grid .retro-card:nth-child(1) .retro-card-text':
        'Após o sucesso do piloto em 5 docas, o Next Hub &amp; Data Collector tornou-se a base operacional padrão na rede de distribuição da Mobly, escalando para mais de 400.000 dados avaliados.',
      'section[aria-labelledby="impact-heading"] .case-retro-grid .retro-card:nth-child(2) .case-box-heading':
        'IMPACTO CULTURAL',
      'section[aria-labelledby="impact-heading"] .case-retro-grid .retro-card:nth-child(2) .retro-card-text':
        'Estabeleceu uma cultura de design centrado no usuário dentro da divisão de engenharia logística &mdash; provando que a imersão em campo com operadores de armazém impacta diretamente os KPIs financeiros da cadeia de suprimentos.'
    },

    'thesus-health': {
      // Hero & Metadata
      '.breadcrumb-current':
        'THESUS HEALTH &mdash; Inovação em Saúde &amp; Monitoramento Domiciliar Integrado',
      '.case-tags-row .case-pill:nth-child(1)': 'SAÚDE',
      '.case-tags-row .case-pill:nth-child(2)': 'Monitoramento Remoto de Pacientes',
      '.case-tags-row .case-pill:nth-child(3)': 'Product Design',
      '.case-tags-row .case-pill:nth-child(4)': 'Material Design',
      '.case-tags-row .case-pill:nth-child(5)': '0&rarr;1',
      '.case-tags-row .case-pill:nth-child(6)': 'Multiplataforma',
      '.case-tags-row .case-pill:nth-child(7)': 'Design System',
      '#case-title':
        'THESUS HEALTH &mdash; INOVAÇÃO EM SAÚDE &amp; MONITORAMENTO DOMICILIAR INTEGRADO',
      '.case-main-subtitle':
        'Projetando um ecossistema integrado de monitoramento remoto de pacientes e dispensação de medicamentos em conformidade com a HIPAA, que melhora a adesão ao plano de cuidados por pacientes idosos e otimiza os fluxos clínicos para enfermeiros.',
      '.case-meta-item:nth-child(1) .case-meta-label': 'EMPRESA',
      '.case-meta-item:nth-child(1) .case-meta-value': 'Thesus Health (via Webera)',
      '.case-meta-item:nth-child(2) .case-meta-label': 'PAPEL',
      '.case-meta-item:nth-child(2) .case-meta-value':
        'Product Designer Sênior &amp; Product Manager',
      '.case-meta-item:nth-child(3) .case-meta-label': 'PERÍODO',
      '.case-meta-item:nth-child(3) .case-meta-value':
        '2023 &ndash; 2025 (MVP inicial entregue em 3 meses)',
      '.case-meta-item:nth-child(4) .case-meta-label': 'TIME',
      '.case-meta-item:nth-child(4) .case-meta-value':
        'Product Designer Sênior &amp; PM, UX Researcher, Engenheiro Líder e Trainee de Engenharia',
      '.case-meta-item:nth-child(5) .case-meta-label': 'PLATAFORMAS',
      '.case-meta-item:nth-child(5) .case-meta-value':
        'Aplicação Web, Dispositivo Médico Android',
      '.case-meta-item:nth-child(6) .case-meta-label': 'FERRAMENTAS',
      '.case-meta-item:nth-child(6) .case-meta-value': 'Figma, FigJam',

      // 30 Seconds Summary
      '.case-exec-summary .case-box-heading': 'RESUMO EM 30 SEGUNDOS',
      '.case-exec-col:nth-child(1) .case-exec-label': 'O GATILHO',
      '.case-exec-col:nth-child(1) .case-exec-text':
        'O rápido crescimento da população de idosos desassistidos nos EUA e no Canadá &mdash; agravado pelos custos proibitivos do home care tradicional e por um grande contingente de enfermeiros subempregados ou desempregados &mdash; criou uma necessidade urgente de mercado por uma solução escalável de cuidado remoto. Enquanto isso, o desenvolvimento havia começado a partir de wireframes conceituais de 2017&ndash;2023, sem roadmap unificado, escopo de MVP definido ou Design System.',
      '.case-exec-col:nth-child(2) .case-exec-label': 'A DOR',
      '.case-exec-col:nth-child(2) .case-exec-text':
        'As famílias tinham dificuldade para arcar com o cuidado domiciliar presencial tradicional, enquanto enfermeiros qualificados permaneciam desconectados de oportunidades remotas. Dentro do produto, enfermeiros enfrentavam alta sobrecarga cognitiva gerenciando de 15 a 30 medicamentos por paciente em telas fragmentadas e sem campos obrigatórios da HIPAA, enquanto pacientes de 80+ anos sofriam com forte ansiedade tecnológica em interfaces convencionais.',
      '.case-exec-col:nth-child(3) .case-exec-label': 'O OBJETIVO',
      '.case-exec-col:nth-child(3) .case-exec-text':
        'Entregar um ecossistema de cuidado remoto unificado, acessível e compatível com a HIPAA em um MVP de 3 meses &mdash; conectando enfermeiros a idosos em casa por meio de um painel clínico web (<strong>Nurse Station</strong>) e um tablet Android acessível (<strong>Patient Station</strong>) &mdash; para reduzir custos assistenciais, ampliar o alcance dos enfermeiros e garantir a adesão segura à medicação.',

      // Section 2: Context & My Role
      '#context-heading': 'CONTEXTO E MEU PAPEL',
      'section[aria-labelledby="context-heading"] .case-lead-paragraph':
        'Fundada na Virgínia em 2017 por Matthew Pugsley, a Thesus Health foi construída sobre anos de pesquisa fundamental com idosos e enfermeiros domiciliares liderada pela UX Researcher Olga Howard. Sua missão central é criar soluções tecnológicas seguras, acessíveis e confiáveis que melhorem a adesão ao plano de cuidados do paciente enquanto aliviam a sobrecarga operacional sistêmica dos provedores de saúde.',
      '.dual-ecosystem-copy .mobly-flow-title': 'O ECOSSISTEMA DUPLO',
      '.dual-ecosystem-copy .mobly-flow-subtitle':
        'A plataforma opera em dois pontos de contato interconectados',
      '.dual-ecosystem-copy .ecosystem-touchpoint:nth-of-type(2) .touchpoint-title':
        'Nurse Station (Aplicação Web):',
      '.dual-ecosystem-copy .ecosystem-touchpoint:nth-of-type(2) .touchpoint-desc':
        'Um painel profissional multiusuário de alta densidade para gestão de cuidados. Permite que enfermeiros e coordenadores monitorem sinais vitais em tempo real, gerenciem prescrições complexas com múltiplos horários, agendem acompanhamentos e realizem teleconsultas por vídeo.',
      '.dual-ecosystem-copy .ecosystem-touchpoint:nth-of-type(3) .touchpoint-title':
        'Patient Station (Dispositivo Médico Android):',
      '.dual-ecosystem-copy .ecosystem-touchpoint:nth-of-type(3) .touchpoint-desc':
        'Uma interface de tablet domiciliar dedicada e simplificada, integrada fisicamente a uma unidade automatizada de dispensação de comprimidos. Foi projetada especificamente para pacientes idosos (80+ anos) com baixo letramento digital e acuidade visual ou cognitiva reduzida.',
      '.case-dashed-brand-box .qual-card-label': 'MEU ESCOPO',
      '.case-dashed-brand-box .retro-card-text':
        'Ingressando no projeto em dezembro de 2023 via Webera, atuei na interseção entre estratégia de produto, viabilidade técnica e execução de UX/UI ponta a ponta. Minhas responsabilidades incluíram auditar anos de wireframes legados, estabelecer o escopo do MVP, construir design systems para ambas as plataformas, alinhar times multifuncionais de engenharia e clínica, e validar protótipos de alta fidelidade com enfermeiros e pacientes reais.',

      // Section 3: The Challenge
      '#challenge-heading': 'O DESAFIO',
      'section[aria-labelledby="challenge-heading"] .case-discovery-grid > div:nth-child(1) .case-box-heading':
        'BASE LEGADA FRAGMENTADA',
      'section[aria-labelledby="challenge-heading"] .case-discovery-grid > div:nth-child(1) .qual-card-text':
        'O desenvolvimento havia avançado historicamente usando wireframes conceituais criados esporadicamente entre 2017 e 2023. O projeto carecia de um roadmap de produto consolidado, componentes padronizados de design ou limites claros para um lançamento de MVP viável.',
      'section[aria-labelledby="challenge-heading"] .case-discovery-grid > div:nth-child(2) .case-box-heading':
        'AUSÊNCIA DE INFRAESTRUTURA DE DESIGN',
      'section[aria-labelledby="challenge-heading"] .case-discovery-grid > div:nth-child(2) .qual-card-text':
        'Não havia hierarquia visual definida, sistema de cores, padrão de acessibilidade ou arquitetura de componentes compartilhada entre os ambientes web e mobile, resultando em tentativas fragmentadas de implementação.',
      'section[aria-labelledby="challenge-heading"] > .case-container > .case-surface-box .case-box-heading':
        'RESTRIÇÕES CLÍNICAS E COGNITIVAS DE ALTO RISCO',
      'section[aria-labelledby="challenge-heading"] .challenge-stack .qual-inner-card:nth-child(1) .qual-card-label':
        'SOBRECARGA DOS ENFERMEIROS:',
      'section[aria-labelledby="challenge-heading"] .challenge-stack .qual-inner-card:nth-child(1) .qual-card-text':
        'Enfermeiros gerenciavam rotineiramente de 15 a 30 medicamentos distintos por paciente em horários variados. Alternar constantemente entre telas para registrar sinais vitais, rastrear adesão ou gerenciar agendas gerava fadiga cognitiva severa e aumentava o risco de erros por troca de contexto.',
      'section[aria-labelledby="challenge-heading"] .challenge-stack .qual-inner-card:nth-child(2) .qual-card-label':
        'ANSIEDADE TECNOLÓGICA EM IDOSOS:',
      'section[aria-labelledby="challenge-heading"] .challenge-stack .qual-inner-card:nth-child(2) .qual-card-text':
        'Os pacientes-alvo (80 anos ou mais) frequentemente apresentavam ansiedade digital, limitações visuais e dificuldades motoras. Interfaces web ou mobile convencionais os sobrecarregavam, gerando risco de não adesão ou erros acidentais de dosagem.',
      'section[aria-labelledby="challenge-heading"] .challenge-stack .qual-inner-card:nth-child(3) .qual-card-label':
        'LACUNAS REGULATÓRIAS:',
      'section[aria-labelledby="challenge-heading"] .challenge-stack .qual-inner-card:nth-child(3) .qual-card-text':
        'Os fluxos legados iniciais não contemplavam dados críticos e estruturas de auditoria exigidos pela HIPAA e pelos padrões de segurança clínica, introduzindo riscos de conformidade regulatória.',

      // Section 4: Discovery, Strategy & Product Alignment
      '#discovery-heading': 'DISCOVERY, ESTRATÉGIA E ALINHAMENTO DE PRODUTO',
      '.legacy-audit-copy .case-box-heading': 'AUDITORIA DE LEGADO E MAPEAMENTO MULTIPLATAFORMA',
      '.legacy-audit-copy .retro-card-text':
        'Iniciei a atuação conduzindo uma auditoria completa de todos os wireframes históricos e documentações das plataformas Nurse Station e Patient Station. Isso permitiu à nossa equipe construir mapas unificados de jornada do usuário antes de escrever código ou gerar novos layouts de UI.',
      'section[aria-labelledby="discovery-heading"] > .case-container > .case-surface-box:nth-of-type(2) .case-box-heading':
        'O FRAMEWORK DE ALINHAMENTO &ldquo;TRIPLE CHECK&rdquo;',
      'section[aria-labelledby="discovery-heading"] > .case-container > .case-surface-box:nth-of-type(2) .mobly-flow-header .retro-card-text':
        'Para garantir que as decisões de design atendessem aos requisitos técnicos e operacionais, implementei um processo contínuo de validação estruturado em três pilares:',
      'section[aria-labelledby="discovery-heading"] .case-exec-grid .qual-inner-card:nth-child(1) .process-card-title':
        '<span class="highlight-brand">01.</span> LÓGICA CLÍNICA E DE NEGÓCIO',
      'section[aria-labelledby="discovery-heading"] .case-exec-grid .qual-inner-card:nth-child(1) .qual-card-text':
        'Revisões regulares com a Enfermeira-Chefe e stakeholder Susan Ninuman para validar a precisão dos fluxos clínicos e a segurança regulatória.',
      'section[aria-labelledby="discovery-heading"] .case-exec-grid .qual-inner-card:nth-child(2) .process-card-title':
        '<span class="highlight-brand">02.</span> VIABILIDADE TÉCNICA',
      'section[aria-labelledby="discovery-heading"] .case-exec-grid .qual-inner-card:nth-child(2) .qual-card-text':
        'Alinhamento diário com o Engenheiro Líder Victor Pudo e o Trainee de Engenharia Vladimir Cardenas para garantir que os padrões de UI correspondessem às capacidades da API e permitissem implementação rápida.',
      'section[aria-labelledby="discovery-heading"] .case-exec-grid .qual-inner-card:nth-child(3) .process-card-title':
        '<span class="highlight-brand">03.</span> CONCEPÇÃO DE UX E ERGONOMIA',
      'section[aria-labelledby="discovery-heading"] .case-exec-grid .qual-inner-card:nth-child(3) .qual-card-text':
        'Prototipagem iterativa para converter requisitos validados em interfaces acessíveis de alta fidelidade.',
      '.effort-framework-intro .mobly-flow-title':
        'Framework de Priorização por Pontuação de Esforço',
      '.effort-framework-intro .retro-card-text':
        'Para resolver a falta de escopo funcional e lidar com dezenas de solicitações concorrentes de funcionalidades, criei e facilitei uma Matriz de Pontuação de Esforço entre stakeholders de Negócios, Design e Engenharia. As funcionalidades foram avaliadas de 1 a 5 em três métricas:',
      '.effort-metrics-list li:nth-child(1)':
        '<span class="highlight-brand">+</span> <strong>Valor de Negócio</strong> (Necessidade estratégica &amp; prioridade clínica)',
      '.effort-metrics-list li:nth-child(2)':
        '<span class="highlight-brand">+</span> <strong>Valor para o Usuário</strong> (Impacto direto na segurança do paciente/enfermeiro e velocidade da tarefa)',
      '.effort-metrics-list li:nth-child(3)':
        '<span class="highlight-brand">+</span> <strong>Esforço de Desenvolvimento</strong> (Complexidade técnica &amp; dependência de backend)',
      '.sequence-rules-box .case-box-heading': 'REGRAS DE SEQUENCIAMENTO',
      '.sequence-rules-box .case-pill': 'Handoff de Especificação',
      '.sequence-rules-box > .retro-card-text':
        'As funcionalidades foram agrupadas em níveis de lançamento governados por limites numéricos explícitos:',
      '.sequence-rules-box .formula-code-bar code':
        'Tier 1 (Limite do MVP) = Mínimo 7 pts Valor para o Usuário + Mínimo 7 pts Valor de Negócio + Máximo 15 pts Esforço de Desenvolvimento',
      '.sequence-rules-box .formula-note-bar':
        'Esse alinhamento estruturado permitiu que a equipe entregasse o MVP funcional em 3 meses (janeiro a março) e estabeleceu uma esteira previsível de Continuous Delivery para lançamentos da V2 e relatórios a investidores.',

      // Section 5: Design System & Accessibility Architecture
      '#design-system-heading': 'DESIGN SYSTEM E ARQUITETURA DE ACESSIBILIDADE',
      'section[aria-labelledby="design-system-heading"] .case-lead-paragraph':
        'Para maximizar a velocidade de engenharia mantendo alta qualidade visual, estabeleci design systems adaptados às stacks tecnológicas de cada plataforma:',
      'section[aria-labelledby="design-system-heading"] .case-discovery-grid > div:nth-child(1) .case-box-heading':
        'DESIGN SYSTEM DUPLO ORIENTADO À TECNOLOGIA',
      'section[aria-labelledby="design-system-heading"] .case-discovery-grid > div:nth-child(1) .responsibility-item:nth-child(1) p':
        '<strong>Nurse Station (Web - React / Shadcn UI):</strong><br>Construído com tabelas de dados de alta densidade, badges claros de status, modais modulares e formulários estruturados em múltiplas etapas.',
      'section[aria-labelledby="design-system-heading"] .case-discovery-grid > div:nth-child(1) .responsibility-item:nth-child(2) p':
        '<strong>Patient Station (Android - Material Design 3):</strong><br>Customizado para tablets médicos fixos de grande formato, priorizando amplas superfícies de toque, profundidade mínima de navegação e contraste visual elevado.',
      'section[aria-labelledby="design-system-heading"] .case-discovery-grid > div:nth-child(1) .responsibility-item:nth-child(3) p':
        '<strong>Fundações Visuais Compartilhadas:</strong><br>Escala tipográfica padronizada com Roboto, tokens semânticos explícitos de cores para alertas clínicos (normal, atenção, crítico, pendente) e diretrizes padronizadas de handoff para desenvolvedores.',
      'section[aria-labelledby="design-system-heading"] .case-discovery-grid > div:nth-child(2) .case-box-heading':
        'Acessibilidade em Tablet para Idosos (WCAG AAA)',
      '.accessibility-spec-table tbody tr:nth-child(1) th': 'LEGIBILIDADE DO TEXTO',
      '.accessibility-spec-table tbody tr:nth-child(1) td':
        'Mínimo 18px / Altura de Linha 1.6 / Alto Contraste',
      '.accessibility-spec-table tbody tr:nth-child(2) th': 'TAMANHO MÍNIMO DE TOQUE',
      '.accessibility-spec-table tbody tr:nth-child(2) td':
        '56 &times; 56px (Superando a base de 48px)',
      '.accessibility-spec-table tbody tr:nth-child(3) th': 'TAXAS DE CONTRASTE',
      '.accessibility-spec-table tbody tr:nth-child(3) td':
        '7:1+ em Todos os Botões e Rótulos Interativos',
      '.accessibility-spec-table tbody tr:nth-child(4) th': 'REFORÇO COGNITIVO DUPLO',
      '.accessibility-spec-table tbody tr:nth-child(4) td':
        'Todo ícone SEMPRE acompanhado por texto explícito em caixa alta',
      '.accessibility-spec-table tbody tr:nth-child(5) th': 'FEEDBACK ÁUDIO-HÁPTICO',
      '.accessibility-spec-table tbody tr:nth-child(5) td':
        'Sinal sonoro + aviso no hardware no momento da dispensação',
      'section[aria-labelledby="design-system-heading"] > .case-container > .case-surface-box .case-box-heading':
        'PALETA DE TOKENS SEMÂNTICOS',
      '.token-palette-grid .token-swatch-card:nth-child(1) .token-name': 'Primária',
      '.token-palette-grid .token-swatch-card:nth-child(2) .token-name': 'Secundária',
      '.token-palette-grid .token-swatch-card:nth-child(3) .token-name': 'Terciária',
      '.token-palette-grid .token-swatch-card:nth-child(4) .token-name': 'Superfície',
      '.token-palette-grid .token-swatch-card:nth-child(5) .token-name': 'Vermelho Emergência',
      '.token-palette-grid .token-swatch-card:nth-child(5) .token-hex':
        '#EF4444 &bull; Alerta SOS',
      '.token-palette-grid .token-swatch-card:nth-child(6) .token-name': 'Âmbar Atenção',
      '.token-palette-grid .token-swatch-card:nth-child(6) .token-hex':
        '#F59E0B &bull; Dose Atrasada',

      // Section 6 & 7: Nurse Station & Patient Station Carousels
      '#nurse-station-heading': 'NURSE STATION (APLICAÇÃO WEB)',
      'section[aria-labelledby="nurse-station-heading"] .challenge-stack .qual-inner-card:nth-child(1) .qual-card-label':
        'PROBLEMA',
      'section[aria-labelledby="nurse-station-heading"] .challenge-stack .qual-inner-card:nth-child(2) .qual-card-label':
        'SOLUÇÃO',
      'section[aria-labelledby="nurse-station-heading"] .challenge-stack .qual-inner-card:nth-child(3) .qual-card-label':
        'IMPACTO',

      '#patient-station-heading': 'PATIENT STATION (DISPOSITIVO MÉDICO ANDROID)',
      'section[aria-labelledby="patient-station-heading"] .challenge-stack .qual-inner-card:nth-child(1) .qual-card-label':
        'PROBLEMA',
      'section[aria-labelledby="patient-station-heading"] .challenge-stack .qual-inner-card:nth-child(2) .qual-card-label':
        'SOLUÇÃO',
      'section[aria-labelledby="patient-station-heading"] .challenge-stack .qual-inner-card:nth-child(3) .qual-card-label':
        'IMPACTO',

      // Section 8: Video 1
      '#prototype-video-heading': 'PROTÓTIPO FIGMA DO PATIENT STATION (SINAIS VITAIS)',

      // Section 9: Validation, Iteration & User Feedback
      '#validation-heading': 'VALIDAÇÃO, ITERAÇÃO E FEEDBACK DOS USUÁRIOS',
      'section[aria-labelledby="validation-heading"] .case-lead-paragraph':
        'Conduzimos sessões remotas de testes de usabilidade com enfermeiros domiciliares e pacientes idosos (80+), iterando fluxos críticos de comunicação, terminologia médica e cadastro progressivo.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table thead th:nth-child(1)':
        'ÁREA TESTADA',
      'section[aria-labelledby="validation-heading"] .case-kpi-table thead th:nth-child(2)':
        'OBSERVAÇÃO / ACHADO',
      'section[aria-labelledby="validation-heading"] .case-kpi-table thead th:nth-child(3)':
        'ITERAÇÃO DE DESIGN REALIZADA',
      'section[aria-labelledby="validation-heading"] .case-kpi-table thead th:nth-child(4)':
        'RESULTADO MEDIDO',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(1) th':
        'Discagem Direta da Enfermeira',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(1) td:nth-child(2)':
        'Enfermeiras gastavam tempo extra navegando por menus para ligar para a estação domiciliar do paciente.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(1) td:nth-child(3)':
        'Posicionamos um ícone persistente de chamada rápida diretamente no cabeçalho do Perfil do Paciente.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(1) td:nth-child(4)':
        'Redução de 60% no tempo de conclusão da tarefa.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(2) th':
        'Terminologia Médica',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(2) td:nth-child(2)':
        'Pacientes idosos demonstraram insegurança ao ler rótulos médicos complexos no tablet.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(2) td:nth-child(3)':
        'Substituímos o jargão técnico por linguagem simples e adicionamos textos auxiliares contextuais.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(2) td:nth-child(4)':
        '100% de compreensão nos grupos de teste com idosos.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(3) th':
        'Cadastro de Pacientes',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(3) td:nth-child(2)':
        'O formulário de onboarding em página única causava fadiga e altas taxas de desistência durante os testes.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(3) td:nth-child(3)':
        'Refatoramos o onboarding em um fluxo progressivo de 3 etapas com barra visual de progresso.',
      'section[aria-labelledby="validation-heading"] .case-kpi-table tbody tr:nth-child(3) td:nth-child(4)':
        'A taxa de conclusão subiu de 45% para 89%.',
      'section[aria-labelledby="validation-heading"] .case-retro-grid .retro-card:nth-child(1) .case-box-heading':
        'EVOLUÇÃO CONTÍNUA &amp; ROLLOUT',
      'section[aria-labelledby="validation-heading"] .case-retro-grid .retro-card:nth-child(1) .retro-card-text':
        'Após a entrega do MVP em 3 meses, estabelecemos uma esteira de evolução contínua (V2) integrando telemetria clínica, dispensação física automatizada e relatórios para investidores.',
      'section[aria-labelledby="validation-heading"] .case-retro-grid .retro-card:nth-child(2) .case-box-heading':
        'IMPACTO CULTURAL E DE PROCESSO',
      'section[aria-labelledby="validation-heading"] .case-retro-grid .retro-card:nth-child(2) .retro-card-text':
        'Estabeleceu um novo padrão interno na Thesus Health para descoberta clínica, validação pré-produção com idosos, design systems compartilhados e conformidade regulatória desde a concepção.',

      // Section 10: Technical Deep Dive
      '#technical-heading': 'APROFUNDAMENTO TÉCNICO &mdash; ALINHAMENTO DE API E CONFORMIDADE HIPAA',
      'section[aria-labelledby="technical-heading"] .case-lead-paragraph':
        'Durante os testes de usabilidade pós-MVP com 5 enfermeiras domiciliares, identificamos uma lacuna operacional crítica: embora a interface para cadastrar novas prescrições fosse fluida, ela omitia campos obrigatórios de documentação exigidos pelas normas da HIPAA.',
      'section[aria-labelledby="technical-heading"] .case-discovery-grid > div:nth-child(1) .case-box-heading':
        'AUDITORIA CONJUNTA DE DADOS E DESIGN',
      'section[aria-labelledby="technical-heading"] .case-discovery-grid > div:nth-child(1) > .retro-card-text':
        'Iniciei uma auditoria conjunta ao lado da equipe de engenharia para revisar as estruturas de dados em três frentes:',
      'section[aria-labelledby="technical-heading"] .case-discovery-grid > div:nth-child(1) .responsibility-item:nth-child(1) p':
        '<strong>Capacidades de Payload do Backend (endpoints da API REST)</strong>',
      'section[aria-labelledby="technical-heading"] .case-discovery-grid > div:nth-child(1) .responsibility-item:nth-child(2) p':
        '<strong>Requisitos Regulatórios da HIPAA (NPI do prescritor, limites de intervalo de reposição, alertas de armazenamento, logs de administração)</strong>',
      'section[aria-labelledby="technical-heading"] .case-discovery-grid > div:nth-child(1) .responsibility-item:nth-child(3) p':
        '<strong>Arquitetura de Inputs da Interface (UI)</strong>',
      'section[aria-labelledby="technical-heading"] .case-discovery-grid > div:nth-child(2) .case-box-heading':
        'RESOLUÇÃO E IMPACTO',
      'section[aria-labelledby="technical-heading"] .case-discovery-grid > div:nth-child(2) .retro-card-text':
        'Reestruturamos o mapeamento de dados do backend e atualizamos o design do formulário clínico para capturar todos os campos obrigatórios de conformidade &mdash; incluindo metadados do prescritor, notas de armazenamento e limites precisos de intervalo &mdash; sem adicionar poluição visual nem comprometer a velocidade de preenchimento pela equipe clínica.',

      // Section 11: Video 2
      '#hardware-video-heading': 'CONSTRUÇÃO DO HARDWARE PATIENT STATION'
    }
  };

  /* ==========================================================================
     3. Bilingual Carousel & Lab Modal Datasets
     ========================================================================== */
  const CAROUSEL_TRANSLATIONS = {
    moblyNextHub: {
      en: [
        'Operational Overview Dashboard',
        'Receiving & Reverse Logistics Management',
        'Classification, Triage & Quarantine (Queue View)',
        'Classification, Triage & Quarantine (Inspection Modal/Details)',
        'Real-Time Inventory Management',
        'User & Role Permissions Management (Active Collectors & Roster)',
        'User & Role Permissions Management (Collector Pairing & Module Access)'
      ],
      pt: [
        'Painel de Visão Geral Operacional',
        'Gestão de Recebimento e Logística Reversa',
        'Classificação, Triagem e Quarentena (Visão de Fila)',
        'Classificação, Triagem e Quarentena (Modal e Detalhes de Inspeção)',
        'Gestão de Estoque em Tempo Real',
        'Gestão de Usuários e Permissões (Coletores Ativos e Equipe)',
        'Gestão de Usuários e Permissões (Pareamento de Coletor e Acesso a Módulos)'
      ]
    },
    thesusDualEcosystem: {
      en: [
        'Patient Station (Android Medical Device) — Medication & Daily Schedule',
        'Nurse Station (Web Application) — Clinical Patient Management'
      ],
      pt: [
        'Patient Station (Dispositivo Médico Android) — Medicação e Agenda Diária',
        'Nurse Station (Aplicação Web) — Gestão Clínica de Pacientes'
      ]
    },
    thesusNurseStation: {
      en: [
        {
          title: 'CONTEXT-AWARE EVENT CREATION',
          problem:
            'Nurses needed to schedule follow-up appointments while evaluating a patient’s weekly calendar view. Switching to a separate scheduling page disrupted their workflow and led to context loss.',
          solution:
            'Designed an in-context modal overlay that allows nurses to create, edit, and assign calendar events directly within the active calendar interface.',
          impact:
            'Reduced event creation time by 79% and eliminated context-switching errors during internal usability testing.'
        },
        {
          title: 'STREAMLINED MEDICATION MANAGEMENT',
          problem:
            'Managing 15–30 medications per patient across separate tabs made it difficult for nurses to audit active vs. discontinued prescriptions and verify HIPAA-required prescriber details.',
          solution:
            'Consolidated scheduled, as-needed, and compliance logs into a unified high-density table with instant status filters and one-click prescription drawer auditing.',
          impact:
            'Cut prescription review and update time by 65% while ensuring 100% capture of mandatory clinical compliance fields.'
        },
        {
          title: 'SINGLE-SCREEN VITAL SIGN ENTRY',
          problem:
            'Logging blood pressure, heart rate, oxygen saturation, and weight previously required navigating through multiple nested forms during live patient calls.',
          solution:
            'Engineered a single-screen vital sign entry modal with automated threshold alerts and historical trend previews side-by-side.',
          impact:
            'Accelerated clinical documentation during remote check-ins and surfaced abnormal vital readings immediately.'
        }
      ],
      pt: [
        {
          title: 'CRIAÇÃO DE EVENTOS CONTEXTUALIZADA',
          problem:
            'As enfermeiras precisavam agendar consultas de acompanhamento enquanto avaliavam a visão semanal do calendário do paciente. Mudar para uma página de agendamento separada interrompia o fluxo de trabalho e causava perda de contexto.',
          solution:
            'Projetei um modal contextual que permite às enfermeiras criar, editar e atribuir eventos diretamente dentro da interface ativa do calendário.',
          impact:
            'Reduziu o tempo de criação de eventos em 79% e eliminou erros por troca de contexto durante os testes internos de usabilidade.'
        },
        {
          title: 'GESTÃO OTIMIZADA DE MEDICAMENTOS',
          problem:
            'Gerenciar de 15 a 30 medicamentos por paciente em abas separadas dificultava a auditoria entre prescrições ativas e descontinuadas, além da verificação de dados do prescritor exigidos pela HIPAA.',
          solution:
            'Consolidei medicamentos agendados, de uso conforme necessário (SOS) e logs de adesão em uma tabela unificada de alta densidade, com filtros instantâneos de status e auditoria em gaveta lateral com um clique.',
          impact:
            'Reduziu o tempo de revisão e atualização de prescrições em 65%, garantindo 100% de captura dos campos obrigatórios de conformidade clínica.'
        },
        {
          title: 'REGISTRO DE SINAIS VITAIS EM TELA ÚNICA',
          problem:
            'Registrar pressão arterial, frequência cardíaca, saturação de oxigênio e peso exigia anteriormente navegar por múltiplos formulários aninhados durante chamadas ao vivo com o paciente.',
          solution:
            'Projetei um modal de entrada de sinais vitais em tela única com alertas automáticos de limites clínicos e pré-visualização de tendências históricas lado a lado.',
          impact:
            'Acelerou a documentação clínica durante check-ins remotos e destacou leituras vitais anormais imediatamente.'
        }
      ]
    },
    thesusPatientStation: {
      en: [
        {
          title: 'UNIFIED PATIENT INFORMATION HUB',
          problem:
            'Caregivers and home nurses had to navigate several screens deep to locate critical emergency contacts or essential medical records on the patient device.',
          solution:
            'Created a unified, high-contrast dashboard displaying primary physician contacts, family emergency lines, allergy alerts, and a persistent red “In Case of Emergency” trigger. Integrated a HIPAA-compliant inline PDF reader for reviewing care documentation locally.',
          impact:
            'Dropped emergency info retrieval time from 30+ seconds to 5 seconds (83% faster) and decreased support queries regarding document retrieval by 90%.'
        },
        {
          title: 'HIGH-STAKES (AS-NEEDED) MEDICATION SAFETY',
          problem:
            'Elderly patients requesting PRN (“as-needed”) pain or anxiety medications risked accidental double-dosing when confused about cooldown intervals.',
          solution:
            'Designed a guided, high-contrast safety confirmation flow with explicit lockout countdown timers, visual pill verification, and hardware dispenser synchronization.',
          impact:
            'Eliminated accidental duplicate PRN requests during pilot testing and reduced senior medication anxiety.'
        },
        {
          title: 'GUIDED VITALS CHECK & REMOTE MONITORING',
          problem:
            'Seniors with low tech familiarity struggled to pair Bluetooth medical peripherals and complete multi-step daily vital sign measurements independently.',
          solution:
            'Created step-by-step illustrated prompts with oversized 56px+ “Take Vitals” touch targets, real-time reading feedback, and automatic sync to the Nurse Station.',
          impact:
            'Enabled 80+ year-old patients to complete daily blood pressure, weight, and pulse checks independently on the first attempt.'
        }
      ],
      pt: [
        {
          title: 'HUB UNIFICADO DE INFORMAÇÕES DO PACIENTE',
          problem:
            'Cuidadores e enfermeiros domiciliares precisavam navegar por várias camadas de tela para localizar contatos críticos de emergência ou prontuários médicos essenciais no dispositivo do paciente.',
          solution:
            'Criei um painel unificado de alto contraste exibindo contatos do médico principal, telefones de emergência da família, alertas de alergia e um botão vermelho persistente “Em Caso de Emergência”. Integrei um leitor de PDF inline compatível com a HIPAA para revisão local de documentos.',
          impact:
            'Reduziu o tempo de acesso a informações de emergência de mais de 30 segundos para 5 segundos (83% mais rápido) e diminuiu em 90% os chamados de suporte sobre localização de documentos.'
        },
        {
          title: 'SEGURANÇA EM MEDICAÇÃO DE ALTO RISCO (USO SOS)',
          problem:
            'Pacientes idosos solicitando medicamentos PRN (“conforme necessário”) para dor ou ansiedade corriam risco de superdosagem acidental ao se confundirem sobre os intervalos mínimos entre doses.',
          solution:
            'Projetei um fluxo guiado de confirmação de segurança em alto contraste, com cronômetros regressivos explícitos de bloqueio, verificação visual do comprimido e sincronização com o dispensador físico.',
          impact:
            'Eliminou solicitações duplicadas acidentais de medicamentos SOS durante os testes piloto e reduziu a ansiedade dos idosos.'
        },
        {
          title: 'AFERIÇÃO GUIADA DE SINAIS VITAIS E MONITORAMENTO REMOTO',
          problem:
            'Idosos com pouca familiaridade tecnológica tinham dificuldade para parear periféricos médicos Bluetooth e concluir medições diárias de sinais vitais de forma independente.',
          solution:
            'Criei instruções ilustradas passo a passo com botões ampliados (56px+) de “Medir Sinais Vitais”, feedback de leitura em tempo real e sincronização automática com o Nurse Station.',
          impact:
            'Permitiu que pacientes com mais de 80 anos realizassem aferições diárias de pressão arterial, peso e pulso de forma independente logo na primeira tentativa.'
        }
      ]
    }
  };

  const LAB_PROJECTS_I18N = {
    en: {
      noname: {
        title: 'NoName',
        tag: 'Music',
        description: [
          'Experimental web audio and music discovery project focused on minimalist playback controls, spatial sound visualization, and distraction-free listening.',
          'Designed and developed end-to-end as a personal sandbox for exploring interactive UI animations and native browser audio APIs.'
        ],
        role: 'Design \u2022 Development',
        partners: 'Personal Project',
        image: 'assets/images/NoName_Lab_modal.svg',
        websiteUrl: 'https://www.behance.net/luamfreitas'
      },
      sume: {
        title: 'Sumé',
        tag: 'Web App',
        description: [
          'Sumé is a modular personal management system designed to centralize daily routines, personal and business finances, asset maintenance, and pet healthcare in one dark-mode, mobile-first web app.',
          'Built end-to-end as a solo project\u2014from product discovery, business rules, and UI/UX design system to database modeling, authentication, and AI-assisted full-stack implementation using Next.js, Supabase, and Vercel.'
        ],
        role: 'Product Design \u00b7 Architecture \u00b7 Dev',
        partnersLabel: 'Partners',
        partners: 'Solo Project',
        image: 'assets/images/sume.jpg',
        imageAlt: 'Sumé — personal management system interface',
        websiteUrl: 'https://sume-bice.vercel.app/'
      },
      nutrina: {
        title: 'Nutrina',
        tag: 'Nutricion',
        description: [
          'Smart nutrition and meal-planning platform created to simplify personalized dietary tracking and connect patients with nutritionists.',
          'Crafted the visual identity, design system, and responsive web frontend in partnership with health and engineering collaborators.'
        ],
        role: 'Design \u2022 Development',
        partners: 'Partnership Project',
        image: 'assets/images/nutrina_lab_modal.svg',
        websiteUrl: 'https://www.behance.net/luamfreitas'
      },
      cats: {
        title: "Cat's Adventure",
        tag: 'Game',
        description: [
          'Retro-inspired 2D action-adventure game prototype combining pixel-art storytelling, custom HUD design, and lightweight web game mechanics.',
          'Built from concept art and level design through interactive frontend implementation.'
        ],
        role: 'Design \u2022 Development',
        partners: 'Personal Project',
        image: 'assets/images/cats adventure_modal.png',
        websiteUrl: 'https://www.behance.net/luamfreitas'
      }
    },
    pt: {
      noname: {
        title: 'NoName',
        tag: 'Música',
        description: [
          'Projeto experimental de áudio web e descoberta musical focado em controles minimalistas de reprodução, visualização espacial de som e escuta sem distrações.',
          'Projetado e desenvolvido ponta a ponta como um laboratório pessoal para explorar animações interativas de UI e APIs nativas de áudio do navegador.'
        ],
        role: 'Design \u2022 Desenvolvimento',
        partners: 'Projeto Pessoal',
        image: 'assets/images/NoName_Lab_modal.svg',
        websiteUrl: 'https://www.behance.net/luamfreitas'
      },
      sume: {
        title: 'Sumé',
        tag: 'Web App',
        description: [
          'O Sumé é um sistema modular de gestão pessoal criado para centralizar rotina diária (Kanban com ciclo automático), finanças pessoais e PJ (com importação determinística de extratos sem IA), gestão de ativos (veículos e imóvel) e prontuário de pets em uma única interface dark mode e mobile-first.',
          'Projeto idealizado e conduzido de ponta a ponta \u2014 da descoberta de produto, regras de negócio e design system (Figma/Google Stitch) até a modelagem de banco com RLS, autenticação e desenvolvimento assistido por IA com Next.js, Supabase e deploy na Vercel.'
        ],
        role: 'Product Design \u00b7 Arquitetura \u00b7 Desenvolvimento',
        partnersLabel: 'Participação',
        partners:
          'Projeto solo \u2014 responsável por 100% da concepção, UX/UI, identidade visual, especificação técnica e implementação via Antigravity.',
        image: 'assets/images/sume.jpg',
        imageAlt: 'Sumé — interface do sistema de gestão pessoal',
        websiteUrl: 'https://sume-bice.vercel.app/'
      },
      nutrina: {
        title: 'Nutrina',
        tag: 'Nutrição',
        description: [
          'Plataforma inteligente de nutrição e planejamento alimentar criada para simplificar o acompanhamento nutricional personalizado e conectar pacientes a nutricionistas.',
          'Desenvolvi a identidade visual, o Design System e o frontend web responsivo em parceria com colaboradores de saúde e engenharia.'
        ],
        role: 'Design \u2022 Desenvolvimento',
        partners: 'Projeto em Parceria',
        image: 'assets/images/nutrina_lab_modal.svg',
        websiteUrl: 'https://www.behance.net/luamfreitas'
      },
      cats: {
        title: "Cat's Adventure",
        tag: 'Jogo',
        description: [
          'Protótipo de jogo 2D de ação e aventura com inspiração retrô, combinando narrativa em pixel art, design de HUD customizado e mecânicas leves para web.',
          'Construído desde a arte conceitual e level design até a implementação interativa no frontend.'
        ],
        role: 'Design \u2022 Desenvolvimento',
        partners: 'Projeto Pessoal',
        image: 'assets/images/cats adventure_modal.png',
        websiteUrl: 'https://www.behance.net/luamfreitas'
      }
    }
  };

  /* ==========================================================================
     4. Helper Functions & Snapshot Management
     ========================================================================== */
  const getSavedLanguage = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') {
        return saved;
      }
    } catch {
      // Fallback if localStorage is blocked
    }
    return DEFAULT_LANG;
  };

  const saveLanguage = (lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  };

  const resolveResumeInfo = (lang, btnElement) => {
    const config = RESUME_FILES[lang] || RESUME_FILES.en;
    const basePath = (btnElement && btnElement.dataset.basePath) || '';
    return {
      url: `${basePath}${config.relativePath}`,
      suggestedName: config.suggestedName
    };
  };

  const detectCaseStudySlug = () => {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('dooz-ai')) return 'dooz-ai';
    if (path.includes('mobly-next-data-collector')) return 'mobly-next-data-collector';
    if (path.includes('thesus-health')) return 'thesus-health';

    const title = document.title.toLowerCase();
    if (title.includes('dooz')) return 'dooz-ai';
    if (title.includes('mobly')) return 'mobly-next-data-collector';
    if (title.includes('thesus')) return 'thesus-health';
    return null;
  };

  const ensureEnglishSnapshot = (el) => {
    if (el && typeof el.dataset.i18nEn === 'undefined') {
      el.dataset.i18nEn = el.innerHTML;
    }
  };

  const applyCaseStudyPageTranslations = (activeLang) => {
    const slug = detectCaseStudySlug();
    if (!slug || !CASE_STUDY_PAGE_TRANSLATIONS[slug]) return;

    const selectorMap = CASE_STUDY_PAGE_TRANSLATIONS[slug];
    const mainRoot = document.querySelector('main.case-study-main') || document;

    Object.entries(selectorMap).forEach(([selector, ptHtml]) => {
      const elements = mainRoot.querySelectorAll(selector);
      elements.forEach((el) => {
        ensureEnglishSnapshot(el);
        if (activeLang === 'pt') {
          el.innerHTML = ptHtml;
        } else if (typeof el.dataset.i18nEn !== 'undefined') {
          el.innerHTML = el.dataset.i18nEn;
        }
      });
    });

    // Sync Carousel Slide Data Attributes on Case Study Pages
    if (slug === 'mobly-next-data-collector') {
      const captions =
        CAROUSEL_TRANSLATIONS.moblyNextHub[activeLang] || CAROUSEL_TRANSLATIONS.moblyNextHub.en;
      const slides = document.querySelectorAll('#nexthub-carousel .carousel-slide');
      slides.forEach((slide, idx) => {
        if (captions[idx]) {
          slide.dataset.caption = captions[idx];
        }
      });
    }

    if (slug === 'thesus-health') {
      // 1. Dual Ecosystem 2-Slide Carousel
      const dualCaptions =
        CAROUSEL_TRANSLATIONS.thesusDualEcosystem[activeLang] ||
        CAROUSEL_TRANSLATIONS.thesusDualEcosystem.en;
      const dualSlides = document.querySelectorAll(
        'section[aria-labelledby="context-heading"] [data-carousel] .carousel-slide'
      );
      dualSlides.forEach((slide, idx) => {
        if (dualCaptions[idx]) {
          slide.dataset.caption = dualCaptions[idx];
        }
      });

      // 2. Nurse Station Feature Carousel
      const nurseData =
        CAROUSEL_TRANSLATIONS.thesusNurseStation[activeLang] ||
        CAROUSEL_TRANSLATIONS.thesusNurseStation.en;
      const nurseSlides = document.querySelectorAll(
        'section[aria-labelledby="nurse-station-heading"] .feature-slide'
      );
      nurseSlides.forEach((slide, idx) => {
        if (nurseData[idx]) {
          slide.dataset.title = nurseData[idx].title;
          slide.dataset.problem = nurseData[idx].problem;
          slide.dataset.solution = nurseData[idx].solution;
          slide.dataset.impact = nurseData[idx].impact;
        }
      });

      // 3. Patient Station Feature Carousel
      const patientData =
        CAROUSEL_TRANSLATIONS.thesusPatientStation[activeLang] ||
        CAROUSEL_TRANSLATIONS.thesusPatientStation.en;
      const patientSlides = document.querySelectorAll(
        'section[aria-labelledby="patient-station-heading"] .feature-slide'
      );
      patientSlides.forEach((slide, idx) => {
        if (patientData[idx]) {
          slide.dataset.title = patientData[idx].title;
          slide.dataset.problem = patientData[idx].problem;
          slide.dataset.solution = patientData[idx].solution;
          slide.dataset.impact = patientData[idx].impact;
        }
      });
    }
  };

  const applyTranslations = (lang) => {
    const activeLang = lang === 'pt' ? 'pt' : 'en';
    const dictionary = TRANSLATIONS[activeLang];

    // 1. Update <html lang="...">
    document.documentElement.setAttribute('lang', activeLang === 'pt' ? 'pt-BR' : 'en');
    document.documentElement.setAttribute('data-lang', activeLang);

    // 2. Translate text elements with [data-i18n] (with original English snapshot)
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      ensureEnglishSnapshot(el);
      const key = el.getAttribute('data-i18n');
      if (activeLang === 'en' && typeof el.dataset.i18nEn !== 'undefined') {
        el.innerHTML = el.dataset.i18nEn;
      } else if (key && Object.prototype.hasOwnProperty.call(dictionary, key)) {
        el.textContent = dictionary[key];
      }
    });

    // 3. Translate rich HTML elements with [data-i18n-html] (with original English snapshot)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      ensureEnglishSnapshot(el);
      const key = el.getAttribute('data-i18n-html');
      if (activeLang === 'en' && typeof el.dataset.i18nEn !== 'undefined') {
        el.innerHTML = el.dataset.i18nEn;
      } else if (key && Object.prototype.hasOwnProperty.call(dictionary, key)) {
        el.innerHTML = dictionary[key];
      }
    });

    // 3b. Translate localized attributes ([data-i18n-alt], [data-i18n-aria-label])
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key && Object.prototype.hasOwnProperty.call(dictionary, key)) {
        el.setAttribute('alt', dictionary[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (key && Object.prototype.hasOwnProperty.call(dictionary, key)) {
        el.setAttribute('aria-label', dictionary[key]);
      }
    });

    // 4. Apply Full Case Study Page Localization + Carousel Slide Attributes
    applyCaseStudyPageTranslations(activeLang);

    // 5. Sync custom sort dropdown label on Cases Directory if present
    const sortLabel = document.getElementById('cases-sort-label');
    const selectedSortOption = document.querySelector('.sort-option.is-selected[data-sort]');
    if (sortLabel && selectedSortOption) {
      const sortType = selectedSortOption.dataset.sort;
      sortLabel.textContent =
        sortType === 'oldest' ? dictionary['cases.sortOldest'] : dictionary['cases.sortNewest'];
    }

    // 6. Sync Flag Language Switcher UI (Show ONLY the active flag in trigger)
    document.querySelectorAll('.lang-switcher').forEach((switcher) => {
      const flagEn = switcher.querySelector('.lang-flag-current-en');
      const flagPt = switcher.querySelector('.lang-flag-current-pt');
      if (flagEn && flagPt) {
        const isEn = activeLang === 'en';
        flagEn.hidden = !isEn;
        flagEn.style.display = isEn ? 'inline-flex' : 'none';
        flagPt.hidden = isEn;
        flagPt.style.display = isEn ? 'none' : 'inline-flex';
      }

      switcher.querySelectorAll('.lang-option[data-lang]').forEach((opt) => {
        const isMatch = opt.dataset.lang === activeLang;
        opt.classList.toggle('is-selected', isMatch);
        opt.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
    });

    // 7. Sync Resume Button href & download attribute
    document.querySelectorAll('.btn-resume').forEach((btn) => {
      const { url, suggestedName } = resolveResumeInfo(activeLang, btn);
      btn.setAttribute('href', url);
      btn.setAttribute('download', suggestedName);
    });

    // 8. Dispatch custom event so interactive carousels & modals re-render active state
    window.dispatchEvent(
      new CustomEvent('portfolio:langchange', {
        detail: { lang: activeLang }
      })
    );
  };

  document.addEventListener('DOMContentLoaded', () => {
    let currentLang = getSavedLanguage();
    applyTranslations(currentLang);

    /* ========================================================================
       1. Language Switcher Dropdown Controller (.lang-switcher)
       ======================================================================== */
    const switchers = document.querySelectorAll('.lang-switcher');

    switchers.forEach((switcher) => {
      const toggleBtn = switcher.querySelector('.lang-switcher-toggle');
      const menu = switcher.querySelector('.lang-switcher-menu');
      const chevron = switcher.querySelector('.lang-chevron');
      const options = switcher.querySelectorAll('.lang-option[data-lang]');

      if (!toggleBtn || !menu) return;

      const setOpen = (isOpen) => {
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        menu.hidden = !isOpen;
        switcher.classList.toggle('is-open', isOpen);
        if (chevron) {
          chevron.textContent = isOpen ? 'expand_less' : 'expand_more';
        }
      };

      toggleBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        setOpen(!isExpanded);
      });

      options.forEach((option) => {
        const selectLanguage = () => {
          const targetLang = option.dataset.lang === 'pt' ? 'pt' : 'en';
          currentLang = targetLang;
          saveLanguage(targetLang);
          applyTranslations(targetLang);
          setOpen(false);
          toggleBtn.focus();
        };

        option.addEventListener('click', (event) => {
          event.stopPropagation();
          selectLanguage();
        });

        option.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            selectLanguage();
          }
        });
      });

      document.addEventListener('click', (event) => {
        if (!switcher.contains(event.target)) {
          setOpen(false);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
          setOpen(false);
          toggleBtn.focus();
        }
      });
    });

    /* ========================================================================
       2. "Save As" File Picker Download Handler for Resume PDFs (.btn-resume)
       ======================================================================== */
    const resumeButtons = document.querySelectorAll('.btn-resume');

    resumeButtons.forEach((btn) => {
      btn.addEventListener('click', async (event) => {
        event.preventDefault();

        const activeLang = getSavedLanguage();
        const { url, suggestedName } = resolveResumeInfo(activeLang, btn);

        // Attempt native File System Access API "Save As" dialog when available
        if (typeof window.showSaveFilePicker === 'function') {
          try {
            const response = await fetch(url);
            if (!response.ok) {
              throw new Error(`HTTP ${response.status}`);
            }
            const pdfBlob = await response.blob();

            const fileHandle = await window.showSaveFilePicker({
              suggestedName,
              types: [
                {
                  description: 'PDF Document',
                  accept: { 'application/pdf': ['.pdf'] }
                }
              ]
            });

            const writableStream = await fileHandle.createWritable();
            await writableStream.write(pdfBlob);
            await writableStream.close();
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') {
              return;
            }
          }
        }

        // Standard fallback download
        const tempAnchor = document.createElement('a');
        tempAnchor.href = url;
        tempAnchor.setAttribute('download', suggestedName);
        tempAnchor.style.display = 'none';
        document.body.appendChild(tempAnchor);
        tempAnchor.click();
        document.body.removeChild(tempAnchor);
      });
    });
  });

  // Expose helper for other modules (clipboard copy button, Lab modal, carousels)
  window.PortfolioI18n = {
    getLang: getSavedLanguage,
    t: (key) => {
      const lang = getSavedLanguage();
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
      return dict[key] || TRANSLATIONS.en[key] || key;
    },
    getLabProject: (projectId) => {
      const lang = getSavedLanguage();
      const projects = LAB_PROJECTS_I18N[lang] || LAB_PROJECTS_I18N.en;
      return projects[projectId] || LAB_PROJECTS_I18N.en[projectId] || null;
    }
  };
})();
