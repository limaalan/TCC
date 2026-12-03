import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  manual: [
    'manual/overview',
    {type: 'category', label: 'Primeiros passos', collapsed: false, items: ['manual/install', 'manual/join', 'manual/controls', 'manual/interface']},
    {type: 'category', label: 'Mecânicas', collapsed: false, items: ['manual/movement', 'manual/weapons', 'manual/resources']},
    {type: 'category', label: 'Modos de jogo', items: ['manual/tdm', 'manual/koth']},
    {type: 'category', label: 'Mapas', items: ['manual/highrise']},
  ],
  technical: [
    'technical/overview',
    {type: 'category', label: '1. Conceitos e arquitetura', collapsed: false, items: ['technical/foundations', 'technical/environment', 'technical/match-flow', 'technical/architecture']},
    {type: 'category', label: '2. Comunicação em rede', collapsed: false, items: ['technical/movement-flow', 'technical/network', 'technical/interpolation', 'technical/shot-flow', 'technical/lag-compensation']},
    {type: 'category', label: 'Sistemas de jogo', items: ['technical/systems', 'technical/player', 'technical/combat', 'technical/resources', 'technical/maps']},
    {type: 'category', label: 'Produção audiovisual', items: ['technical/art', 'technical/audio']},
    {type: 'category', label: 'Servidor e distribuição', items: ['technical/server-run', 'technical/infrastructure', 'technical/experiments']},
    {type: 'category', label: 'Manutenção e contribuição', items: ['technical/contributing', 'technical/limitations', 'technical/credits']},
    {type: 'category', label: 'Referência operacional', items: ['technical/reference/architecture', 'technical/reference/build', 'technical/reference/configuration', 'technical/reference/publishing', 'technical/reference/maintenance', 'technical/reference/metrics']},
  ],
};
export default sidebars;
