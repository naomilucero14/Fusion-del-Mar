import React, { useState, useEffect } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  CalendarClock,
  CreditCard,
  Package,
  Phone,
  BookOpen,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import {
  CHRISTMAS_BROCHURE_PAGES,
  CHRISTMAS_COMBOS,
  CHRISTMAS_DISH_IMAGES,
  CERDO_SAUCES,
  CERDO_SIDES,
  CERDO_SALADS,
  RESERVATION_RULES,
  BrochurePage,
} from '../data/christmasMenuData';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

type TabId = 'picar' | 'cerdo' | 'combos' | 'reservas' | 'folleto';

const LIGHTBOX_GALLERY_ITEMS: BrochurePage[] = [
  ...CHRISTMAS_BROCHURE_PAGES,
  {
    id: 'foto-picada',
    title: 'Picada Fusión del Mar · Fotografía Gourmet',
    subtitle: 'Camarones, anillos de calamar y trozos de pescado con patacones y yuca frita',
    image: CHRISTMAS_DISH_IMAGES.picada,
  },
  {
    id: 'foto-ceviche',
    title: 'Cóctel de Camarón y Ceviche · Fotografía Gourmet',
    subtitle: 'Disponibles por litro o en vasitos individuales con galletas o chips de plátano verde',
    image: CHRISTMAS_DISH_IMAGES.cevicheCoctel,
  },
  {
    id: 'foto-cerdo',
    title: 'Cerdo Festivo Horneado · Fotografía Gourmet',
    subtitle: 'Corte jugoso horneado lentamente con glaseado brillante y acompañamientos navideños',
    image: CHRISTMAS_DISH_IMAGES.cerdoFestivo,
  },
  {
    id: 'foto-novena',
    title: 'Combo Novena · Mesa de Celebración (6 a 8 personas)',
    subtitle: '1 Picada Fusión del Mar Grande + 1 litro de Cóctel de Camarón + patacones y galletas',
    image: CHRISTMAS_DISH_IMAGES.comboNovena,
  },
  {
    id: 'foto-familiar',
    title: 'Cena Familiar · Banquete Navideño (10 a 12 personas)',
    subtitle: '2,5 kg de Cerdo Festivo Horneado + 2 acompañamientos + 1 litro de Ceviche',
    image: CHRISTMAS_DISH_IMAGES.cenaFamiliar,
  },
  {
    id: 'foto-empresarial',
    title: 'Combo Empresarial · Catering Festivo (15+ personas)',
    subtitle: '15 vasitos de cóctel/ceviche + 2 Picadas Grandes + Cerdo Festivo en porciones',
    image: CHRISTMAS_DISH_IMAGES.comboEmpresarial,
  },
];

export const SeasonalChristmasMenu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('picar');

  // Interactive selectors for "Para Picar y Compartir"
  const [picadaSize, setPicadaSize] = useState<
    'Mediana: ideal para 4 a 5 personas' | 'Grande: ideal para 8 a 10 personas'
  >('Grande: ideal para 8 a 10 personas');
  const [picadaStyle, setPicadaStyle] = useState<'Apanados y crocantes' | 'Al ajillo'>(
    'Apanados y crocantes'
  );
  const [cevicheDish, setCevicheDish] = useState<
    'Cóctel de Camarón Tradicional' | 'Ceviche de Camarón o Mixto'
  >('Cóctel de Camarón Tradicional');
  const [cevicheFormat, setCevicheFormat] = useState<'Por litro' | 'En vasitos individuales'>(
    'Por litro'
  );
  const [cevicheSide, setCevicheSide] = useState<'Galletas de soda' | 'Chips de plátano verde'>(
    'Chips de plátano verde'
  );

  // Interactive selectors for "Cerdo Festivo Horneado" (1 sauce + 1 side + 1 salad)
  const [selectedSauce, setSelectedSauce] = useState<string>(CERDO_SAUCES[0].name);
  const [selectedSide, setSelectedSide] = useState<string>(CERDO_SIDES[0]);
  const [selectedSalad, setSelectedSalad] = useState<string>(CERDO_SALADS[0].name);

  // Lightbox state (index into LIGHTBOX_GALLERY_ITEMS, or null when closed)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLightboxZoomed, setIsLightboxZoomed] = useState(false);

  const openLightbox = (index: number) => {
    setIsLightboxZoomed(false);
    setLightboxIndex(index);
  };

  const openLightboxById = (id: string) => {
    const idx = LIGHTBOX_GALLERY_ITEMS.findIndex((item) => item.id === id);
    openLightbox(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setIsLightboxZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setIsLightboxZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % LIGHTBOX_GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setIsLightboxZoomed(false);
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + LIGHTBOX_GALLERY_ITEMS.length) % LIGHTBOX_GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const tabs: { id: TabId; label: string; pageIndex: number }[] = [
    { id: 'picar', label: 'Para Picar y Compartir', pageIndex: 1 },
    { id: 'cerdo', label: 'Cerdo Festivo Horneado', pageIndex: 2 },
    { id: 'combos', label: 'Combos Todo en Uno', pageIndex: 3 },
    { id: 'reservas', label: 'Información y Reservas', pageIndex: 4 },
    { id: 'folleto', label: 'Ver Folleto Completo', pageIndex: 0 },
  ];

  const activePageIndex = tabs.find((t) => t.id === activeTab)?.pageIndex ?? 0;
  const activeBrochurePage = CHRISTMAS_BROCHURE_PAGES[activePageIndex];

  const buildWhatsAppLink = (message: string) =>
    `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;

  const handleComboWhatsApp = (comboName: string, serves: string) =>
    buildWhatsAppLink(
      `¡Hola Fusión del Mar! Quisiera consultar precio y reservar del Menú Especial Navidad y Fin de Año 2026:\n\n• Paquete: ${comboName} (${serves})\n• Fecha y hora deseada de entrega: [indicar fecha]\n\n¿Me podrían compartir el valor y disponibilidad para agendar? Gracias.`
    );

  const picadaWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar del Menú Especial Navidad y Fin de Año 2026:\n\n• Plato: Picada Fusión del Mar\n• Tamaño: ${picadaSize}\n• Preparación: ${picadaStyle}\n• Fecha y hora de entrega: [indicar fecha]\n\n¿Me confirman el precio y disponibilidad? Gracias.`
  );

  const cevicheWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar del Menú Especial Navidad y Fin de Año 2026:\n\n• Plato: ${cevicheDish}\n• Presentación: ${cevicheFormat}\n• Acompañamiento: ${cevicheSide}\n• Fecha y hora de entrega: [indicar fecha]\n\n¿Me confirman el precio y disponibilidad? Gracias.`
  );

  const cerdoWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar la Cena Navideña de Cerdo Festivo Horneado (Especial 2026):\n\n• Salsa elegida: ${selectedSauce}\n• Acompañante elegido: ${selectedSide}\n• Ensalada elegida: ${selectedSalad}\n• Cantidad de personas / Fecha de entrega: [indicar]\n\n¿Me confirman precio y disponibilidad para reservar? Gracias.`
  );

  const generalChristmasWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Vi el Menú Especial Navidad y Fin de Año 2026 y me gustaría recibir precios y disponibilidad para agendar mi pedido. ¡Gracias!`
  );

  const comboLightboxIdMap: Record<string, string> = {
    'combo-novena': 'foto-novena',
    'cena-familiar': 'foto-familiar',
    'combo-empresarial': 'foto-empresarial',
  };

  return (
    <section
      id="navidad"
      className="py-24 bg-gradient-to-b from-[#0B1F33] via-[#050B11] to-[#000000] border-t border-[#C9973D]/30 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#C9973D] font-semibold flex-wrap">
            <span>Edición Especial de Temporada</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>Barranquilla</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span>Agenda Abierta 2026</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EBDD] font-sans text-balance leading-tight">
            Especial Navidad y{' '}
            <span className="font-serif italic text-[#D6B56A] font-normal">
              Fin de Año 2026
            </span>
          </h2>

          <p className="font-serif italic text-lg sm:text-xl text-[#D6B56A]">
            “El sabor fresco del mar y los clásicos navideños, listos para disfrutar en tu mesa sin complicaciones.”
          </p>

          {/* Key seasonal booking dates strip */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#F5EBDD]/80">
            <span>Mínimo 4 días de anticipación</span>
            <span aria-hidden="true" className="text-[#C9973D]">
              ·
            </span>
            <span>24 dic: reservas hasta el 20 dic</span>
            <span aria-hidden="true" className="text-[#C9973D]">
              ·
            </span>
            <span>31 dic: reservas hasta el 27 dic</span>
          </div>
        </div>

        {/* Segmented Navigation Tabs */}
        <div className="mb-12 flex items-center justify-start md:justify-center overflow-x-auto pb-2 no-scrollbar">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#000000]/80 border border-[#C9973D]/25">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                    isActive
                      ? 'bg-[#C9973D] text-black font-semibold shadow-md shadow-[#C9973D]/25'
                      : 'text-[#F5EBDD]/80 hover:text-[#F5EBDD] hover:bg-[#0B1F33]/80'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 5: Full 5-Page Visual Brochure Gallery */}
        {activeTab === 'folleto' ? (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6 text-left">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#C9973D] font-semibold block">
                  Catálogo Oficial Ilustrado · 5 Páginas
                </span>
                <h3 className="text-2xl font-bold text-[#F5EBDD] font-sans mt-1">
                  Explora cada página del menú navideño
                </h3>
              </div>
              <a
                href={generalChristmasWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon className="w-4 h-4 text-black" />
                <span>Consultar precios por WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CHRISTMAS_BROCHURE_PAGES.map((page, idx) => (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="group rounded-2xl overflow-hidden bg-[#000000] border border-[#C9973D]/30 hover:border-[#C9973D]/80 transition-all duration-300 text-left flex flex-col cursor-pointer hover:-translate-y-1 shadow-xl shadow-black/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                >
                  <div className="relative w-full overflow-hidden bg-[#050B11] p-2">
                    <img
                      src={page.image}
                      alt={page.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain rounded-xl group-hover:scale-[1.015] transition-transform duration-500"
                    />
                    <div className="absolute bottom-4 right-4 w-9 h-9 rounded-lg bg-black/85 border border-[#C9973D]/60 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shadow-lg">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-5 space-y-1 border-t border-white/10">
                    <span className="text-[11px] font-mono text-[#C9973D] tabular-nums">
                      Página 0{idx + 1} de 05
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-[#F5EBDD] group-hover:text-[#D6B56A] transition-colors">
                      {page.title}
                    </h4>
                    <p className="text-xs text-[#F5EBDD]/65 font-light leading-relaxed">
                      {page.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Interactive 2-Column Editorial Split for Tabs 1–4 */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column (7 cols): Structured Interactive Content with Gourmet Dish Photography */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* TAB 1: COMBOS TODO EN UNO (PÁGINA 4) */}
              {activeTab === 'combos' && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-[#C9973D] font-semibold">
                      Los Favoritos
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#F5EBDD] font-sans">
                      Combos Todo en Uno
                    </h3>
                    <p className="font-serif italic text-base text-[#D6B56A]">
                      Todo lo que necesitas para celebrar, compartir y disfrutar sin complicaciones.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {CHRISTMAS_COMBOS.map((combo) => (
                      <div
                        key={combo.id}
                        className={`rounded-2xl overflow-hidden transition-all duration-200 ${
                          combo.featured
                            ? 'bg-[#0B1F33]/65 border border-[#C9973D]/60 shadow-xl shadow-black/60'
                            : 'bg-[#000000]/85 border border-white/10 hover:border-[#C9973D]/45'
                        }`}
                      >
                        {/* Gourmet Combo Photography Header */}
                        <button
                          type="button"
                          onClick={() => openLightboxById(comboLightboxIdMap[combo.id])}
                          className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#050B11] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                          aria-label={`Ver fotografía ampliada de ${combo.name}`}
                        >
                          <img
                            src={combo.image}
                            alt={`${combo.name} - Fusión del Mar Especial Navidad 2026`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                          <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3">
                            <div className="text-left">
                              <span className="text-xs font-serif italic text-[#D6B56A] block">
                                {combo.serves}
                              </span>
                              <h4 className="text-xl sm:text-2xl font-bold text-[#F5EBDD] font-sans">
                                {combo.name}
                              </h4>
                            </div>
                            <span className="w-8 h-8 rounded-lg bg-black/75 border border-[#C9973D]/50 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shrink-0">
                              <Maximize2 className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </button>

                        <div className="p-6 sm:p-7">
                          <p className="text-xs sm:text-sm text-[#F5EBDD]/80 font-light leading-relaxed">
                            {combo.description}
                          </p>

                          <div className="mt-4 space-y-2">
                            <span className="text-[11px] uppercase tracking-wider text-[#C9973D] font-semibold block">
                              Incluye
                            </span>
                            <ul className="space-y-1.5">
                              {combo.includes.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5EBDD]/90"
                                >
                                  <Check className="w-4 h-4 text-[#C9973D] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs text-[#F5EBDD]/70">
                              Agenda con 4 días de anticipación · Abono del 60%
                            </span>
                            <a
                              href={handleComboWhatsApp(combo.name, combo.serves)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                              <WhatsAppIcon className="w-4 h-4 text-black" />
                              <span>Consultar {combo.name}</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="font-serif italic text-sm sm:text-base text-[#D6B56A] pt-1">
                    “Compartir sabe mejor cuando se celebra con sabor.”
                  </p>
                </div>
              )}

              {/* TAB 2: PARA PICAR Y COMPARTIR (PÁGINA 2) */}
              {activeTab === 'picar' && (
                <div className="space-y-8">
                  <div className="space-y-1.5">
                    <span className="text-xs uppercase tracking-widest text-[#C9973D] font-semibold">
                      Para Picar y Compartir
                    </span>
                    <p className="font-serif italic text-base text-[#D6B56A]">
                      El sabor perfecto para tus novenas, reuniones y celebraciones.
                    </p>
                  </div>

                  {/* Picada Fusión del Mar */}
                  <div className="rounded-2xl overflow-hidden bg-[#000000]/85 border border-[#C9973D]/35">
                    <button
                      type="button"
                      onClick={() => openLightboxById('foto-picada')}
                      className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#050B11] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                      aria-label="Ver fotografía ampliada de Picada Fusión del Mar"
                    >
                      <img
                        src={CHRISTMAS_DISH_IMAGES.picada}
                        alt="Picada Fusión del Mar gourmet con camarones, calamar, pescado, patacones y yuca frita"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3">
                        <div className="text-left">
                          <span className="text-[11px] uppercase tracking-widest text-[#C9973D] font-semibold block">
                            Especial Novenas y Reuniones
                          </span>
                          <h3 className="text-2xl font-bold text-[#F5EBDD] font-sans">
                            Picada Fusión del Mar
                          </h3>
                        </div>
                        <span className="w-8 h-8 rounded-lg bg-black/75 border border-[#C9973D]/50 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shrink-0">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <div className="p-6 sm:p-7 space-y-5">
                      <div className="space-y-2">
                        <p className="text-sm text-[#F5EBDD]/85 font-light leading-relaxed">
                          Una deliciosa combinación de sabores del mar: camarones, anillos de calamar y trozos de pescado, preparados apanados y crocantes o al ajillo.
                        </p>
                        <p className="text-sm text-[#F5EBDD]/75 font-light leading-relaxed">
                          Acompañada de patacones crocantes, yuca frita y salsa o ensalada de la casa.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10">
                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Tamaños disponibles
                          </span>
                          <div className="flex flex-col gap-2">
                            {(
                              [
                                'Mediana: ideal para 4 a 5 personas',
                                'Grande: ideal para 8 a 10 personas',
                              ] as const
                            ).map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setPicadaSize(sz)}
                                className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-left font-medium transition-colors cursor-pointer border ${
                                  picadaSize === sz
                                    ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                    : 'bg-[#0B1F33]/60 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Preparación
                          </span>
                          <div className="flex flex-col gap-2">
                            {(['Apanados y crocantes', 'Al ajillo'] as const).map((style) => (
                              <button
                                key={style}
                                type="button"
                                onClick={() => setPicadaStyle(style)}
                                className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm text-left font-medium transition-colors cursor-pointer border ${
                                  picadaStyle === style
                                    ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                    : 'bg-[#0B1F33]/60 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                                }`}
                              >
                                {style}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-[#F5EBDD]/65">
                          {picadaSize} · {picadaStyle}
                        </span>
                        <a
                          href={picadaWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-black" />
                          <span>Reservar Picada</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Ceviches y Cócteles */}
                  <div className="rounded-2xl overflow-hidden bg-[#000000]/85 border border-white/10">
                    <button
                      type="button"
                      onClick={() => openLightboxById('foto-ceviche')}
                      className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#050B11] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                      aria-label="Ver fotografía ampliada de Ceviches y Cócteles"
                    >
                      <img
                        src={CHRISTMAS_DISH_IMAGES.cevicheCoctel}
                        alt="Cóctel de Camarón Tradicional y Ceviche de Camarón o Mixto Fusión del Mar"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3">
                        <div className="text-left">
                          <span className="font-serif italic text-xs sm:text-sm text-[#D6B56A] block">
                            Disponibles por litro o en vasitos individuales
                          </span>
                          <h3 className="text-2xl font-bold text-[#F5EBDD] font-sans">
                            Ceviches y Cócteles
                          </h3>
                        </div>
                        <span className="w-8 h-8 rounded-lg bg-black/75 border border-[#C9973D]/50 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shrink-0">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <div className="p-6 sm:p-7 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={() => setCevicheDish('Cóctel de Camarón Tradicional')}
                          className={`p-4 rounded-xl text-left transition-all cursor-pointer border ${
                            cevicheDish === 'Cóctel de Camarón Tradicional'
                              ? 'bg-[#0B1F33] border-[#C9973D]'
                              : 'bg-[#050B11] border-white/10 hover:border-[#C9973D]/40'
                          }`}
                        >
                          <h4 className="text-sm sm:text-base font-bold text-[#D6B56A]">
                            Cóctel de Camarón Tradicional
                          </h4>
                          <p className="text-xs text-[#F5EBDD]/75 font-light mt-1.5 leading-relaxed">
                            Camarones frescos bañados en nuestra salsa especial, con vegetales finamente cortados, un toque de limón, cilantro y aguacate.
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCevicheDish('Ceviche de Camarón o Mixto')}
                          className={`p-4 rounded-xl text-left transition-all cursor-pointer border ${
                            cevicheDish === 'Ceviche de Camarón o Mixto'
                              ? 'bg-[#0B1F33] border-[#C9973D]'
                              : 'bg-[#050B11] border-white/10 hover:border-[#C9973D]/40'
                          }`}
                        >
                          <h4 className="text-sm sm:text-base font-bold text-[#D6B56A]">
                            Ceviche de Camarón o Mixto
                          </h4>
                          <p className="text-xs text-[#F5EBDD]/75 font-light mt-1.5 leading-relaxed">
                            Una fresca combinación de pescado y camarones marinados en limón, acompañados de cebolla morada, cilantro, maíz tostado, aguacate y vegetales cortados en juliana.
                          </p>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Presentación
                          </span>
                          <div className="flex gap-2">
                            {(['Por litro', 'En vasitos individuales'] as const).map((fmt) => (
                              <button
                                key={fmt}
                                type="button"
                                onClick={() => setCevicheFormat(fmt)}
                                className={`flex-1 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer border whitespace-nowrap ${
                                  cevicheFormat === fmt
                                    ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                    : 'bg-[#0B1F33]/60 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                                }`}
                              >
                                {fmt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            Todos incluyen
                          </span>
                          <div className="flex gap-2">
                            {(['Galletas de soda', 'Chips de plátano verde'] as const).map(
                              (side) => (
                                <button
                                  key={side}
                                  type="button"
                                  onClick={() => setCevicheSide(side)}
                                  className={`flex-1 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer border whitespace-nowrap ${
                                    cevicheSide === side
                                      ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                      : 'bg-[#0B1F33]/60 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                                  }`}
                                >
                                  {side}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-[#F5EBDD]/65">
                          {cevicheDish} · {cevicheFormat}
                        </span>
                        <a
                          href={cevicheWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-black" />
                          <span>Pedir por WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: CERDO FESTIVO HORNEADO (PÁGINA 3) */}
              {activeTab === 'cerdo' && (
                <div className="rounded-2xl overflow-hidden bg-[#000000]/85 border border-[#C9973D]/35">
                  <button
                    type="button"
                    onClick={() => openLightboxById('foto-cerdo')}
                    className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#050B11] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                    aria-label="Ver fotografía ampliada de Cerdo Festivo Horneado"
                  >
                    <img
                      src={CHRISTMAS_DISH_IMAGES.cerdoFestivo}
                      alt="Cerdo Festivo Horneado con acabado brillante en salsa navideña Fusión del Mar"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-3">
                      <div className="text-left">
                        <span className="text-[11px] uppercase tracking-widest text-[#C9973D] font-semibold block">
                          Cenas Navideñas · Plato Fuerte
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-bold text-[#F5EBDD] font-sans">
                          Cerdo Festivo Horneado
                        </h3>
                      </div>
                      <span className="w-9 h-9 rounded-lg bg-black/75 border border-[#C9973D]/50 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shrink-0">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </button>

                  <div className="p-6 sm:p-8 space-y-6">
                    <p className="text-sm text-[#F5EBDD]/85 font-light leading-relaxed border-b border-white/10 pb-5">
                      Disfruta de un jugoso corte de cerdo, horneado lentamente para lograr una textura suave, tierna y llena de sabor. El complemento perfecto para una celebración inolvidable.
                    </p>

                    {/* Step 1: Elige tu salsa favorita */}
                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-wider text-[#D6B56A] font-semibold block">
                        1. Elige tu salsa favorita
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {CERDO_SAUCES.map((sauce) => {
                          const active = selectedSauce === sauce.name;
                          return (
                            <button
                              key={sauce.name}
                              type="button"
                              onClick={() => setSelectedSauce(sauce.name)}
                              className={`p-3.5 rounded-xl text-left transition-all cursor-pointer border ${
                                active
                                  ? 'bg-[#C9973D] text-black border-[#C9973D]'
                                  : 'bg-[#0B1F33]/50 text-[#F5EBDD] border-white/10 hover:border-[#C9973D]/50'
                              }`}
                            >
                              <span className="text-xs sm:text-sm font-bold block">
                                {sauce.name}
                              </span>
                              <span
                                className={`text-[11px] block mt-1 ${
                                  active ? 'text-black/80' : 'text-[#F5EBDD]/65'
                                }`}
                              >
                                {sauce.note}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: 1 acompañante a elección */}
                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-wider text-[#D6B56A] font-semibold block">
                        2. Acompañamientos incluidos · 1 acompañante a elección
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {CERDO_SIDES.map((side) => {
                          const active = selectedSide === side;
                          return (
                            <button
                              key={side}
                              type="button"
                              onClick={() => setSelectedSide(side)}
                              className={`p-3.5 rounded-xl text-left text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                                active
                                  ? 'bg-[#0B1F33] text-[#D6B56A] border-[#C9973D] font-semibold'
                                  : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                              }`}
                            >
                              {side}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 3: Además, elige tu ensalada favorita */}
                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-wider text-[#D6B56A] font-semibold block">
                        3. Además, elige tu ensalada favorita
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {CERDO_SALADS.map((salad) => {
                          const active = selectedSalad === salad.name;
                          return (
                            <button
                              key={salad.name}
                              type="button"
                              onClick={() => setSelectedSalad(salad.name)}
                              className={`p-3.5 rounded-xl text-left transition-all cursor-pointer border ${
                                active
                                  ? 'bg-[#0B1F33] text-[#F5EBDD] border-[#C9973D]'
                                  : 'bg-[#050B11] text-[#F5EBDD]/80 border-white/10 hover:border-[#C9973D]/40'
                              }`}
                            >
                              <span
                                className={`text-xs sm:text-sm font-bold block ${
                                  active ? 'text-[#D6B56A]' : 'text-[#F5EBDD]'
                                }`}
                              >
                                {salad.name}
                              </span>
                              <span className="text-[11px] text-[#F5EBDD]/65 block mt-1">
                                {salad.description}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Closing quote & WhatsApp CTA */}
                    <div className="pt-5 border-t border-white/10 space-y-4">
                      <p className="font-serif italic text-sm sm:text-base text-[#D6B56A]">
                        “Una cena llena de sabor, tradición y ese toque especial que merece tu Navidad.”
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-0.5 text-xs text-[#F5EBDD]/75">
                          <span className="text-[#C9973D] font-semibold block">
                            Tu selección personalizada:
                          </span>
                          <p>
                            Salsa {selectedSauce} · {selectedSide} · {selectedSalad}
                          </p>
                        </div>
                        <a
                          href={cerdoWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-black" />
                          <span>Reservar Cena Navideña</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: INFORMACIÓN Y RESERVAS (PÁGINA 5) */}
              {activeTab === 'reservas' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-[#C9973D] font-semibold">
                      Condiciones de Temporada 2026
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#F5EBDD] font-sans">
                      Información y Reservas
                    </h3>
                    <p className="text-sm text-[#F5EBDD]/75 font-light">
                      Queremos que disfrutes de nuestras preparaciones sin complicaciones. Ten en cuenta estas fechas y condiciones para agendar tu pedido navideño.
                    </p>
                  </div>

                  <div className="divide-y divide-white/10 rounded-2xl bg-[#000000]/85 border border-[#C9973D]/30 overflow-hidden">
                    {RESERVATION_RULES.map((rule, idx) => {
                      const icons = [
                        <Phone key="phone" className="w-5 h-5 text-[#C9973D]" />,
                        <CalendarClock key="cal" className="w-5 h-5 text-[#C9973D]" />,
                        <CalendarClock key="close" className="w-5 h-5 text-[#D6B56A]" />,
                        <CreditCard key="pay" className="w-5 h-5 text-[#C9973D]" />,
                        <Package key="pack" className="w-5 h-5 text-[#0F6B7A]" />,
                      ];
                      return (
                        <div key={rule.title} className="p-5 sm:p-6 flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-[#0B1F33] border border-[#C9973D]/30 flex items-center justify-center shrink-0 mt-0.5">
                            {icons[idx]}
                          </div>
                          <div className="space-y-1.5 flex-1">
                            <h4 className="text-sm sm:text-base font-bold text-[#D6B56A] font-sans">
                              {rule.title}
                            </h4>
                            {rule.detail && (
                              <p className="text-xs sm:text-sm text-[#F5EBDD]/85 font-light leading-relaxed">
                                {rule.detail}
                              </p>
                            )}
                            {rule.bullets && (
                              <ul className="space-y-1.5 pt-0.5">
                                {rule.bullets.map((b, i) => (
                                  <li
                                    key={i}
                                    className="text-xs sm:text-sm text-[#F5EBDD]/85 font-light leading-relaxed flex items-start gap-2"
                                  >
                                    <span className="text-[#C9973D] mt-0.5">•</span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <p className="font-serif italic text-sm sm:text-base text-[#D6B56A]">
                      “Compartir sabe mejor cuando se celebra con sabor.”
                    </p>
                    <a
                      href={generalChristmasWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-black" />
                      <span>Agendar al {BRAND_INFO.phone}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column (5 cols): Official Visual Brochure Preview (Uncropped) + 5-Page Switcher */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
              <button
                type="button"
                onClick={() => openLightbox(activePageIndex)}
                className="group relative block w-full rounded-2xl overflow-hidden border border-[#C9973D]/45 bg-[#050B11] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_30px_-10px_rgba(201,151,61,0.22)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                aria-label={`Ampliar imagen: ${activeBrochurePage.title}`}
              >
                <div className="w-full overflow-hidden rounded-xl bg-black">
                  <img
                    src={activeBrochurePage.image}
                    alt={activeBrochurePage.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain group-hover:scale-[1.015] transition-transform duration-500"
                  />
                </div>
                <div className="mt-2.5 px-2 pb-1 flex items-center justify-between gap-3 text-left">
                  <div>
                    <span className="text-[11px] font-mono text-[#C9973D] block">
                      Folleto Oficial · Página 0{activePageIndex + 1} de 05
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#F5EBDD]">
                      Toca para ver en pantalla completa
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-[#C9973D] text-black flex items-center justify-center shrink-0 group-hover:bg-[#D6B56A] transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </button>

              {/* Quick 5-page visual strip */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#F5EBDD]/65">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#C9973D]" />
                    <span>Las 5 páginas del especial</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('folleto')}
                    className="text-[#D6B56A] hover:underline cursor-pointer font-medium"
                  >
                    Ver galería completa
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {CHRISTMAS_BROCHURE_PAGES.map((page, idx) => {
                    const isCurrent = idx === activePageIndex;
                    return (
                      <button
                        key={page.id}
                        type="button"
                        onClick={() => openLightbox(idx)}
                        title={page.title}
                        className={`relative aspect-[2/3] rounded-lg overflow-hidden border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                          isCurrent
                            ? 'border-[#C9973D] ring-1 ring-[#C9973D]/60 opacity-100'
                            : 'border-white/15 opacity-70 hover:opacity-100 hover:border-[#C9973D]/60'
                        }`}
                      >
                        <img
                          src={page.image}
                          alt={page.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Interactive Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Visor del Menú Especial Navidad y Fin de Año 2026"
          onClick={() => {
            setLightboxIndex(null);
            setIsLightboxZoomed(false);
          }}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-5xl flex items-center justify-between gap-4 pb-3 border-b border-white/10 text-left shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <span className="text-xs font-mono text-[#C9973D] tabular-nums block">
                Vista {String(lightboxIndex + 1).padStart(2, '0')} de{' '}
                {String(LIGHTBOX_GALLERY_ITEMS.length).padStart(2, '0')}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-[#F5EBDD] truncate">
                {LIGHTBOX_GALLERY_ITEMS[lightboxIndex].title}
              </h4>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsLightboxZoomed((prev) => !prev)}
                aria-label={isLightboxZoomed ? 'Alejar imagen' : 'Acercar imagen'}
                title={isLightboxZoomed ? 'Ajustar a pantalla' : 'Acercar detalle'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#0B1F33] border border-[#C9973D]/40 text-[#D6B56A] hover:border-[#C9973D] hover:text-[#F5EBDD] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isLightboxZoomed ? (
                  <>
                    <ZoomOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Ajustar</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-4 h-4" />
                    <span className="hidden sm:inline">Ampliar</span>
                  </>
                )}
              </button>
              <a
                href={generalChristmasWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-black" />
                <span>Reservar por WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  setIsLightboxZoomed(false);
                }}
                aria-label="Cerrar visor"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F5EBDD] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Image Stage with Prev / Next — Upgraded Framed Showcase */}
          <div
            className={`relative flex-1 w-full max-w-5xl flex items-center justify-center min-h-0 py-4 bg-[radial-gradient(circle_at_center,rgba(201,151,61,0.14),transparent_68%)] ${
              isLightboxZoomed ? 'overflow-y-auto items-start' : 'overflow-hidden'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setIsLightboxZoomed(false);
                setLightboxIndex(
                  (lightboxIndex - 1 + LIGHTBOX_GALLERY_ITEMS.length) %
                    LIGHTBOX_GALLERY_ITEMS.length
                );
              }}
              aria-label="Imagen anterior"
              className="fixed sm:absolute left-3 sm:left-2 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#050B11]/90 backdrop-blur-md border border-[#C9973D]/60 text-[#D6B56A] hover:bg-[#C9973D] hover:text-black transition-all shadow-lg shadow-black/70 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={LIGHTBOX_GALLERY_ITEMS[lightboxIndex].image}
              alt={LIGHTBOX_GALLERY_ITEMS[lightboxIndex].title}
              referrerPolicy="no-referrer"
              onClick={() => setIsLightboxZoomed((prev) => !prev)}
              className={`object-contain rounded-2xl border border-[#C9973D]/60 ring-1 ring-[#D6B56A]/45 ring-offset-4 ring-offset-[#050B11] bg-[#050B11] shadow-[0_28px_80px_-12px_rgba(0,0,0,0.95),0_0_50px_-10px_rgba(201,151,61,0.34)] brightness-[1.03] contrast-[1.05] saturate-[1.1] transition-all duration-300 ${
                isLightboxZoomed
                  ? 'w-full max-w-3xl h-auto max-h-none cursor-zoom-out my-2'
                  : 'max-h-[68vh] sm:max-h-[72vh] max-w-[88%] sm:max-w-[85%] w-auto h-auto cursor-zoom-in'
              }`}
            />

            <button
              type="button"
              onClick={() => {
                setIsLightboxZoomed(false);
                setLightboxIndex((lightboxIndex + 1) % LIGHTBOX_GALLERY_ITEMS.length);
              }}
              aria-label="Imagen siguiente"
              className="fixed sm:absolute right-3 sm:right-2 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#050B11]/90 backdrop-blur-md border border-[#C9973D]/60 text-[#D6B56A] hover:bg-[#C9973D] hover:text-black transition-all shadow-lg shadow-black/70 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Caption & Quick Filmstrip */}
          <div
            className="w-full max-w-5xl pt-3 border-t border-white/10 space-y-2.5 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs text-[#F5EBDD]/75 text-center truncate">
              {LIGHTBOX_GALLERY_ITEMS[lightboxIndex].subtitle}
            </p>
            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {LIGHTBOX_GALLERY_ITEMS.map((item, idx) => {
                const active = idx === lightboxIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openLightbox(idx)}
                    title={item.title}
                    className={`relative h-12 w-12 sm:h-14 sm:w-14 rounded-lg overflow-hidden border transition-all shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                      active
                        ? 'border-[#C9973D] ring-1 ring-[#D6B56A] opacity-100 scale-105'
                        : 'border-white/15 opacity-55 hover:opacity-95 hover:border-[#C9973D]/60'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
