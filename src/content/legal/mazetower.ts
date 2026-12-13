import { ROTAS } from '@/lib/routes';
import { definido } from '../blockers';
import { site } from '../site';
import type { LegalBlock, LegalDocument } from '../types';

const base = {
  produto: 'MazeTower',
  estado: 'preparacao',
  atualizacao: definido('13 de dezembro de 2026', 'Data da versão de trabalho.'),
} as const;

export const linksMazeTower = [
  { href: ROTAS.mazeTowerPrivacidade, rotulo: 'Política de Privacidade' },
  { href: ROTAS.mazeTowerSuporte, rotulo: 'Suporte' },
  { href: ROTAS.mazeTowerTermos, rotulo: 'Termos de Uso' },
  { href: ROTAS.mazeTowerExclusao, rotulo: 'Excluir dados' },
] as const;

function relacionados(rota: string) {
  return [
    { href: ROTAS.projetoMazeTower, rotulo: 'Sobre o MazeTower' },
    ...linksMazeTower.filter((link) => link.href !== rota),
  ];
}

function contato(assunto: string): LegalBlock {
  return { tipo: 'contato', rotulo: 'Contato da Blajeen Labs', email: site.emailEstudio, assunto: `MazeTower — ${assunto}` };
}

export const privacidadeMazeTower: LegalDocument = {
  ...base,
  rota: ROTAS.mazeTowerPrivacidade,
  kind: 'privacidade',
  titulo: 'Política de Privacidade do MazeTower',
  resumo: 'Informações sobre o tratamento de dados e como exercer seus direitos.',
  secoes: [
    {
      id: 'dados-do-jogo',
      titulo: 'Dados do jogo',
      blocos: [
        { tipo: 'paragrafo', texto: 'A coleta de dados, as permissões, os prestadores e os prazos de retenção da versão distribuída do MazeTower estão em revisão.' },
      ],
    },
    {
      id: 'contato-com-o-estudio',
      titulo: 'Quando você escreve ao estúdio',
      blocos: [
        { tipo: 'paragrafo', texto: 'Ao enviar um e-mail, a Blajeen Labs recebe seu endereço de e-mail e as informações que você incluir na mensagem. Esses dados são usados para responder e encaminhar sua solicitação.' },
      ],
    },
    {
      id: 'seus-direitos',
      titulo: 'Seus direitos',
      blocos: [
        { tipo: 'paragrafo', texto: 'Você pode pedir informações sobre o tratamento, acesso, correção ou exclusão de dados pessoais. Identifique o MazeTower e descreva o pedido no e-mail, sem enviar senhas ou dados de pagamento.' },
        contato('Privacidade'),
      ],
    },
  ],
  relacionados: [
    ...relacionados(ROTAS.mazeTowerPrivacidade),
    { href: ROTAS.privacidade, rotulo: 'Privacidade do site da Blajeen Labs' },
  ],
  metaTitulo: 'Privacidade do MazeTower — Blajeen Labs',
  metaDescricao: 'Política de privacidade do MazeTower e contato para solicitações sobre dados pessoais.',
};

export const suporteMazeTower: LegalDocument = {
  ...base,
  rota: ROTAS.mazeTowerSuporte,
  kind: 'suporte',
  titulo: 'Suporte do MazeTower',
  resumo: 'Ajuda com o jogo, compras e problemas técnicos.',
  secoes: [
    {
      id: 'ajuda',
      titulo: 'Como pedir ajuda',
      blocos: [
        { tipo: 'paragrafo', texto: 'Conte o que aconteceu e, se souber, informe o modelo do aparelho, a versão do sistema e a versão do jogo. Para dúvidas sobre uma compra, indique a loja usada e a data aproximada.' },
        contato('Suporte'),
      ],
    },
  ],
  relacionados: relacionados(ROTAS.mazeTowerSuporte),
  metaTitulo: 'Suporte do MazeTower — Blajeen Labs',
  metaDescricao: 'Canal de ajuda da Blajeen Labs para jogadores de MazeTower.',
};

export const termosMazeTower: LegalDocument = {
  ...base,
  rota: ROTAS.mazeTowerTermos,
  kind: 'termos',
  titulo: 'Termos de Uso do MazeTower',
  resumo: 'Condições gerais de uso do jogo.',
  secoes: [
    {
      id: 'uso',
      titulo: 'Uso do jogo',
      blocos: [
        { tipo: 'paragrafo', texto: 'MazeTower é um jogo de entretenimento da Blajeen Labs. Use o jogo de acordo com a legislação aplicável e os termos da plataforma pela qual você o obteve.' },
      ],
    },
    {
      id: 'compras',
      titulo: 'Compras pela loja',
      blocos: [
        { tipo: 'paragrafo', texto: 'As condições de pagamento, cancelamento e reembolso das compras feitas pela loja podem ser consultadas na plataforma que processou a compra. Seus direitos previstos em lei continuam válidos.' },
        contato('Termos de Uso'),
      ],
    },
  ],
  relacionados: relacionados(ROTAS.mazeTowerTermos),
  metaTitulo: 'Termos do MazeTower — Blajeen Labs',
  metaDescricao: 'Condições de uso e informações sobre compras no MazeTower.',
};

export const exclusaoMazeTower: LegalDocument = {
  ...base,
  rota: ROTAS.mazeTowerExclusao,
  kind: 'exclusao',
  titulo: 'Excluir dados do MazeTower',
  resumo: 'Canal para solicitar a exclusão de dados pessoais relacionados ao jogo.',
  secoes: [
    {
      id: 'solicitacao',
      titulo: 'Como solicitar a exclusão',
      blocos: [
        { tipo: 'paragrafo', texto: 'Escreva à Blajeen Labs pedindo a exclusão dos dados relacionados ao MazeTower. Informe a plataforma em que joga e quais dados deseja excluir. O estúdio pode pedir informações adicionais para identificar os dados e verificar a solicitação.' },
        contato('Exclusão de dados'),
      ],
    },
  ],
  relacionados: relacionados(ROTAS.mazeTowerExclusao),
  metaTitulo: 'Excluir dados do MazeTower — Blajeen Labs',
  metaDescricao: 'Como enviar uma solicitação de exclusão de dados pessoais do MazeTower.',
};
