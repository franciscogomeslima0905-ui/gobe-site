// =============================================================
//  CARDÁPIO DA GOBÊ
//  Para alterar nome, descrição, preço ou foto, edite apenas este arquivo.
//  As fotos ficam em /public/images — basta substituir o arquivo
//  mantendo o mesmo nome (ou trocar o caminho em "imagem").
//  As fotos aparecem recortadas em círculo: use imagens quadradas,
//  de preferência 1000 × 1000 px, com o doce centralizado.
// =============================================================

export const CATEGORIAS = [
  {
    id: 'brownies',
    nome: 'Brownies',
    chamada: 'Casquinha crocante, interior macio e úmido.',
    produtos: [
      {
        id: 'brownie',
        nome: 'Brownie',
        preco: 10.0,
        imagem: '/images/brownie.jpg',
        destaque: 'O clássico',
        descricao:
          'Casquinha crocante, interior macio e úmido. O clássico que conquista na primeira mordida.',
      },
      {
        id: 'recheadissimo',
        nome: 'Recheadíssimo',
        preco: 13.9,
        imagem: '/images/recheadissimo.jpg',
        descricao: 'Brownie com uma camada generosa de recheio cremoso.',
        opcoes: 'Escolha o recheio: meio amargo, ao leite ou branco.',
      },
      {
        id: 'nutella',
        nome: 'Nutella',
        preco: 15.9,
        imagem: '/images/nutella.jpg',
        descricao: 'O nosso Recheadíssimo com Nutella de verdade.',
        opcoes: 'Também com doce de leite, pelo mesmo preço.',
      },
      {
        id: 'branco-kinder-bueno',
        nome: 'Branco & Kinder Bueno',
        preco: 15.9,
        imagem: '/images/branco-kinder-bueno.jpg',
        destaque: 'Especial da casa',
        descricao: 'Recheio de chocolate branco com um pedaço de Kinder Bueno por cima.',
      },
      {
        id: 'mini-brownies',
        nome: 'Mini brownies',
        preco: 10.0,
        // Sem foto ainda: aparece o selo GB. Quando tiver, salve como
        // /public/images/mini-brownies.jpg e troque null por '/images/mini-brownies.jpg'
        imagem: null,
        destaque: 'Novidade',
        descricao: 'Mini brownies para beliscar, dividir ou presentear.',
        opcoes: 'Sabores sortidos por R$ 10,00 ou escolha os sabores por + R$ 2,00.',
      },
    ],
  },
];
