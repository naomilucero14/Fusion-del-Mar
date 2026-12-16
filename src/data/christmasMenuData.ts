import { assetUrl } from '../utils/assetUrl';

export interface BrochurePage {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface ChristmasCombo {
  id: string;
  name: string;
  serves: string;
  price: number;
  pricePerPerson: number;
  description: string;
  includes: string[];
  image: string;
  featured?: boolean;
}

export const CHRISTMAS_DISH_IMAGES = {
  picada: assetUrl('/images/navidad_picada_mar_1795699012607.jpg'),
  cevicheCoctel: assetUrl('/images/navidad_ceviche_coctel_1795699011314.jpg'),
  cerdoFestivo: assetUrl('/images/navidad_cerdo_festivo_1795699013842.jpg'),
  lomosPerniles: assetUrl('/images/navidad_lomos_perniles_gourmet_1797446359683.jpg'),
  pernilCompleto: assetUrl('/images/navidad_pernil_completo_gourmet_1797446361342.jpg'),
  comboNovena: assetUrl('/images/navidad_combo_novena_1795699755833.jpg'),
  cenaFamiliar: assetUrl('/images/navidad_combo_familiar_1795699014650.jpg'),
  comboEmpresarial: assetUrl('/images/navidad_combo_empresarial_gourmet_1795710760428.jpg'),
};

export interface LomoPernilPresentation {
  id: string;
  weight: string;
  serves: string;
  price: number;
}

export interface PernilCompletoOption {
  id: string;
  weight: string;
  price: number;
  servesRange: string;
  withBone: string;
  boneless: string;
}

export const CHRISTMAS_BROCHURE_PAGES: BrochurePage[] = [
  {
    id: 'portada',
    title: 'Portada · Especial Navidad y Fin de Año 2026',
    subtitle: 'El sabor fresco del mar y los clásicos navideños en Barranquilla',
    image: assetUrl('/images/folleto_01_portada_4k.jpg'),
  },
  {
    id: 'picar',
    title: 'Para Picar y Compartir · Ceviches y Cócteles',
    subtitle: 'El sabor perfecto para tus novenas, reuniones y celebraciones',
    image: assetUrl('/images/folleto_02_picar_4k.jpg'),
  },
  {
    id: 'cerdo',
    title: 'Cenas Navideñas · Cerdo Festivo Horneado',
    subtitle: 'Platos fuertes para celebrar y compartir alrededor de la mesa',
    image: assetUrl('/images/folleto_03_cerdo_4k.jpg'),
  },
  {
    id: 'lomos-perniles',
    title: 'Lomos y Perniles de Cerdo Horneados · 4 a 10 lb',
    subtitle: 'Presentaciones de 4, 6, 8 y 10 libras con salsa a elección',
    image: assetUrl('/images/folleto_06_lomos_perniles_4k.jpg'),
  },
  {
    id: 'perniles-completos',
    title: 'Perniles Completos Horneados · 13,5 y 15 lb',
    subtitle: 'El gran protagonista de tu mesa navideña para 28 a 40 personas',
    image: assetUrl('/images/folleto_07_perniles_completos_4k.jpg'),
  },
  {
    id: 'combos',
    title: 'Combos Todo en Uno · Los Favoritos',
    subtitle: 'Todo lo que necesitas para celebrar, compartir y disfrutar sin complicaciones',
    image: assetUrl('/images/folleto_04_combos_4k.jpg'),
  },
  {
    id: 'reservas',
    title: 'Información y Reservas',
    subtitle: 'Anticipación, cierres de agenda navideña, pagos y empaque',
    image: assetUrl('/images/folleto_05_reservas_4k.jpg'),
  },
];

export const CHRISTMAS_COMBOS: ChristmasCombo[] = [
  {
    id: 'combo-novena',
    name: 'Combo Novena',
    serves: 'Ideal para 6 a 8 personas',
    price: 280000,
    pricePerPerson: 35000,
    description:
      'Una combinación perfecta para compartir durante tus novenas y reuniones especiales.',
    includes: [
      '1 Picada Fusión del Mar Grande.',
      '1 litro de Cóctel de Camarón.',
      'Patacones y galletas para acompañar.',
    ],
    image: CHRISTMAS_DISH_IMAGES.comboNovena,
  },
  {
    id: 'cena-familiar',
    name: 'Cena Familiar',
    serves: 'Ideal para 10 a 12 personas',
    price: 560000,
    pricePerPerson: 56000,
    description:
      'Una cena especial para disfrutar en familia, con el auténtico sabor de la Navidad.',
    includes: [
      '2,5 kg de Cerdo Festivo Horneado con salsa a elección.',
      '2 acompañamientos a elección.',
      '1 litro de Ceviche como entrada.',
    ],
    image: CHRISTMAS_DISH_IMAGES.cenaFamiliar,
    featured: true,
  },
  {
    id: 'combo-empresarial',
    name: 'Combo Empresarial',
    serves: 'Ideal para 15 personas en adelante',
    price: 975000,
    pricePerPerson: 65000,
    description:
      'La opción perfecta para compartir con compañeros de trabajo, celebrar en equipo y disfrutar de una experiencia gastronómica especial.',
    includes: [
      '2 litros de cóctel o ceviche.',
      '2 Picadas Fusión del Mar Grandes.',
      'Porciones individuales de Cerdo Festivo Horneado con sus acompañamientos.',
    ],
    image: CHRISTMAS_DISH_IMAGES.comboEmpresarial,
  },
];

export const CERDO_SAUCES = [
  {
    name: 'Ciruela y Vino Tinto',
    note: 'El clásico sabor de la Navidad.',
  },
  {
    name: 'Glaseado de Piña o Tamarindo',
    note: 'Un delicioso toque tropical.',
  },
  {
    name: 'BBQ Artesanal',
    note: 'Sabor intenso y especial de la casa.',
  },
];

export const CERDO_SIDES = [
  'Arroz navideño con tocineta y uvas pasas',
  'Arroz dulce',
  'Puré de papa cremoso',
];

export const CERDO_SALADS = [
  {
    name: 'Ensalada Navideña Dulce',
    description: 'Combinación de frutas frescas y crema.',
  },
  {
    name: 'Ensalada Navideña Salada',
    description: 'Mezcla de vegetales y papa.',
  },
];

export const LOMOS_PERNILES_SAUCES = [
  'Ciruela y vino tinto',
  'Glaseado de piña',
  'Glaseado de tamarindo',
  'BBQ artesanal',
];

export const LOMOS_PERNILES_PRESENTATIONS: LomoPernilPresentation[] = [
  { id: '4lb', weight: '4 libras', serves: '8 a 10 personas', price: 136000 },
  { id: '6lb', weight: '6 libras', serves: '12 a 14 personas', price: 204000 },
  { id: '8lb', weight: '8 libras', serves: '20 personas', price: 270000 },
  { id: '10lb', weight: '10 libras', serves: '25 personas', price: 330000 },
];

export const PERNILES_COMPLETOS_OPTIONS: PernilCompletoOption[] = [
  {
    id: '15lb',
    weight: '15 libras',
    price: 460000,
    servesRange: '30 a 40 personas',
    withBone: 'Con hueso: 30 personas',
    boneless: 'Sin hueso: 40 personas',
  },
  {
    id: '13-5lb',
    weight: '13,5 libras',
    price: 414000,
    servesRange: '28 a 32 personas',
    withBone: 'Con hueso: 28 personas',
    boneless: 'Sin hueso: 32 personas',
  },
];

export const RESERVATION_RULES = [
  {
    title: '¿Cómo realizar tu pedido?',
    detail:
      'Escríbenos a nuestro WhatsApp 310 316 2930 e indícanos el paquete o los platos que deseas, junto con la fecha y hora de entrega.',
  },
  {
    title: 'Anticipación de pedidos',
    detail:
      'Para garantizar la preparación y entrega de tu pedido, agenda con un mínimo de 4 días de anticipación.',
  },
  {
    title: 'Cierre de agendas navideñas',
    bullets: [
      'Pedidos para el 24 de diciembre: recibimos solicitudes hasta el 20 de diciembre.',
      'Pedidos para el 31 de diciembre: recibimos solicitudes hasta el 27 de diciembre.',
    ],
  },
  {
    title: 'Formas y condiciones de pago',
    bullets: [
      'Para confirmar tu reserva, debes realizar un abono del 60% del valor total mediante Nequi, Bancolombia o transferencia bancaria.',
      'El 40% restante deberá cancelarse el día anterior a la entrega.',
    ],
  },
  {
    title: 'Empaque y entrega',
    bullets: [
      'Nuestros pedidos se entregan en bandejas rectangulares de aluminio, listas para servir. También puedes proporcionar tus propias refractarias.',
      'Servicio a domicilio: tiene un costo adicional que varía según la zona de entrega.',
    ],
  },
];
