// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const repositoryUrl = 'https://github.com/iscout-app/iscout-docs';
const editUrl = `${repositoryUrl}/tree/main/`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'iScout',
  tagline: 'Documentação do sistema de análise de desempenho no futebol',
  url: 'https://iscout-app.github.io',
  baseUrl: '/iscout-docs/',
  organizationName: 'iscout-app',
  projectName: 'iscout-docs',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  future: {
    v4: true,
    faster: {swcHtmlMinimizer: false},
  },
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */ ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl,
        },
        blog: {
          blogTitle: 'Novidades',
          blogDescription: 'Atualizações da documentação do iScout',
          showReadingTime: true,
          editUrl,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */ ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'iScout',
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'documentation',
            label: 'Documentação',
            position: 'left',
          },
          {to: '/blog', label: 'Novidades', position: 'left'},
          {to: '/sobre', label: 'Sobre', position: 'left'},
          {href: repositoryUrl, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Visão geral', to: '/docs/intro'},
              {label: 'Guia do usuário', to: '/docs/guia-do-usuario'},
              {label: 'Arquitetura', to: '/docs/arquitetura'},
            ],
          },
          {
            title: 'Código do iScout',
            items: [
              {label: 'Frontend', href: 'https://github.com/iscout-app/proint-web'},
              {label: 'API', href: 'https://github.com/iscout-app/proint-api'},
            ],
          },
        ],
        copyright: 'Atividade Docs as Code · IFAL Campus Maceió · Feito com Docusaurus',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
