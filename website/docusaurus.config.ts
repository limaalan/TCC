import type {Config} from '@docusaurus/types';
import type {Options, ThemeConfig} from '@docusaurus/preset-classic';
import {themes as prismThemes} from 'prism-react-renderer';

const config: Config = {
  title: 'Jump’n’Shoot',
  tagline: 'Uma arena vertical. Dois times. Muitas formas de jogar.',
  url: 'https://limaalan.github.io',
  baseUrl: '/TCC/',
  organizationName: 'limaalan',
  projectName: 'TCC',
  favicon: 'img/jumpnshoot-favicon.ico',
  onBrokenLinks: 'throw',
  markdown: {mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {defaultLocale: 'pt-BR', locales: ['pt-BR']},
  themes: ['@docusaurus/theme-mermaid'],
  plugins: ['./plugins/local-search.cjs'],
  presets: [['classic', {
    docs: {sidebarPath: './sidebars.ts', routeBasePath: '/', editUrl: 'https://github.com/limaalan/TCC/edit/doc-site/website/'},
    blog: false,
    theme: {customCss: ['./src/css/custom.css', './src/css/sidebar-icons.css']},
    sitemap: false,
  } satisfies Options]],
  themeConfig: {
    image: 'img/jumpnshoot-icon.png',
    metadata: [{name: 'twitter:card', content: 'summary'}],
    colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
    navbar: {
      title: 'Jump’n’Shoot', logo: {alt: '', src: 'img/jumpnshoot-icon.png'},
      items: [
        {type: 'docSidebar', sidebarId: 'manual', label: 'Manual do jogador', position: 'left'},
        {type: 'docSidebar', sidebarId: 'technical', label: 'Documentação técnica', position: 'left'},
        {href: 'https://github.com/limaalan/TCC', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {title: 'Jogo', items: [{label: 'Manual do jogador', to: '/manual/overview'}, {label: 'Downloads', href: 'https://github.com/limaalan/TCC/releases'}]},
        {title: 'Documentação', items: [{label: 'Documentação técnica', to: '/technical/overview'}, {label: 'Código-fonte', href: 'https://github.com/limaalan/TCC'}]},
        {title: 'Projeto', items: [{label: 'Créditos e recursos', to: '/technical/credits'}, {label: 'Vídeos de demonstração', href: 'https://www.youtube.com/watch?v=zsKubjGAzS4&list=PLZ1RAzIp2PqY'}]},
      ],
      copyright: 'Alan Lima Marques · Bacharelado em Ciência da Computação · UTFPR, Campo Mourão',
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula, additionalLanguages: ['powershell', 'bash', 'docker', 'python']},
    mermaid: {theme: {light: 'neutral', dark: 'dark'}},
  } satisfies ThemeConfig,
};
export default config;
