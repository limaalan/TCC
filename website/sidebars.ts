import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  manual: [
    'manual/overview',
    {type: 'category', label: 'Primeiros passos', className: 'sidebar-book', collapsed: false, items: ['manual/install', 'manual/controls', 'manual/interface']},
    {type: 'category', label: 'Mecânicas', className: 'sidebar-gamepad', collapsed: false, items: ['manual/movement', 'manual/weapons', 'manual/resources']},
    {type: 'doc', id: 'manual/tdm', className: 'sidebar-gamepad'},
    {type: 'doc', id: 'manual/highrise', className: 'sidebar-map'},
  ],
  technical: [
    'technical/overview',
    {type: 'category', label: 'Arquitetura', className: 'sidebar-network', collapsed: false, items: ['technical/architecture', 'technical/foundations', 'technical/match-flow']},
    {type: 'category', label: 'Comunicação em rede', className: 'sidebar-radio', collapsed: false, items: ['technical/network', 'technical/movement-flow', 'technical/interpolation', 'technical/shot-flow', 'technical/lag-compensation']},
    {type: 'category', label: 'Sistemas de jogo', className: 'sidebar-gamepad', items: ['technical/player', 'technical/combat', 'technical/resources', 'technical/modes', 'technical/maps']},
    {type: 'category', label: 'Produção audiovisual', className: 'sidebar-palette', items: ['technical/art', 'technical/presentation', 'technical/audio']},
    {type: 'category', label: 'Desenvolvimento e manutenção', className: 'sidebar-wrench', items: ['technical/environment', 'technical/reference/configuration', 'technical/contributing', 'technical/testing']},
    {type: 'category', label: 'Distribuição e hospedagem', className: 'sidebar-server', items: ['technical/server-run', 'technical/reference/build', 'technical/reference/publishing', 'technical/reference/metrics']},
    {type: 'doc', id: 'technical/limitations', className: 'sidebar-alert'},
    {type: 'doc', id: 'technical/credits', className: 'sidebar-copyright'},
  ],
};
export default sidebars;
