"use client";

import { createContext } from "react";
import { ProjectModel } from "../models/projectModel";

type ProjectsContextType = {
  projects: ProjectModel[];
};

export const projectsData: ProjectModel[] = [
  {
    title: "The Blog",
    cardDescription:
      "Plataforma de blog full-stack com autenticação, painel administrativo e gerenciamento de posts e imagens. Front-end em Next.js e API em NestJS com PostgreSQL, publicados na Vercel e no Render.",
    projectShortDescription: [
      "The Blog é uma aplicação full-stack em que o público lê posts escritos em Markdown e os usuários cadastrados criam e gerenciam o próprio conteúdo. Cada autor tem uma área própria para escrever e editar posts (com rascunho, publicação e imagem de capa), atualizar o perfil e manter uma galeria de imagens. O conteúdo é renderizado com sanitização, para evitar a injeção de código malicioso nos textos.",
      "Além da área do autor, o projeto tem um painel administrativo completo. Administradores consultam e filtram usuários, posts, imagens e logs de atividade, com paginação. Eles também podem bloquear contas, alterar permissões, arquivar e restaurar conteúdo e encerrar sessões de outros usuários. As ações sensíveis exigem confirmação de senha e uma justificativa, e as ações relevantes ficam registradas em um log de auditoria consultável.",
      "O front-end foi feito com Next.js (App Router e Server Actions) e se comunica com uma API REST em NestJS, que usa PostgreSQL com TypeORM. A autenticação é feita com JWT guardado em cookie seguro, com controle de acesso por perfis, e a API conta com camadas de proteção como rate limiting, CORS restrito e validação de dados. No upload, as imagens têm o tipo real validado, são redimensionadas e convertidas para WebP antes de serem enviadas ao Cloudinary. O front-end está hospedado na Vercel, a API no Render e o banco de dados no Neon.",
    ],
    projectDescription: [
      "The Blog combina leitura pública de artigos em Markdown com ferramentas para autores e um painel administrativo. Autores criam e editam posts, gerenciam o perfil e organizam imagens; administradores cuidam de usuários, conteúdo e registros de atividade.",
      "O front-end em Next.js se conecta a uma API REST em NestJS e a um banco PostgreSQL hospedado no Neon, acessado com TypeORM. A aplicação usa autenticação JWT e controle de acesso por perfil. As imagens são processadas e armazenadas no Cloudinary; o front-end está na Vercel e a API no Render.",
    ],
    techUsed: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "Zod",
      "React Markdown",
      "remark-gfm",
      "rehype-sanitize",
      "sanitize-html",
      "@uiw/react-md-editor",
      "Lucide React",
      "React Toastify",
      "React IMask",
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "Passport",
      "bcryptjs",
      "class-validator",
      "class-transformer",
      "Helmet",
      "@nestjs/throttler",
      "CORS",
      "cookie-parser",
      "Multer",
      "Sharp",
      "file-type",
      "Cloudinary",
    ],
    projectSource: "Curso Udemy",
    projectType: "Projeto",
    imagesCarousel: {
      desktop: [
        {
          src: "/images/projects-images/blog/desktop/01-home.png",
          alt: "Página inicial do blog com a lista de artigos publicados",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/blog/desktop/03-login.png",
          alt: "Tela de login do blog",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/04-criar-conta.png",
          alt: "Formulário para criar uma conta no blog",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/05-post.png",
          alt: "Página de um post do blog",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/06-post-conteudo.png",
          alt: "Conteúdo de um artigo renderizado em Markdown",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/07-home-menu-logado.png",
          alt: "Página inicial do blog com menu de usuário autenticado",
          imagePosition: "right",
        },
        {
          src: "/images/projects-images/blog/desktop/08-meu-perfil.png",
          alt: "Página de perfil do usuário",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/blog/desktop/09-autor-posts.png",
          alt: "Área do autor com a lista dos próprios posts",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/10-autor-novo-post.png",
          alt: "Área do autor com formulário para criar um post",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/blog/desktop/11-autor-galeria-modal.png",
          alt: "Modal da galeria de imagens do autor",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/13-autor-galeria.png",
          alt: "Galeria de imagens do autor",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/14-admin-usuarios.png",
          alt: "Painel administrativo com a lista de usuários",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/blog/desktop/15-admin-usuario-ficha.png",
          alt: "Painel administrativo com detalhes de um usuário",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/blog/desktop/17-admin-posts.png",
          alt: "Painel administrativo com a lista de posts",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/18-admin-post-detalhe.png",
          alt: "Painel administrativo com detalhes de um post",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/blog/desktop/19-admin-imagens.png",
          alt: "Painel administrativo com a lista de imagens",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/blog/desktop/20-admin-imagem-detalhe.png",
          alt: "Painel administrativo com detalhes de uma imagem",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/21-admin-logs.png",
          alt: "Painel administrativo com os logs de atividade",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/desktop/22-admin-log-detalhe.png",
          alt: "Painel administrativo com detalhes de um log de atividade",
          imagePosition: "left",
        },
      ],
      mobile: [
        {
          src: "/images/projects-images/blog/mobile/01-home.png",
          alt: "Versão mobile da página inicial do blog com a lista de artigos",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/03-login.png",
          alt: "Versão mobile da tela de login do blog",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/04-criar-conta.png",
          alt: "Versão mobile do formulário para criar uma conta",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/05-post.png",
          alt: "Versão mobile da página de um post",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/06-post-conteudo.png",
          alt: "Versão mobile do conteúdo de um artigo em Markdown",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/07-home-menu-logado.png",
          alt: "Versão mobile da página inicial com menu de usuário autenticado",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/08-meu-perfil.png",
          alt: "Versão mobile da página de perfil do usuário",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/09-autor-posts.png",
          alt: "Versão mobile da lista de posts do autor",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/10-autor-novo-post.png",
          alt: "Versão mobile do formulário para criar um post",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/11-autor-galeria-modal.png",
          alt: "Versão mobile do modal da galeria de imagens",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/14-admin-usuarios.png",
          alt: "Versão mobile da lista administrativa de usuários",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/15-admin-usuario-ficha.png",
          alt: "Versão mobile dos detalhes administrativos de um usuário",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/17-admin-posts.png",
          alt: "Versão mobile da lista administrativa de posts",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/18-admin-post-detalhe.png",
          alt: "Versão mobile dos detalhes administrativos de um post",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/19-admin-imagens.png",
          alt: "Versão mobile da lista administrativa de imagens",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/20-admin-imagem-detalhe.png",
          alt: "Versão mobile dos detalhes administrativos de uma imagem",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/21-admin-logs.png",
          alt: "Versão mobile dos logs de atividade administrativa",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/blog/mobile/22-admin-log-detalhe.png",
          alt: "Versão mobile dos detalhes de um log de atividade",
          imagePosition: "top",
        },
      ],
    },
    gitRepositoryLink: "https://github.com/PhilippeDi4s/blog-next-react",
    detailsLink: "/projects/theBlog",
    liveDemoLink: "https://blog.diasphilippe.dev.br/",
  },
  {
    title: "Chronos Pomodoro",
    cardDescription:
      "Aplicação SPA de cronômetro Pomodoro feita com React e Vite, com ciclos de foco/descanso, histórico de tarefas, temas personalizáveis, notificações com React Toastify e contagem precisa via Web Worker.",
    projectShortDescription: [
      "Aplicação web SPA de produtividade baseada na técnica Pomodoro. O usuário pode configurar os tempos de foco e descanso, registrar a tarefa atual e acompanhar o histórico dos ciclos realizados. O cronômetro roda em segundo plano com Web Worker, mantendo a contagem correta mesmo com a aba minimizada.",
      "O projeto utiliza React, Context API e useReducer para gerenciamento global de estado, React Router DOM para navegação entre páginas e React Toastify para notificações visuais. Os dados são salvos no Local Storage e a interface permite personalização de temas para melhorar a experiência do usuário.",
    ],
    projectDescription: [
      "Aplicação Pomodoro em que o usuário configura os períodos de foco e descanso, acompanha a tarefa atual e consulta o histórico de ciclos. Um Web Worker mantém o cronômetro preciso mesmo com a aba em segundo plano.",
      "Feito com React, o projeto usa Context API e useReducer para gerenciar o estado, React Router DOM para navegação e React Toastify para notificações. As tarefas ficam salvas no Local Storage e a interface oferece temas personalizáveis.",
    ],
    techUsed: [
      "Vite",
      "React",
      "Context Api",
      "Worker JS",
      "TypeScript",
      "JavaScript",
    ],
    projectSource: "Curso Udemy",
    projectType: "Projeto",
    imagesCarousel: {
      desktop: [
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-1_md.png",
          alt: "Tela inicial do Chronos Pomodoro com cronômetro zerado e controles de navegação",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-2_md.png",
          alt: "Chronos Pomodoro com tema claro mostrando cronômetro zerado",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-3_md.png",
          alt: "Chronos Pomodoro com tarefa ativa mostrando contador de ciclos completados",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-4_md.png",
          alt: "Página do histórico de tarefas do Chronos Pomodoro",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-5_md.png",
          alt: "Modal de confirmação para deletar histórico de tarefas no Chronos Pomodoro",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-6_md.png",
          alt: "Página de configurações do Chronos Pomodoro para ajustar tempos",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-7_md.png",
          alt: "Página de informações sobre o Chronos Pomodoro",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/chronos_pomodoro/chronos_pomodoro-8_md.png",
          alt: "Chronos Pomodoro em tema claro com interface adaptada",
          imagePosition: "top",
        },
      ],
    },
    gitRepositoryLink: "https://github.com/PhilippeDi4s/chronos-pomodoro",
    detailsLink: "/projects/chronosPomodoro",
    liveDemoLink: "https://chronos.diasphilippe.dev.br/",
  },
  {
    title: "Menu com Carrinho",
    cardDescription:
      "Projeto de menu interativo com carrinho funcional, permitindo adicionar, remover e ajustar itens, confirmar pedidos via modal e navegar em uma interface responsiva e acessível.",
    projectShortDescription: [
      "Menu interativo desenvolvido com JavaScript, utilizando fetch() para consumir dados de um JSON local e manipulação do DOM para gerar dinamicamente os itens do menu. O projeto conta com carrinho funcional, controle de quantidades, atualização automática de valores e modal de confirmação, mantendo um layout adaptável e uma navegação clara em diferentes tamanhos de tela.",
    ],
    projectDescription: [
      "Menu de sobremesas feito com HTML, CSS e JavaScript. Os produtos vêm de um arquivo JSON local e são exibidos dinamicamente com nome, categoria, preço e imagem.",
      "O carrinho permite adicionar e remover produtos, alterar quantidades e acompanhar o total atualizado. Um modal confirma o pedido, e a interface responsiva inclui estados de foco para facilitar a navegação.",
    ],
    techUsed: ["HTML", "CSS", "JavaScript", "JSON"],
    projectSource: "FrontEndMentor",
    projectType: "Desafio",
    imagesCarousel: {
      desktop: [
        {
          src: "/images/projects-images/menu_cart/menu_cart-1.png",
          alt: "Menu de sobremesas com lista de produtos, imagens, preços e carrinho de compras com itens adicionados",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/menu_cart/menu_cart-2.png",
          alt: "Modal de confirmação de pedido mostrando resumo dos itens, total e botão para iniciar novo pedido",
          imagePosition: "bottom",
        },
        {
          src: "/images/projects-images/menu_cart/menu_cart-3.png",
          alt: "Menu completo de sobremesas com vários produtos, controles de quantidade e opções de adicionar ao carrinho",
          imagePosition: "right",
        },
      ],

      mobile: [
        {
          src: "/images/projects-images/menu_cart/menu_cart_sm-1.png",
          alt: "Versão mobile do menu de sobremesas com lista de produtos",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/menu_cart/menu_cart_sm-2.png",
          alt: "Versão mobile do modal de confirmação de pedido com resumo dos itens",
          imagePosition: "bottom",
        },
        {
          src: "/images/projects-images/menu_cart/menu_cart_sm-3.png",
          alt: "Versão mobile do menu com controles de quantidade e adicionar ao carrinho",
          imagePosition: "right",
        },
        {
          src: "/images/projects-images/menu_cart/menu_cart_sm-4.png",
          alt: "Versão mobile mostrando carrinho com itens e resumo do pedido",
          imagePosition: "bottom",
        },
      ],
    },
    gitRepositoryLink: "https://github.com/PhilippeDi4s/product-list-with-cart",
    detailsLink: "/projects/menuCarrinho",
    liveDemoLink: "https://desserts-shop.diasphilippe.dev.br/",
  },
  {
    title: "Gerador de Ticket",
    cardDescription:
      "Gerador de ingressos para conferência com formulário acessível e responsivo, incluindo validações de campos, suporte a navegação por teclado, feedback para leitores de tela e geração do ingresso após o envio bem-sucedido.",
    projectShortDescription: [
      "Gerador de ingressos com formulário validado em JavaScript, incluindo upload e preview de avatar, persistência de dados com localStorage e geração dinâmica do ticket por meio da manipulação do DOM, em uma interface responsiva e acessível.",
    ],
    projectDescription: [
      "Gerador de ingressos para conferência feito com HTML, CSS e JavaScript. O formulário valida os dados em tempo real e permite enviar uma foto de perfil com prévia antes da criação do ticket.",
      "Após o envio, os dados ficam salvos no Local Storage e o ingresso é criado dinamicamente. A interface é responsiva e acessível, com navegação por teclado e mensagens compatíveis com leitores de tela.",
    ],
    techUsed: ["HTML", "CSS", "JavaScript"],
    projectSource: "FrontEnd Mentor",
    projectType: "Desafio",
    imagesCarousel: {
      desktop: [
        {
          src: "/images/projects-images/ticket_generator/ticket_generator-1.png",
          alt: "Formulário de registro para Coding Conf 2025 com seções de upload de avatar, nome completo e email",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/ticket_generator/ticket_generator-2.png",
          alt: "Formulário de registro continuado mostrando informações de upload de avatar e campo de email",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/ticket_generator/ticket_generator-3.png",
          alt: "Gerador de ticket com formulário preenchido e validações exibidas",
          imagePosition: "top",
        },
      ],

      mobile: [
        {
          src: "/images/projects-images/ticket_generator/ticket_generator_sm-1.png",
          alt: "Versão mobile do formulário de registro para Coding Conf 2025",
          imagePosition: "top",
        },
        {
          src: "/images/projects-images/ticket_generator/ticket_generator_sm-2.png",
          alt: "Versão mobile do gerador de ticket com campos de upload e informações",
          imagePosition: "bottom",
        },
        {
          src: "/images/projects-images/ticket_generator/ticket_generator_sm-3.png",
          alt: "Versão mobile do formulário com validações ativas",
          imagePosition: "top",
        },
      ],
    },
    gitRepositoryLink:
      "https://github.com/PhilippeDi4s/conference-ticket-generator",
    detailsLink: "/projects/geradorTicket",
    liveDemoLink: "https://conference-ticket.diasphilippe.dev.br/",
  },
  {
    title: "Dashboard Interativo",
    cardDescription:
      "Dashboard interativo desenvolvido em Python a partir de dados tratados, com foco em análise de dados, visualização clara e layout responsivo.",
    projectShortDescription: [
      "Dashboard interativo desenvolvido em Python, com uso de Pandas para análise de dados e Streamlit para criação de uma interface responsiva, incluindo filtros dinâmicos, KPIs e gráficos interativos que facilitam a exploração dos dados salariais na área de dados.",
    ],
    projectDescription: [
      "Dashboard de salários na área de dados desenvolvido em Python. Com Pandas, os dados são carregados, tratados e filtrados; a interface em Streamlit permite explorar resultados por ano, senioridade, tipo de contrato e porte da empresa.",
      "A aplicação reúne indicadores como médias salariais e cargos mais frequentes, além de gráficos interativos feitos com Plotly sobre distribuição, trabalho remoto e salários por país. O layout responsivo facilita a comparação dos resultados.",
    ],
    techUsed: ["Python", "Pandas", "Streamlit", "Plotly"],
    projectSource: "Alura",
    projectType: "Projeto",
    imagesCarousel: {
      desktop: [
        {
          src: "/images/projects-images/dashboard_python/dashboard_python-1.png",
          alt: "Dashboard com KPIs e filtros de análise salarial",
          imagePosition: "left",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python-2.png",
          alt: "Gráfico de ranking de cargos mais frequentes",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python-3.png",
          alt: "Distribuição salarial por faixa de valores",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python-4.png",
          alt: "Proporção de trabalho remoto versus presencial",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python-5.png",
          alt: "Mapa de salários por país na área de dados",
          imagePosition: "center",
        },
      ],

      mobile: [
        {
          src: "/images/projects-images/dashboard_python/dashboard_python_sm-1.png",
          alt: "Dashboard mobile com KPIs e filtros",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python_sm-2.png",
          alt: "Gráfico mobile de ranking de cargos",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python_sm-3.png",
          alt: "Gráfico mobile de distribuição salarial",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python_sm-4.png",
          alt: "Gráfico mobile de trabalho remoto",
          imagePosition: "center",
        },
        {
          src: "/images/projects-images/dashboard_python/dashboard_python_sm-5.png",
          alt: "Mapa mobile de salários por país",
          imagePosition: "center",
        },
      ],
    },
    gitRepositoryLink: "https://github.com/PhilippeDi4s/dashboard_interativo",
    detailsLink: "/projects/dashboardInterativo",
    liveDemoLink: "https://dashboardinterativo-2025.streamlit.app/",
  },
];

export const ProjectsContext = createContext<ProjectsContextType | null>(null);
