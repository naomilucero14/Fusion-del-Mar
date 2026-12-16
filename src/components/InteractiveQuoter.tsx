import React, { useState } from 'react';
import { Sparkles, Send, CheckCircle2, Users, Check, CalendarClock } from 'lucide-react';
import { BRAND_INFO, formatPriceCOP, formatShortCOP } from '../data/brandData';
import {
  CHRISTMAS_COMBOS,
  CERDO_SAUCES,
  CERDO_SIDES,
  CERDO_SALADS,
  LOMOS_PERNILES_PRESENTATIONS,
  PERNILES_COMPLETOS_OPTIONS,
  LOMOS_PERNILES_SAUCES,
} from '../data/christmasMenuData';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

type QuoterMode = 'navidad' | 'tradicional';

type MenuTierKey =
  | 'cerdo_criollo'
  | 'clasica'
  | 'mar_y_tierra'
  | 'cangrejada_gala'
  | 'tradicion_paila'
  | 'desayuno_brunch';

type ChristmasOptionKey =
  | 'combo-novena'
  | 'cena-familiar'
  | 'combo-empresarial'
  | 'lomos-perniles'
  | 'perniles-completos'
  | 'cerdo-festivo'
  | 'picada-mar'
  | 'ceviches-cocteles';

export const InteractiveQuoter: React.FC = () => {
  // Mode switcher: Especial Navidad y Fin de Año 2026 vs Carta Tradicional
  const [quoterMode, setQuoterMode] = useState<QuoterMode>('navidad');

  // --- Traditional Quoter State (preserved) ---
  const [occasion, setOccasion] = useState('Cumpleaños o Aniversario');
  const [guests, setGuests] = useState(8);
  const [tier, setTier] = useState<MenuTierKey>('cerdo_criollo');
  const [includesDrinks, setIncludesDrinks] = useState(true);
  const [includesExtraPatacones, setIncludesExtraPatacones] = useState(false);

  // --- Christmas & New Year 2026 Quoter State ---
  const [christmasOccasion, setChristmasOccasion] = useState('Cena de Navidad (24 de dic)');
  const [christmasOption, setChristmasOption] = useState<ChristmasOptionKey>('cena-familiar');
  const [christmasSauce, setChristmasSauce] = useState<string>(CERDO_SAUCES[0].name);
  const [christmasSide, setChristmasSide] = useState<string>(CERDO_SIDES[0]);
  const [christmasSalad, setChristmasSalad] = useState<string>(CERDO_SALADS[0].name);
  const [picadaSize, setPicadaSize] = useState<
    'Mediana (4 a 5 personas)' | 'Grande (8 a 10 personas)'
  >('Grande (8 a 10 personas)');
  const [picadaStyle, setPicadaStyle] = useState<'Apanados y crocantes' | 'Al ajillo'>(
    'Apanados y crocantes'
  );
  const [cevicheDish, setCevicheDish] = useState<
    'Cóctel de Camarón Tradicional' | 'Ceviche de Camarón o Mixto'
  >('Cóctel de Camarón Tradicional');
  const [cevicheLiters, setCevicheLiters] = useState<
    '1 litro' | '2 litros' | '3 litros' | 'Porciones individuales'
  >('1 litro');
  const [cevicheSide, setCevicheSide] = useState<'Galletas de soda' | 'Chips de plátano verde'>(
    'Chips de plátano verde'
  );
  const [vasitosChoice, setVasitosChoice] = useState<
    'Cóctel de Camarón' | 'Ceviche de Camarón o Mixto' | 'Surtidos (Cóctel y Ceviche)'
  >('Surtidos (Cóctel y Ceviche)');
  const [lomoPernilCut, setLomoPernilCut] = useState<'Lomo de Cerdo' | 'Pernil de Cerdo'>(
    'Lomo de Cerdo'
  );
  const [lomoPernilWeightId, setLomoPernilWeightId] = useState<string>(
    LOMOS_PERNILES_PRESENTATIONS[1].id
  );
  const [pernilCompletoId, setPernilCompletoId] = useState<string>(
    PERNILES_COMPLETOS_OPTIONS[0].id
  );
  const [pernilCompletoBone, setPernilCompletoBone] = useState<'Con hueso' | 'Sin hueso'>(
    'Sin hueso'
  );
  const [roastSauce, setRoastSauce] = useState<string>(LOMOS_PERNILES_SAUCES[0]);
  const [extraLitroCeviche, setExtraLitroCeviche] = useState(false);
  const [extraPicadaNavidad, setExtraPicadaNavidad] = useState(false);
  const [ownRefractarias, setOwnRefractarias] = useState(false);

  const selectedLomoPernilPres =
    LOMOS_PERNILES_PRESENTATIONS.find((p) => p.id === lomoPernilWeightId) ??
    LOMOS_PERNILES_PRESENTATIONS[0];
  const selectedPernilCompletoOpt =
    PERNILES_COMPLETOS_OPTIONS.find((p) => p.id === pernilCompletoId) ??
    PERNILES_COMPLETOS_OPTIONS[0];

  // --- Shared Coordination State ---
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('19:00');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zone, setZone] = useState('Barranquilla Norte (Alto Prado / Riomar / Villa Santos)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const christmasOccasionsList = [
    'Novenas y Reuniones',
    'Cena de Navidad (24 de dic)',
    'Cena de Fin de Año (31 de dic)',
    'Reunión Empresarial',
    'Celebración Familiar de Temporada',
  ];

  const christmasOptions: {
    id: ChristmasOptionKey;
    category: string;
    name: string;
    serves: string;
    suggestedGuests: number;
    price?: number;
    pricePerPerson?: number;
    summary: string;
    includes: string[];
  }[] = [
    {
      id: 'combo-novena',
      category: 'Combo Todo en Uno',
      name: CHRISTMAS_COMBOS[0].name,
      serves: CHRISTMAS_COMBOS[0].serves,
      suggestedGuests: 8,
      price: CHRISTMAS_COMBOS[0].price,
      pricePerPerson: CHRISTMAS_COMBOS[0].pricePerPerson,
      summary: CHRISTMAS_COMBOS[0].description,
      includes: CHRISTMAS_COMBOS[0].includes,
    },
    {
      id: 'cena-familiar',
      category: 'Combo Favorito',
      name: CHRISTMAS_COMBOS[1].name,
      serves: CHRISTMAS_COMBOS[1].serves,
      suggestedGuests: 12,
      price: CHRISTMAS_COMBOS[1].price,
      pricePerPerson: CHRISTMAS_COMBOS[1].pricePerPerson,
      summary: CHRISTMAS_COMBOS[1].description,
      includes: CHRISTMAS_COMBOS[1].includes,
    },
    {
      id: 'combo-empresarial',
      category: 'Combo Todo en Uno',
      name: CHRISTMAS_COMBOS[2].name,
      serves: CHRISTMAS_COMBOS[2].serves,
      suggestedGuests: 15,
      price: CHRISTMAS_COMBOS[2].price,
      pricePerPerson: CHRISTMAS_COMBOS[2].pricePerPerson,
      summary: CHRISTMAS_COMBOS[2].description,
      includes: CHRISTMAS_COMBOS[2].includes,
    },
    {
      id: 'lomos-perniles',
      category: 'Por Libras · 4 a 10 lb',
      name: 'Lomos y Perniles Horneados',
      serves: `${selectedLomoPernilPres.weight} (${selectedLomoPernilPres.serves})`,
      suggestedGuests: 12,
      price: selectedLomoPernilPres.price,
      summary:
        'Exquisitos lomos y perniles de cerdo horneados lentamente en presentaciones de 4, 6, 8 y 10 libras con salsa incluida.',
      includes: [
        '4 lb ($136.000) · 6 lb ($204.000) · 8 lb ($270.000) · 10 lb ($330.000).',
        'Precios aplicables tanto para lomos como para perniles.',
        'Incluye salsa a elección: ciruela y vino tinto, piña, tamarindo o BBQ.',
      ],
    },
    {
      id: 'perniles-completos',
      category: 'Edición Especial · Pieza Completa',
      name: 'Perniles Completos Horneados',
      serves: `${selectedPernilCompletoOpt.weight} (${selectedPernilCompletoOpt.servesRange})`,
      suggestedGuests: 30,
      price: selectedPernilCompletoOpt.price,
      summary:
        'Perniles de cerdo completos de 13,5 lb ($414.000) y 15 lb ($460.000) con o sin hueso y salsa festiva a elección.',
      includes: [
        '15 libras ($460.000) · Con hueso 30p | Sin hueso 40p.',
        '13,5 libras ($414.000) · Con hueso 28p | Sin hueso 32p.',
        'Incluye salsa a elección · Unidades limitadas sujetas a confirmación.',
      ],
    },
    {
      id: 'cerdo-festivo',
      category: 'Cena Navideña · Plato Fuerte',
      name: 'Cerdo Festivo Horneado',
      serves: 'Según cantidad de invitados',
      suggestedGuests: 8,
      summary:
        'Jugoso corte de cerdo horneado lentamente con tu salsa favorita, 1 acompañante y ensalada navideña.',
      includes: [
        'Cerdo Festivo Horneado en salsa a elección.',
        '1 acompañante a elección (arroz navideño, arroz dulce o puré).',
        'Ensalada navideña dulce o salada.',
      ],
    },
    {
      id: 'picada-mar',
      category: 'Para Picar y Compartir',
      name: 'Picada Fusión del Mar',
      serves: 'Mediana (4-5p) o Grande (8-10p)',
      suggestedGuests: 8,
      summary:
        'Camarones, anillos de calamar y trozos de pescado apanados crocantes o al ajillo con patacones, yuca frita y salsa o ensalada de la casa.',
      includes: [
        'Camarones, anillos de calamar y trozos de pescado.',
        'Patacones crocantes y yuca frita.',
        'Salsa o ensalada de la casa.',
      ],
    },
    {
      id: 'ceviches-cocteles',
      category: 'Para Picar y Compartir',
      name: 'Ceviches y Cócteles',
      serves: 'Por litros o porciones individuales',
      suggestedGuests: 8,
      summary:
        'Cóctel de Camarón Tradicional o Ceviche de Camarón o Mixto marinados al momento con aguacate y vegetales frescos.',
      includes: [
        'Preparación fresca al momento con limón, cilantro y aguacate.',
        'Presentación disponible por litros o en porciones individuales.',
        'Incluye galletas de soda o chips de plátano verde.',
      ],
    },
  ];

  const selectedChristmasOption =
    christmasOptions.find((opt) => opt.id === christmasOption) ?? christmasOptions[1];

  const showCerdoCustomizers =
    christmasOption === 'cerdo-festivo' ||
    christmasOption === 'cena-familiar' ||
    christmasOption === 'combo-empresarial';

  const showPicadaStyleCustomizer =
    christmasOption === 'picada-mar' ||
    christmasOption === 'combo-novena' ||
    christmasOption === 'combo-empresarial';

  const tierPrices: Record<
    MenuTierKey,
    {
      name: string;
      badge: string;
      pricePerGuest: number;
      description: string;
    }
  > = {
    cerdo_criollo: {
      name: 'Cena Festiva de Pernil y Lomo Horneado',
      badge: 'Favorito de Fiestas',
      pricePerGuest: 55000,
      description:
        'Pernil o lomo al horno a fuego lento con cuero crocante + Arroz de maíz o dulce + Ensalada navideña y salsa de ciruelas.',
    },
    clasica: {
      name: 'Experiencia Marina Costera Tradicional',
      badge: 'Clásico Marino',
      pricePerGuest: 56000,
      description:
        'Ceviches frescos o Encebollado tradicional de albacora + Encocado esmeraldeño o Arroz Marinero + Patacones.',
    },
    mar_y_tierra: {
      name: 'Banquete Fusión Mar y Selva (Dúo Gourmet)',
      badge: 'Fusión Especial',
      pricePerGuest: 68000,
      description:
        'Medallones de lomo braseado y camarones jumbo al ajillo + Puré gratinado al horno, arroz con coco y ensalada festiva.',
    },
    cangrejada_gala: {
      name: 'Festín VIP de Cangrejos Criollos o Langosta',
      badge: 'Experiencia VIP',
      pricePerGuest: 95000,
      description:
        'Cangrejada criolla al caldo de cerveza o Langosta al carbón + Cazuela marinera en paila de barro + Sangría artesanal.',
    },
    tradicion_paila: {
      name: 'Festín Criollo de Fritada de Paila y Secos',
      badge: 'Tradición y Paila',
      pricePerGuest: 46000,
      description:
        'Fritada tradicional de costilla y pulpa en paila de bronce o Seco de carne braseada + Llapingachos de papa, mote y agrio.',
    },
    desayuno_brunch: {
      name: 'Brunch y Desayuno Criollo Manabita',
      badge: 'Desayuno de Gala',
      pricePerGuest: 38000,
      description:
        'Bolón mixto de queso y chicharrón o Tigrillo zarumeño + Huevo tierno, lomo mechado, chifles crocantes y café negro de olla.',
    },
  };

  const selectedTier = tierPrices[tier];
  const baseCost = guests * selectedTier.pricePerGuest;
  const drinkCost = includesDrinks ? guests * 10000 : 0;
  const pataconesCost = includesExtraPatacones ? 30000 : 0;
  const totalCost = baseCost + drinkCost + pataconesCost;

  const occasionsList = [
    'Cena Individual (1 persona)',
    'Cena en Pareja / Dúo (2 personas)',
    'Cumpleaños o Aniversario',
    'Reunión Familiar de Fin de Semana',
    'Banquete de Pernil o Lomo por Libra',
    'Cangrejada o Asado Marino',
    'Evento de Empresa',
  ];

  const zonesList = [
    'Barranquilla Norte (Alto Prado / Riomar / Villa Santos)',
    'Buenavista / Villa Country / El Golf',
    'El Prado / Bellavista / Boston',
    'Centro Histórico / Ciudadela 20 de Julio',
    'Puerto Colombia / Villa Campestre',
    'Soledad / Área Metropolitana',
    'Retiro en Cocina Oculta (Barranquilla)',
  ];

  const handleSelectChristmasOption = (id: ChristmasOptionKey) => {
    setChristmasOption(id);
    const opt = christmasOptions.find((o) => o.id === id);
    if (opt && guests < 4) {
      setGuests(opt.suggestedGuests);
    }
  };

  const getChristmasSelectionLines = (): string[] => {
    const lines: string[] = [];

    if (showCerdoCustomizers) {
      lines.push(`Salsa para Cerdo Festivo: ${christmasSauce}`);
      lines.push(`Acompañante elegido: ${christmasSide}`);
      lines.push(`Ensalada elegida: ${christmasSalad}`);
    }

    if (christmasOption === 'picada-mar') {
      lines.push(`Tamaño de Picada: ${picadaSize}`);
    }

    if (showPicadaStyleCustomizer) {
      lines.push(`Preparación de Picada: ${picadaStyle}`);
    }

    if (christmasOption === 'combo-empresarial') {
      lines.push(`2 litros de cóctel o ceviche: ${vasitosChoice}`);
    }

    if (christmasOption === 'ceviches-cocteles') {
      lines.push(`Variedad: ${cevicheDish}`);
      lines.push(
        cevicheLiters === 'Porciones individuales'
          ? 'Presentación: Porciones individuales'
          : `Presentación: Por litros (${cevicheLiters})`
      );
      lines.push(`Acompañamiento: ${cevicheSide}`);
    }

    if (christmasOption === 'lomos-perniles') {
      lines.push(`Corte elegido: ${lomoPernilCut} Horneado`);
      lines.push(
        `Presentación: ${selectedLomoPernilPres.weight} (${selectedLomoPernilPres.serves}) · ${formatShortCOP(selectedLomoPernilPres.price)}`
      );
      lines.push(`Salsa incluida: ${roastSauce}`);
    }

    if (christmasOption === 'perniles-completos') {
      lines.push(
        `Pernil Completo: ${selectedPernilCompletoOpt.weight} (${selectedPernilCompletoOpt.servesRange}) · ${formatShortCOP(selectedPernilCompletoOpt.price)}`
      );
      lines.push(
        `Presentación: ${pernilCompletoBone} (${pernilCompletoBone === 'Con hueso' ? selectedPernilCompletoOpt.withBone : selectedPernilCompletoOpt.boneless})`
      );
      lines.push(`Salsa incluida: ${roastSauce}`);
    }

    if (extraLitroCeviche) {
      lines.push('Adicional: +1 litro extra de Cóctel de Camarón o Ceviche');
    }

    if (extraPicadaNavidad) {
      lines.push('Adicional: +1 Picada Fusión del Mar adicional');
    }

    lines.push(
      ownRefractarias
        ? 'Empaque: Proporcionaré mis propias refractarias'
        : 'Empaque: Bandejas rectangulares de aluminio listas para servir'
    );

    return lines;
  };

  const generateWhatsAppUrl = () => {
    if (quoterMode === 'navidad') {
      const detailBullets = getChristmasSelectionLines()
        .map((line) => `- ${line}`)
        .join('\n');

      const priceLine = selectedChristmasOption.price
        ? `\n- *Valor:* ${formatShortCOP(selectedChristmasOption.price)}${selectedChristmasOption.pricePerPerson ? ` (${formatShortCOP(selectedChristmasOption.pricePerPerson)} c/p)` : ''}${extraLitroCeviche || extraPicadaNavidad ? ' + adicionales seleccionados' : ''}`
        : '';

      const text = `¡Hola Fusión del Mar! Quisiera ${selectedChristmasOption.price ? 'reservar' : 'cotizar y agendar'} del *Menú Especial Navidad y Fin de Año 2026*:

- *Ocasión:* ${christmasOccasion}
- *Invitados estimados:* ${guests} ${guests === 1 ? 'persona' : 'personas'}
- *Opción seleccionada:* ${selectedChristmasOption.name} (${selectedChristmasOption.serves})${priceLine}
${detailBullets}
- *Fecha deseada:* ${eventDate || 'Por coordinar'} a las ${eventTime}
- *Sector de entrega:* ${zone}
- *Nombre:* ${name || 'Cliente interesado'}
- *Notas:* ${notes || 'Sin requerimientos especiales'}

¿Me podrían confirmar disponibilidad de agenda${selectedChristmasOption.price ? ' y detalles del abono del 60%' : ' y el valor total'}? Muchas gracias.`;

      return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
    }

    const text = `¡Hola Fusión del Mar! Me gustaría solicitar la cotización para mi celebración:
- *Ocasión:* ${occasion}
- *Número de Comensales:* ${guests} ${guests === 1 ? 'persona (Individual)' : guests === 2 ? 'personas (Dúo / Pareja)' : 'personas'}
- *Menú Seleccionado:* ${selectedTier.name} (${formatShortCOP(selectedTier.pricePerGuest)}/persona)
- *Bebidas Artesanales:* ${includesDrinks ? `Sí (+${formatShortCOP(10000)}/persona)` : 'No'}
- *Extra Patacones y Salsas:* ${includesExtraPatacones ? `Sí (+${formatShortCOP(30000)})` : 'No'}
- *Fecha Tentativa:* ${eventDate || 'Por coordinar'} a las ${eventTime}
- *Zona de Entrega:* ${zone}
- *Estimado Total:* ~${formatPriceCOP(totalCost)}
- *Nombre:* ${name || 'Cliente interesado'}
- *Notas:* ${notes || 'Sin requerimientos especiales'}

¿Podrían confirmarme disponibilidad y detalles para coordinar? Muchas gracias.`;

    return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="cotizador" className="py-24 bg-[#050B11] border-t border-[#0B1F33] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#C9973D] font-semibold flex-wrap">
            <span>Cotizador en Tiempo Real</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>Planifica tu Evento</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>Navidad y Fin de Año 2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EBDD] font-sans">
            Arma el menú de tu celebración
          </h2>
          <p className="font-serif italic text-lg text-[#D6B56A]">
            “Pide con anticipación y celebra sin preocuparte.”
          </p>
          <p className="text-sm text-[#F5EBDD]/75 font-light">
            Cotiza nuestro Menú Especial de Navidad y Fin de Año 2026 o calcula el presupuesto estimado de nuestra carta tradicional. Despachamos la comida lista para servir en tu mesa (solo comida a domicilio, no incluye meseros ni servicio en sitio).
          </p>
        </div>

        {/* Mode Switcher: Especial Navidad y Fin de Año 2026 vs Carta Tradicional */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#000000] border border-[#C9973D]/35 shadow-lg shadow-black/50">
            <button
              type="button"
              onClick={() => {
                setQuoterMode('navidad');
                setSubmitted(false);
              }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                quoterMode === 'navidad'
                  ? 'bg-[#C9973D] text-black shadow-md shadow-[#C9973D]/25'
                  : 'text-[#F5EBDD]/80 hover:text-[#F5EBDD] hover:bg-[#0B1F33]/80'
              }`}
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Especial Navidad y Fin de Año 2026</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setQuoterMode('tradicional');
                setSubmitted(false);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                quoterMode === 'tradicional'
                  ? 'bg-[#C9973D] text-black shadow-md shadow-[#C9973D]/25'
                  : 'text-[#F5EBDD]/80 hover:text-[#F5EBDD] hover:bg-[#0B1F33]/80'
              }`}
            >
              Carta Tradicional y Celebraciones
            </button>
          </div>
        </div>

        {/* Interactive Grid: Builder Left, Live Summary Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-7 bg-[#000000] rounded-3xl p-6 sm:p-8 border border-[#C9973D]/30 shadow-xl space-y-8 text-left">
            {quoterMode === 'navidad' ? (
              <>
                {/* Christmas Step 1: Occasion & Seasonal Dates Notice */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold block">
                    1. ¿Qué fecha especial vas a celebrar?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {christmasOccasionsList.map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => {
                          setChristmasOccasion(occ);
                          if (occ.includes('24 de dic')) setEventDate('2026-12-24');
                          if (occ.includes('31 de dic')) setEventDate('2026-12-31');
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                          christmasOccasion === occ
                            ? 'bg-[#C9973D] text-black font-semibold shadow-md shadow-[#C9973D]/30'
                            : 'bg-[#0B1F33] text-[#F5EBDD]/80 hover:text-[#F5EBDD] border border-white/5'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-[#0B1F33]/55 border border-[#C9973D]/25 flex items-start gap-2.5 text-xs text-[#D6B56A]">
                    <CalendarClock className="w-4 h-4 shrink-0 text-[#C9973D] mt-0.5" />
                    <span>
                      Agenda con mínimo 4 días de anticipación · <strong>24 dic</strong>: pedidos hasta el 20 dic · <strong>31 dic</strong>: pedidos hasta el 27 dic.
                    </span>
                  </div>
                </div>

                {/* Christmas Step 2: Number of Guests */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>2. Número de Invitados</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="1"
                        max="200"
                        value={guests}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 1;
                          setGuests(Math.max(1, Math.min(200, val)));
                        }}
                        className="w-20 px-2.5 py-1 bg-[#0B1F33] border border-[#C9973D]/50 rounded-lg text-right font-mono font-bold text-sm text-[#D6B56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                      />
                      <span className="text-xs font-semibold text-[#F5EBDD]/70 font-sans">
                        {guests === 1 ? 'persona' : 'personas'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 pb-1 flex-wrap">
                    <span className="text-[11px] text-[#F5EBDD]/50 mr-1">Rápido:</span>
                    {[5, 8, 10, 12, 15, 20, 30, 50].map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setGuests(qty)}
                        className={`px-2.5 py-1 text-xs font-mono rounded-lg border transition-all cursor-pointer ${
                          guests === qty
                            ? 'bg-[#C9973D] text-black font-bold border-[#C9973D] shadow-sm shadow-[#C9973D]/30'
                            : 'bg-[#0B1F33] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                        }`}
                      >
                        {qty}p
                      </button>
                    ))}
                  </div>

                  <input
                    type="range"
                    min="1"
                    max="200"
                    step="1"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full h-2.5 bg-[#0B1F33] rounded-lg appearance-none cursor-pointer accent-[#C9973D]"
                  />
                  <div className="flex justify-between text-[11px] text-[#F5EBDD]/50 font-mono">
                    <span>4-5 (Mediana)</span>
                    <span>6-8 (Novena)</span>
                    <span>10-12 (Familiar)</span>
                    <span>15+ (Empresarial)</span>
                    <span>200 (Masivo)</span>
                  </div>
                </div>

                {/* Christmas Step 3: Select Package or Dish */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold block">
                    3. Elige tu opción del Menú Especial Navidad y Fin de Año 2026
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {christmasOptions.map((opt) => {
                      const isSelected = christmasOption === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectChristmasOption(opt.id)}
                          className={`p-4 rounded-2xl text-left border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] flex flex-col justify-between ${
                            isSelected
                              ? 'bg-[#0B1F33] border-[#C9973D] shadow-lg shadow-[#C9973D]/20 ring-1 ring-[#C9973D]'
                              : 'bg-black/60 border-white/10 hover:border-white/30 text-[#F5EBDD]/70 hover:bg-black/80'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C9973D]">
                                {opt.category}
                              </span>
                              {isSelected && (
                                <span className="w-2 h-2 rounded-full bg-[#C9973D] shrink-0" />
                              )}
                            </div>
                            <span className="text-sm font-bold text-[#F5EBDD] block font-sans leading-snug">
                              {opt.name}
                            </span>
                            <span className="text-[11px] font-serif italic text-[#D6B56A] block mt-0.5">
                              {opt.serves}
                            </span>
                            <p className="text-[11px] text-[#F5EBDD]/65 mt-2 leading-relaxed">
                              {opt.summary}
                            </p>
                          </div>
                          <div className="mt-3 pt-2.5 border-t border-white/10 flex items-baseline justify-between gap-2 text-[11px]">
                            {opt.price ? (
                              <>
                                <span className="font-mono font-bold text-sm text-[#D6B56A] tabular-nums">
                                  {formatShortCOP(opt.price)}
                                </span>
                                <span className="font-mono text-[#F5EBDD]/75 tabular-nums whitespace-nowrap">
                                  {opt.pricePerPerson
                                    ? `${formatShortCOP(opt.pricePerPerson)} c/p`
                                    : opt.category.includes('Libras')
                                      ? '4 opciones de peso'
                                      : 'Disponibilidad limitada'}
                                </span>
                              </>
                            ) : (
                              <>
                                <span className="text-[#F5EBDD]/55">Tarifa de temporada</span>
                                <span className="font-semibold text-[#D6B56A]">
                                  Cotizar por WhatsApp
                                </span>
                              </>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Christmas Step 4: Dynamic Customizers */}
                <div className="space-y-5 pt-2 border-t border-white/10">
                  <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold block">
                    4. Personaliza tu pedido navideño
                  </label>

                  {/* Cerdo Festivo Customizers */}
                  {showCerdoCustomizers && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          Elige la salsa para el Cerdo Festivo Horneado
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {CERDO_SAUCES.map((sauce) => {
                            const active = christmasSauce === sauce.name;
                            return (
                              <button
                                key={sauce.name}
                                type="button"
                                onClick={() => setChristmasSauce(sauce.name)}
                                className={`p-3 rounded-xl text-left transition-all cursor-pointer border ${
                                  active
                                    ? 'bg-[#C9973D] text-black border-[#C9973D]'
                                    : 'bg-[#0B1F33]/50 text-[#F5EBDD] border-white/10 hover:border-[#C9973D]/50'
                                }`}
                              >
                                <span className="text-xs font-bold block">{sauce.name}</span>
                                <span
                                  className={`text-[10px] block mt-0.5 ${
                                    active ? 'text-black/80' : 'text-[#F5EBDD]/60'
                                  }`}
                                >
                                  {sauce.note}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            1 acompañante a elección
                          </span>
                          <div className="flex flex-col gap-2">
                            {CERDO_SIDES.map((side) => (
                              <button
                                key={side}
                                type="button"
                                onClick={() => setChristmasSide(side)}
                                className={`px-3 py-2 rounded-xl text-xs text-left font-medium transition-colors cursor-pointer border ${
                                  christmasSide === side
                                    ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                    : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                                }`}
                              >
                                {side}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Ensalada navideña favorita
                          </span>
                          <div className="flex flex-col gap-2">
                            {CERDO_SALADS.map((salad) => (
                              <button
                                key={salad.name}
                                type="button"
                                onClick={() => setChristmasSalad(salad.name)}
                                className={`p-2.5 rounded-xl text-left transition-colors cursor-pointer border ${
                                  christmasSalad === salad.name
                                    ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D]'
                                    : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                                }`}
                              >
                                <span className="text-xs font-semibold block">{salad.name}</span>
                                <span className="text-[10px] text-[#F5EBDD]/60 block">
                                  {salad.description}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Lomos y Perniles Customizers (4 a 10 lb) */}
                  {christmasOption === 'lomos-perniles' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          Elige el corte
                        </span>
                        <div className="grid grid-cols-2 gap-2.5">
                          {(['Lomo de Cerdo', 'Pernil de Cerdo'] as const).map((cut) => (
                            <button
                              key={cut}
                              type="button"
                              onClick={() => setLomoPernilCut(cut)}
                              className={`px-3.5 py-2.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer border ${
                                lomoPernilCut === cut
                                  ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                  : 'bg-[#0B1F33]/50 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                              }`}
                            >
                              {cut}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          Presentación, rendimiento y precio
                        </span>
                        <div className="grid grid-cols-2 gap-2.5">
                          {LOMOS_PERNILES_PRESENTATIONS.map((pres) => (
                            <button
                              key={pres.id}
                              type="button"
                              onClick={() => setLomoPernilWeightId(pres.id)}
                              className={`p-3 rounded-xl text-left transition-colors cursor-pointer border flex items-center justify-between gap-2 ${
                                lomoPernilWeightId === pres.id
                                  ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                  : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                              }`}
                            >
                              <div>
                                <span className="text-xs font-bold block text-[#F5EBDD]">
                                  {pres.weight}
                                </span>
                                <span className="text-[10px] text-[#F5EBDD]/65">{pres.serves}</span>
                              </div>
                              <span className="text-xs font-mono font-bold text-[#D6B56A] tabular-nums">
                                {formatShortCOP(pres.price)}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          Incluye salsa a elección
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {LOMOS_PERNILES_SAUCES.map((sauce) => (
                            <button
                              key={sauce}
                              type="button"
                              onClick={() => setRoastSauce(sauce)}
                              className={`px-3 py-2 rounded-xl text-xs text-left font-medium transition-colors cursor-pointer border ${
                                roastSauce === sauce
                                  ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                  : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                              }`}
                            >
                              {sauce}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Perniles Completos Customizers (13,5 y 15 lb) */}
                  {christmasOption === 'perniles-completos' && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          Disponibilidad actual por peso
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {PERNILES_COMPLETOS_OPTIONS.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setPernilCompletoId(opt.id)}
                              className={`p-3 rounded-xl text-left transition-colors cursor-pointer border space-y-1 ${
                                pernilCompletoId === opt.id
                                  ? 'bg-[#0B1F33] border-[#C9973D] ring-1 ring-[#C9973D]'
                                  : 'bg-[#050B11] border-white/10 hover:border-[#C9973D]/40'
                              }`}
                            >
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="text-xs font-bold text-[#F5EBDD]">
                                  {opt.weight}
                                </span>
                                <span className="text-xs font-mono font-bold text-[#D6B56A] tabular-nums">
                                  {formatShortCOP(opt.price)}
                                </span>
                              </div>
                              <span className="text-[10px] text-[#D6B56A] block">
                                {opt.servesRange}
                              </span>
                              <span className="text-[10px] text-[#F5EBDD]/65 block">
                                {opt.withBone} | {opt.boneless}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Presentación
                          </span>
                          <div className="flex gap-2">
                            {(['Con hueso', 'Sin hueso'] as const).map((bone) => (
                              <button
                                key={bone}
                                type="button"
                                onClick={() => setPernilCompletoBone(bone)}
                                className={`flex-1 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer border ${
                                  pernilCompletoBone === bone
                                    ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                    : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10'
                                }`}
                              >
                                {bone}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Salsa incluida
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            {LOMOS_PERNILES_SAUCES.map((sauce) => (
                              <button
                                key={sauce}
                                type="button"
                                onClick={() => setRoastSauce(sauce)}
                                className={`px-2.5 py-2 rounded-xl text-[11px] text-left font-medium transition-colors cursor-pointer border ${
                                  roastSauce === sauce
                                    ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                    : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10'
                                }`}
                              >
                                {sauce}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Picada Size & Preparation */}
                  {christmasOption === 'picada-mar' && (
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-[#D6B56A] block">
                        Tamaño de la Picada Fusión del Mar
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(
                          [
                            'Mediana (4 a 5 personas)',
                            'Grande (8 a 10 personas)',
                          ] as const
                        ).map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setPicadaSize(sz)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer border ${
                              picadaSize === sz
                                ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                : 'bg-[#0B1F33]/50 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {showPicadaStyleCustomizer && (
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-[#D6B56A] block">
                        Preparación de la Picada Fusión del Mar
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(['Apanados y crocantes', 'Al ajillo'] as const).map((style) => (
                          <button
                            key={style}
                            type="button"
                            onClick={() => setPicadaStyle(style)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer border ${
                              picadaStyle === style
                                ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                : 'bg-[#0B1F33]/50 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                            }`}
                          >
                            {style}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Combo Empresarial 2 litros preference */}
                  {christmasOption === 'combo-empresarial' && (
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-[#D6B56A] block">
                        Preferencia para los 2 litros de cóctel o ceviche
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {(
                          [
                            'Cóctel de Camarón',
                            'Ceviche de Camarón o Mixto',
                            'Surtidos (Cóctel y Ceviche)',
                          ] as const
                        ).map((choice) => (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => setVasitosChoice(choice)}
                            className={`px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer border ${
                              vasitosChoice === choice
                                ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                            }`}
                          >
                            {choice}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ceviches y Cócteles Customizers */}
                  {christmasOption === 'ceviches-cocteles' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {(
                          [
                            'Cóctel de Camarón Tradicional',
                            'Ceviche de Camarón o Mixto',
                          ] as const
                        ).map((dish) => (
                          <button
                            key={dish}
                            type="button"
                            onClick={() => setCevicheDish(dish)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer border ${
                              cevicheDish === dish
                                ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                : 'bg-[#0B1F33]/50 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                            }`}
                          >
                            {dish}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Presentación · Por litros o porciones individuales
                          </span>
                          <div className="space-y-2">
                            <div className="grid grid-cols-3 gap-2">
                              {(['1 litro', '2 litros', '3 litros'] as const).map((option) => (
                                <button
                                  key={option}
                                  type="button"
                                  onClick={() => setCevicheLiters(option)}
                                  className={`px-2.5 py-2 rounded-xl text-xs font-medium text-center transition-colors cursor-pointer border whitespace-nowrap ${
                                    cevicheLiters === option
                                      ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                      : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10'
                                  }`}
                                >
                                  {option}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              onClick={() => setCevicheLiters('Porciones individuales')}
                              className={`w-full px-3 py-2 rounded-xl text-xs font-medium text-center transition-colors cursor-pointer border ${
                                cevicheLiters === 'Porciones individuales'
                                  ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                  : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10'
                              }`}
                            >
                              Porciones individuales
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Incluye acompañamiento
                          </span>
                          <div className="flex gap-2">
                            {(['Galletas de soda', 'Chips de plátano verde'] as const).map(
                              (side) => (
                                <button
                                  key={side}
                                  type="button"
                                  onClick={() => setCevicheSide(side)}
                                  className={`flex-1 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer border ${
                                    cevicheSide === side
                                      ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                      : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10'
                                  }`}
                                >
                                  {side}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Seasonal Extras & Packaging */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0B1F33]/40 border border-white/10 cursor-pointer hover:border-[#C9973D]/40 transition-colors">
                      <input
                        type="checkbox"
                        checked={extraLitroCeviche}
                        onChange={(e) => setExtraLitroCeviche(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#C9973D] mt-0.5"
                      />
                      <div className="text-left">
                        <span className="text-xs font-medium text-[#F5EBDD] block">
                          Agregar 1 litro adicional de Cóctel o Ceviche
                        </span>
                        <span className="text-[10px] text-[#F5EBDD]/60">
                          Con galletas de soda o chips de plátano verde
                        </span>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0B1F33]/40 border border-white/10 cursor-pointer hover:border-[#C9973D]/40 transition-colors">
                      <input
                        type="checkbox"
                        checked={extraPicadaNavidad}
                        onChange={(e) => setExtraPicadaNavidad(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#C9973D] mt-0.5"
                      />
                      <div className="text-left">
                        <span className="text-xs font-medium text-[#F5EBDD] block">
                          Agregar Picada Fusión del Mar adicional
                        </span>
                        <span className="text-[10px] text-[#F5EBDD]/60">
                          Ideal para sumar entradas para todos los invitados
                        </span>
                      </div>
                    </label>

                    <label className="sm:col-span-2 flex items-start gap-3 p-3.5 rounded-xl bg-[#0B1F33]/40 border border-white/10 cursor-pointer hover:border-[#C9973D]/40 transition-colors">
                      <input
                        type="checkbox"
                        checked={ownRefractarias}
                        onChange={(e) => setOwnRefractarias(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#C9973D] mt-0.5"
                      />
                      <div className="text-left">
                        <span className="text-xs font-medium text-[#F5EBDD] block">
                          Deseo llevar mis propias refractarias para el empaque
                        </span>
                        <span className="text-[10px] text-[#F5EBDD]/60">
                          Por defecto entregamos en bandejas rectangulares de aluminio listas para servir
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Traditional Step 1: Occasion */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold block">
                    1. ¿Qué motivo vas a celebrar?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {occasionsList.map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setOccasion(occ)}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                          occasion === occ
                            ? 'bg-[#C9973D] text-black font-semibold shadow-md shadow-[#C9973D]/30'
                            : 'bg-[#0B1F33] text-[#F5EBDD]/80 hover:text-[#F5EBDD] border border-white/5'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Traditional Step 2: Number of Guests */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>2. Número de Comensales</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="1"
                        max="200"
                        value={guests}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 1;
                          setGuests(Math.max(1, Math.min(200, val)));
                        }}
                        className="w-20 px-2.5 py-1 bg-[#0B1F33] border border-[#C9973D]/50 rounded-lg text-right font-mono font-bold text-sm text-[#D6B56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                      />
                      <span className="text-xs font-semibold text-[#F5EBDD]/70 font-sans">
                        {guests === 1 ? 'persona' : 'personas'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 pb-1 flex-wrap">
                    <span className="text-[11px] text-[#F5EBDD]/50 mr-1">Rápido:</span>
                    {[1, 2, 4, 10, 20, 50, 100, 200].map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setGuests(qty)}
                        className={`px-2.5 py-1 text-xs font-mono rounded-lg border transition-all cursor-pointer ${
                          guests === qty
                            ? 'bg-[#C9973D] text-black font-bold border-[#C9973D] shadow-sm shadow-[#C9973D]/30'
                            : 'bg-[#0B1F33] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                        }`}
                      >
                        {qty === 1 ? '1p' : qty === 2 ? '2p' : `${qty}p`}
                      </button>
                    ))}
                  </div>

                  <input
                    type="range"
                    min="1"
                    max="200"
                    step="1"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full h-2.5 bg-[#0B1F33] rounded-lg appearance-none cursor-pointer accent-[#C9973D]"
                  />
                  <div className="flex justify-between text-[11px] text-[#F5EBDD]/50 font-mono">
                    <span>1 (Individual)</span>
                    <span>20 (Reunión)</span>
                    <span>50 (Fiesta)</span>
                    <span>100 (Evento)</span>
                    <span>200 (Gran Banquete)</span>
                  </div>

                  {guests >= 30 && (
                    <div className="p-3 rounded-xl bg-[#0B1F33]/60 border border-[#C9973D]/30 flex items-center gap-2.5 text-xs text-[#D6B56A]">
                      <Sparkles className="w-4 h-4 shrink-0 text-[#C9973D]" />
                      <span>
                        Gran evento ({guests} personas): Incluye empaques térmicos sellados de alta capacidad y asesoría especializada para celebraciones corporativas o familiares masivas.
                      </span>
                    </div>
                  )}
                </div>

                {/* Traditional Step 3: Menu Tier Selection */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold block">
                    3. Elige el estilo del Menú
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {(Object.keys(tierPrices) as MenuTierKey[]).map((key) => {
                      const t = tierPrices[key];
                      const isSelected = tier === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTier(key)}
                          className={`p-4 rounded-2xl text-left border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] flex flex-col justify-between ${
                            isSelected
                              ? 'bg-[#0B1F33] border-[#C9973D] shadow-lg shadow-[#C9973D]/20 ring-1 ring-[#C9973D]'
                              : 'bg-black/60 border-white/10 hover:border-white/30 text-[#F5EBDD]/70 hover:bg-black/80'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1 mb-2">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#D6B56A]">
                                {t.badge}
                              </span>
                              {isSelected && (
                                <span className="w-2 h-2 rounded-full bg-[#C9973D]" />
                              )}
                            </div>
                            <span className="text-xs font-bold text-[#F5EBDD] block font-sans leading-snug">
                              {t.name}
                            </span>
                            <p className="text-[11px] text-[#F5EBDD]/65 mt-1.5 leading-relaxed">
                              {t.description}
                            </p>
                          </div>
                          <div className="mt-4 pt-2.5 border-t border-white/10 flex items-baseline justify-between">
                            <span className="text-[10px] text-[#C9973D] uppercase font-mono tracking-wide">
                              Por persona
                            </span>
                            <span className="text-sm font-bold font-mono text-[#D6B56A] tabular-nums whitespace-nowrap">
                              {formatShortCOP(t.pricePerGuest)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Traditional Step 4: Complementos */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold block">
                    4. Complementos para la mesa
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0B1F33]/40 border border-white/10 cursor-pointer hover:border-[#C9973D]/40 transition-colors">
                      <input
                        type="checkbox"
                        checked={includesDrinks}
                        onChange={(e) => setIncludesDrinks(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#C9973D]"
                      />
                      <div className="text-left">
                        <span className="text-xs font-medium text-[#F5EBDD] block">
                          Bebidas Naturales o Sangría (+{formatShortCOP(10000)}/p)
                        </span>
                        <span className="text-[10px] text-[#F5EBDD]/60">
                          Jugo de maracuyá de 1L o sangría costera macerada
                        </span>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0B1F33]/40 border border-white/10 cursor-pointer hover:border-[#C9973D]/40 transition-colors">
                      <input
                        type="checkbox"
                        checked={includesExtraPatacones}
                        onChange={(e) => setIncludesExtraPatacones(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#C9973D]"
                      />
                      <div className="text-left">
                        <span className="text-xs font-medium text-[#F5EBDD] block">
                          Extra Patacones y Salsas (+{formatShortCOP(30000)})
                        </span>
                        <span className="text-[10px] text-[#F5EBDD]/60">
                          Canasta grande de chifles y patacones con salsas caseras
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              </>
            )}

            {/* Shared Step 5: Date, Time & Zone */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <label className="text-xs uppercase tracking-wider text-[#C9973D] font-semibold block">
                5. Coordinación de Fecha y Lugar
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] text-[#F5EBDD]/70 block mb-1">
                    Fecha del Evento
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-[#0B1F33] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#F5EBDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-[#F5EBDD]/70 block mb-1">Hora Deseada</label>
                  <input
                    type="time"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    className="w-full bg-[#0B1F33] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#F5EBDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-[#F5EBDD]/70 block mb-1">
                    Sector de Entrega
                  </label>
                  <select
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    className="w-full bg-[#0B1F33] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#F5EBDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                  >
                    {zonesList.map((z) => (
                      <option key={z} value={z} className="bg-black text-white">
                        {z}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-1">
                <label className="text-[11px] text-[#F5EBDD]/70 block mb-1">
                  Notas o requerimientos especiales (opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej: alergias, dirección aproximada, cantidad exacta de litros..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#0B1F33] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#F5EBDD] placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Live Quotation Summary Card (Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6 text-left">
            <div className="rounded-3xl p-6 sm:p-8 bg-[#000000] border-2 border-[#C9973D]/60 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#C9973D] font-bold block">
                    {quoterMode === 'navidad'
                      ? 'Resumen · Especial Navidad 2026'
                      : 'Resumen Estimado'}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5EBDD] mt-0.5">
                    {quoterMode === 'navidad' ? christmasOccasion : occasion} ({guests}{' '}
                    {guests === 1 ? 'persona' : 'personas'})
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full border border-[#C9973D]/50 overflow-hidden bg-black shrink-0">
                  <img
                    src={BRAND_INFO.logoUrl}
                    alt="Logo Sello"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {quoterMode === 'navidad' ? (
                <>
                  {/* Christmas Summary Breakdown */}
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-[#0B1F33]/55 border border-[#C9973D]/30 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#F5EBDD]">
                          {selectedChristmasOption.name}
                        </span>
                        <span className="text-[11px] font-serif italic text-[#D6B56A] shrink-0">
                          {selectedChristmasOption.serves}
                        </span>
                      </div>
                      <ul className="space-y-1 pt-1">
                        {selectedChristmasOption.includes.map((inc, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#F5EBDD]/80"
                          >
                            <Check className="w-3.5 h-3.5 text-[#C9973D] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] uppercase tracking-wider text-[#C9973D] font-semibold block">
                        Tu personalización
                      </span>
                      {getChristmasSelectionLines().map((line, i) => (
                        <div
                          key={i}
                          className="text-xs text-[#F5EBDD]/85 flex items-start gap-2 leading-relaxed"
                        >
                          <span className="text-[#C9973D]">•</span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/10 space-y-1 text-[11px] text-[#F5EBDD]/70">
                      <div className="flex justify-between gap-2">
                        <span>Reserva de agenda</span>
                        <span className="text-[#D6B56A] font-medium">Abono 60% · Saldo 40%</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span>Domicilio según zona</span>
                        <span className="text-[#F5EBDD]/85">Costo adicional por sector</span>
                      </div>
                    </div>
                  </div>

                  {/* Christmas Price Callout */}
                  <div className="pt-4 border-t border-[#C9973D]/30 flex items-end justify-between gap-3">
                    {selectedChristmasOption.price ? (
                      <>
                        <div>
                          <span className="text-xs uppercase tracking-wider text-[#F5EBDD]/70 block">
                            {selectedChristmasOption.pricePerPerson
                              ? 'Valor del Combo'
                              : 'Valor Seleccionado'}
                          </span>
                          <span className="text-[11px] font-mono text-[#C9973D] tabular-nums block">
                            {selectedChristmasOption.pricePerPerson
                              ? `${formatShortCOP(selectedChristmasOption.pricePerPerson)} c/p · `
                              : ''}
                            Abono 60%: {formatShortCOP(Math.round(selectedChristmasOption.price * 0.6))}
                          </span>
                          {(extraLitroCeviche || extraPicadaNavidad) && (
                            <span className="text-[10px] text-[#F5EBDD]/60 block mt-0.5">
                              + Adicionales seleccionados por confirmar
                            </span>
                          )}
                        </div>
                        <span className="text-2xl sm:text-3xl font-bold font-mono text-[#D6B56A] tabular-nums text-right shrink-0">
                          {formatShortCOP(selectedChristmasOption.price)}
                        </span>
                      </>
                    ) : (
                      <>
                        <div>
                          <span className="text-xs uppercase tracking-wider text-[#F5EBDD]/70 block">
                            Valor Especial de Temporada
                          </span>
                          <span className="text-[11px] text-[#C9973D]">
                            Cotización exacta según cantidad y fecha
                          </span>
                        </div>
                        <span className="text-sm sm:text-base font-bold text-[#D6B56A] text-right shrink-0">
                          A consultar
                        </span>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* Traditional Itemized Calculation */}
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="flex justify-between text-[#F5EBDD]/80">
                      <span>
                        {selectedTier.name} ({guests}x)
                      </span>
                      <span className="font-mono tabular-nums text-[#F5EBDD] font-semibold">
                        {formatShortCOP(baseCost)}
                      </span>
                    </div>

                    {includesDrinks && (
                      <div className="flex justify-between text-[#F5EBDD]/80">
                        <span>Bebidas / Maridaje artesanal ({guests}x)</span>
                        <span className="font-mono tabular-nums text-[#F5EBDD] font-semibold">
                          {formatShortCOP(drinkCost)}
                        </span>
                      </div>
                    )}

                    {includesExtraPatacones && (
                      <div className="flex justify-between text-[#F5EBDD]/80">
                        <span>Canasta extra de Patacones y Salsas</span>
                        <span className="font-mono tabular-nums text-[#F5EBDD] font-semibold">
                          {formatShortCOP(pataconesCost)}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-[#0F6B7A] pt-2 border-t border-white/5 text-xs">
                      <span>Empaque térmico de gala con sello</span>
                      <span>Incluido</span>
                    </div>
                  </div>

                  {/* Grand Total */}
                  <div className="pt-4 border-t border-[#C9973D]/30 flex items-end justify-between">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-[#F5EBDD]/70 block">
                        Total Estimado
                      </span>
                      <span className="text-[11px] text-[#C9973D]">
                        ~{formatShortCOP(Math.round(totalCost / guests))} / persona
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl sm:text-3xl font-bold font-mono text-[#D6B56A] tabular-nums">
                        {formatShortCOP(totalCost)}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* Instant WhatsApp Action Button */}
              <div className="space-y-3 pt-2">
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold text-black bg-[#C9973D] hover:bg-[#D6B56A] active:scale-[0.98] rounded-xl shadow-lg shadow-[#C9973D]/25 transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>
                    {quoterMode === 'navidad'
                      ? 'Cotizar Menú Navideño por WhatsApp'
                      : 'Enviar Cotización por WhatsApp'}
                  </span>
                </a>

                <p className="text-[11px] text-center text-[#F5EBDD]/60 leading-tight">
                  Te responderemos al instante con la confirmación de agenda y el valor final para tu fecha.
                </p>
              </div>

              {/* Alternative Quick Contact Form */}
              {!submitted ? (
                <form onSubmit={handleSubmit} className="pt-4 border-t border-white/10 space-y-3">
                  <span className="text-xs font-semibold text-[#F5EBDD] block">
                    O solicita que te contactemos nosotros:
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Tu Nombre completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#0B1F33] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5EBDD] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9973D]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Número de WhatsApp o Teléfono"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#0B1F33] border border-white/10 rounded-lg px-3 py-2 text-xs text-[#F5EBDD] placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9973D]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 px-3 text-xs font-medium text-[#F5EBDD] bg-[#0B1F33] hover:bg-[#0F6B7A] border border-white/10 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#C9973D]" />
                    <span>Guardar y Solicitar Llamada</span>
                  </button>
                </form>
              ) : (
                <div className="p-4 rounded-xl bg-[#0F6B7A]/20 border border-[#0F6B7A] text-left space-y-1 text-xs text-[#F5EBDD]">
                  <div className="flex items-center gap-1.5 font-bold text-[#D6B56A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0F6B7A]" />
                    <span>¡Solicitud recibida con éxito!</span>
                  </div>
                  <p className="text-[11px] text-[#F5EBDD]/80">
                    Nos pondremos en contacto contigo al teléfono {phone} para afinar los detalles de tu menú.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
