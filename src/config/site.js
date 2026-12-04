// =============================================================
//  CONFIGURAÇÕES GERAIS DA GOBÊ
//  Altere aqui o WhatsApp, o Instagram e os textos institucionais.
// =============================================================

export const SITE = {
  nome: 'GOBÊ',
  complemento: 'Confeitaria',
  assinatura: 'Gomes & Borges',

  // Número no formato internacional, só dígitos: 55 + DDD + número
  whatsapp: '5551994423535',
  whatsappExibicao: '(51) 99442-3535',

  // Deixe vazio ('') enquanto o Instagram não estiver definido.
  // Exemplo: 'https://www.instagram.com/seuperfil'
  instagram: 'https://www.instagram.com/gobe.sweets/',
  instagramUsuario: '@gobe.sweets',

  // Horário de atendimento e aviso de antecedência
  horario: '9h às 18h',
  // Usados para mostrar "Aberto agora" / "Fechado agora" (horário de Tramandaí - RS)
  horaAbertura: 9,
  horaFechamento: 18,
  fusoHorario: 'America/Sao_Paulo',
  antecedencia:
    'Não trabalhamos com pronta entrega: faça seu pedido com 1 dia de antecedência.',

  // Grupo de clientes no WhatsApp (novidades e promoções)
  grupoWhatsApp: 'https://chat.whatsapp.com/G8nwCp2SlG03Bc7DqZdCkn',

  // Área e taxa de entrega (aparece na seção "Como pedir")
  entrega: {
    cidades: 'Tramandaí e Imbé',
    bairros: 'Centro de Tramandaí, Centro de Imbé, Tiroleza, Zona Nova, Beira-Mar e Barra (de Tramandaí e de Imbé)',
    taxa: 'R$ 0,80 por km',
  },

  mensagemPadrao: 'Olá! Vim pelo site da GOBÊ e gostaria de fazer um pedido.',

  // Página de pedidos online (o pedido cai direto no sistema da GOBÊ)
  pedidoOnline: 'https://gobesistema.netlify.app/pedir',

  frase:
    'Confeitaria artesanal feita com dedicação, carinho e ingredientes selecionados.',
};

export const NAV = [
  { id: 'inicio', label: 'Início' },
  { id: 'como-pedir', label: 'Como pedir' },
  { id: 'cardapio', label: 'Nosso cardápio' },
  { id: 'fidelidade', label: 'Fidelidade' },
  { id: 'encomendas', label: 'Encomendas' },
  { id: 'sobre', label: 'Sobre nós' },
  { id: 'contato', label: 'Contato' },
];

// =============================================================
//  CARTÃO FIDELIDADE
// =============================================================
export const FIDELIDADE = {
  meta: 4, // quantas fatias para ganhar o prêmio
  premio: 'uma caixinha de mini brownies sabor sortido',
};

// =============================================================
//  ELOGIOS DE CLIENTES (mensagens reais recebidas no WhatsApp)
//  Para adicionar um novo, é só colocar outra linha entre aspas.
// =============================================================
export const ELOGIOS = [
  'Adoreii o brownie! 😋 Textura ótima e na medida certa. Dá pra perceber o carinho no preparo. Arrasaram! 👏🏻',
  'Maravilhoso, com certeza vou pedir mais vezes!',
  'Baaah, muito bom! Tem mais aí? Faz 4 pra mim 😄',
];
