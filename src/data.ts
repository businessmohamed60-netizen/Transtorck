export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Product {
  ref: string;
  name: string;
  category: string;
  manufacturer: string;
  boxCode: string;
  boxType: string;
  vehicle: string;
  price: string;
  availability: 'En stock' | 'Sur demande';
  description: string;
}

export const categories: Category[] = [
  {
    slug: 'kits-reparation',
    name: 'Kits de réparation',
    description: 'Kits complets de réfection pour boîtes automatiques.',
  },
  {
    slug: 'embrayages',
    name: 'Embrayages',
    description: 'Disques, cloches et passages de pistons haute qualité.',
  },
  {
    slug: 'filtres',
    name: 'Filtres',
    description: 'Filtres de boîte pour toutes les familles de transmission.',
  },
  {
    slug: 'solénoïdes',
    name: 'Systèmes de solénoïdes',
    description: 'Solénoïdes et capteurs de régulation de pression.',
  },
  {
    slug: 'convertisseurs',
    name: 'Convertisseurs de couple',
    description: 'Convertisseurs reconditionnés et composants internes.',
  },
  {
    slug: 'electrique',
    name: 'Électronique',
    description: 'Calculateurs, faisceaux internes et capteurs.',
  },
];

export const products: Product[] = [
  {
    ref: 'TK-AL4-01',
    name: 'Kit réparation complet AL4 / DPO',
    category: 'kits-reparation',
    manufacturer: 'PSA / Renault',
    boxCode: 'AL4',
    boxType: 'AT8',
    vehicle: 'Peugeot, Citroën, Renault',
    price: 'Sur demande',
    availability: 'En stock',
    description:
      'Kit complet de réfection pour boîte AL4 : embrayages, joints, filtre et composants hydrauliques.',
  },
  {
    ref: 'TK-09G-02',
    name: 'Kit embrayage 09G (TF-60SN)',
    category: 'embrayages',
    manufacturer: 'Aisin',
    boxCode: '09G',
    boxType: 'AT6',
    vehicle: 'VW, Audi, Skoda, Seat',
    price: 'Sur demande',
    availability: 'En stock',
    description:
      'Jeu de disques embrayages haute performance pour boîte 09G, compatible applications VW et Audi.',
  },
  {
    ref: 'TK-ZF6-03',
    name: 'Filtre boîte ZF 6HP26 / 6HP28',
    category: 'filtres',
    manufacturer: 'ZF',
    boxCode: '6HP26',
    boxType: 'AT6',
    vehicle: 'BMW, Jaguar, Land Rover',
    price: 'Sur demande',
    availability: 'En stock',
    description:
      'Filtre d\'origine qualité OEM pour transmissions ZF 6HP, garantie de filtration optimale.',
  },
  {
    ref: 'TK-722-04',
    name: 'Jeu de solénoïdes 722.6',
    category: 'solénoïdes',
    manufacturer: 'Mercedes-Benz',
    boxCode: '722.6',
    boxType: 'AT5',
    vehicle: 'Mercedes-Benz, Chrysler, Jaguar',
    price: 'Sur demande',
    availability: 'Sur demande',
    description:
      'Jeu complet de solénoïdes de régulation pour boîte 722.6, testés individuellement.',
  },
  {
    ref: 'TK-U14-05',
    name: 'Convertisseur de couple U140E',
    category: 'convertisseurs',
    manufacturer: 'Aisin',
    boxCode: 'U140E',
    boxType: 'AT4',
    vehicle: 'Toyota Corolla, Avensis',
    price: 'Sur demande',
    availability: 'Sur demande',
    description:
      'Convertisseur de couple reconditionné pour boîte U140E, équilibré dynamiquement.',
  },
  {
    ref: 'TK-6T7-06',
    name: 'Faisceau interne 6T40',
    category: 'electrique',
    manufacturer: 'GM',
    boxCode: '6T40',
    boxType: 'AT6',
    vehicle: 'Opel, Chevrolet, GM',
    price: 'Sur demande',
    availability: 'En stock',
    description:
      'Faisceau interne neuf pour boîte 6T40/6T45, corrige les défauts de capteurs de régime.',
  },
  {
    ref: 'TK-JF0-07',
    name: 'Kit poulies et chaîne JF011E',
    category: 'kits-reparation',
    manufacturer: 'Jatco',
    boxCode: 'JF011E',
    boxType: 'CVT',
    vehicle: 'Nissan, Renault, Mitsubishi',
    price: 'Sur demande',
    availability: 'En stock',
    description:
      'Kit de réfection CVT comprenant poulies, chaîne, pistons et joints pour boîte JF011E.',
  },
  {
    ref: 'TK-AWF-08',
    name: 'Kit embrayage AWF8F35',
    category: 'embrayages',
    manufacturer: 'Aisin',
    boxCode: 'AWF8F35',
    boxType: 'AT8',
    vehicle: 'Volvo, Ford',
    price: 'Sur demande',
    availability: 'Sur demande',
    description:
      'Jeu d\'embrayages pour boîte 8 rapports AWF8F35, composition d\'origine.',
  },
];

export const manufacturers = [...new Set(products.map((p) => p.manufacturer))];
