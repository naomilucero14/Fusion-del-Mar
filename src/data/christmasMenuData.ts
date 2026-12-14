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
  description: string;
  includes: string[];
  image: string;
  featured?: boolean;
}

export const CHRISTMAS_DISH_IMAGES = {
  picada: assetUrl('/images/navidad_picada_mar_1795699012607.jpg'),
  cevicheCoctel: assetUrl('/images/navidad_ceviche_coctel_1795699011314.jpg'),
  cerdoFestivo: assetUrl('/images/navidad_cerdo_festivo_1795699013842.jpg'),
  comboNovena: assetUrl('/images/navidad_combo_novena_1795699755833.jpg'),
  cenaFamiliar: assetUrl('/images/navidad_combo_familiar_1795699014650.jpg'),
  comboEmpresarial: assetUrl('/images/navidad_combo_empresarial_gourmet_1795710760428.jpg'),
};

export const CHRISTMAS_BROCHURE_PAGES: BrochurePage[] = [
  {
    id: 'portada',
    title: 'Portada · Especial Navidad y Fin de Año 2026',
    subtitle: 'El sabor fresco del mar y los clásicos navideños en Barranquilla',
    image: assetUrl('/images/portada_navidad_cerdo_horneado_1797267738643.jpg'),
  },
  {
    id: 'picar',
    title: 'Para Picar y Compartir · Ceviches y Cócteles',
    subtitle: 'El sabor perfecto para tus novenas, reuniones y celebraciones',
    image: assetUrl('/assets/aistudio/Men__festivo_de_sabores_del_mar_505b796d.png'),
  },
  {
    id: 'cerdo',
    title: 'Cenas Navideñas · Cerdo Festivo Horneado',
    subtitle: 'Platos fuertes para celebrar y compartir alrededor de la mesa',
    image: assetUrl('/images/cena_navidena_cerdo_gourmet_1795711120982.jpg'),
  },
  {
    id: 'combos',
    title: 'Combos Todo en Uno · Los Favoritos',
    subtitle: 'Todo lo que necesitas para celebrar, compartir y disfrutar sin complicaciones',
    image: assetUrl('/images/combos_navidenos_gourmet_pro_v3.jpg'),
  },
  {
    id: 'reservas',
    title: 'Información y Reservas',
    subtitle: 'Anticipación, cierres de agenda navideña, pagos y empaque',
    image: assetUrl('/assets/aistudio/Informaci_n_y_Reservas_Fusi_n_del_Mar_e91094ce.png'),
  },
];

export const CHRISTMAS_COMBOS: ChristmasCombo[] = [
  {
    id: 'combo-novena',
    name: 'Combo Novena',
    serves: 'Ideal para 6 a 8 personas',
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
    description:
      'La opción perfecta para compartir con compañeros de trabajo, celebrar en equipo y disfrutar de una experiencia gastronómica especial.',
    includes: [
      '15 vasitos individuales de cóctel o ceviche.',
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

export const RESERVATION_RULES = [
  {
    title: '¿Cómo realizar tu pedido?',
    detail:
      'Escríbenos a nuestro WhatsApp 310 319 0342 e indícanos el paquete o los platos que deseas, junto con la fecha y hora de entrega.',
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
