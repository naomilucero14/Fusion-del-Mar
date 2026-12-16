import React, { useState, useEffect, useRef } from 'react';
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
  Download,
} from 'lucide-react';
import { BRAND_INFO, formatShortCOP } from '../data/brandData';
import {
  CHRISTMAS_BROCHURE_PAGES,
  CHRISTMAS_COMBOS,
  CHRISTMAS_DISH_IMAGES,
  CERDO_SAUCES,
  CERDO_SIDES,
  CERDO_SALADS,
  LOMOS_PERNILES_SAUCES,
  LOMOS_PERNILES_PRESENTATIONS,
  PERNILES_COMPLETOS_OPTIONS,
  RESERVATION_RULES,
  BrochurePage,
} from '../data/christmasMenuData';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

type TabId = 'picar' | 'cerdo' | 'lomos-perniles' | 'combos' | 'reservas' | 'folleto';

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
    subtitle: 'Disponibles por litros o en porciones individuales con galletas de soda o chips de plátano verde',
    image: CHRISTMAS_DISH_IMAGES.cevicheCoctel,
  },
  {
    id: 'foto-cerdo',
    title: 'Cerdo Festivo Horneado · Fotografía Gourmet',
    subtitle: 'Corte jugoso horneado lentamente con glaseado brillante y acompañamientos navideños',
    image: CHRISTMAS_DISH_IMAGES.cerdoFestivo,
  },
  {
    id: 'foto-lomos-perniles',
    title: 'Lomos y Perniles de Cerdo Horneados · Fotografía Gourmet',
    subtitle: 'Presentaciones por libras (4, 6, 8 y 10 lb) con glaseado artesanal y salsa a elección',
    image: CHRISTMAS_DISH_IMAGES.lomosPerniles,
  },
  {
    id: 'foto-pernil-completo',
    title: 'Perniles Completos Horneados · Fotografía Gourmet',
    subtitle: 'Pieza completa de 13,5 y 15 libras con o sin hueso para celebraciones de 28 a 40 personas',
    image: CHRISTMAS_DISH_IMAGES.pernilCompleto,
  },
  {
    id: 'foto-novena',
    title: 'Combo Novena · $280.000 ($35.000 c/p)',
    subtitle: 'Ideal para 6 a 8 personas · 1 Picada Grande + 1L Cóctel de Camarón + patacones y galletas',
    image: CHRISTMAS_DISH_IMAGES.comboNovena,
  },
  {
    id: 'foto-familiar',
    title: 'Cena Familiar · $560.000 ($56.000 c/p)',
    subtitle: 'Ideal para 10 a 12 personas · 2,5 kg de Cerdo Festivo Horneado + 2 acompañamientos + 1L Ceviche',
    image: CHRISTMAS_DISH_IMAGES.cenaFamiliar,
  },
  {
    id: 'foto-empresarial',
    title: 'Combo Empresarial · $975.000 ($65.000 c/p)',
    subtitle: 'Ideal para 15+ personas · 2 litros de cóctel o ceviche + 2 Picadas Grandes + Cerdo Festivo en porciones',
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
  const [cevicheLiters, setCevicheLiters] = useState<
    '1 litro' | '2 litros' | '3 litros' | 'Porciones individuales'
  >('1 litro');
  const [cevicheSide, setCevicheSide] = useState<'Galletas de soda' | 'Chips de plátano verde'>(
    'Chips de plátano verde'
  );

  // Interactive selectors for "Cerdo Festivo Horneado" (1 sauce + 1 side + 1 salad)
  const [selectedSauce, setSelectedSauce] = useState<string>(CERDO_SAUCES[0].name);
  const [selectedSide, setSelectedSide] = useState<string>(CERDO_SIDES[0]);
  const [selectedSalad, setSelectedSalad] = useState<string>(CERDO_SALADS[0].name);

  // Interactive selectors for "Lomos y Perniles" & "Perniles Completos"
  const [lomoPernilCut, setLomoPernilCut] = useState<'Lomo de Cerdo' | 'Pernil de Cerdo'>(
    'Lomo de Cerdo'
  );
  const [lomoPernilWeightId, setLomoPernilWeightId] = useState<string>(
    LOMOS_PERNILES_PRESENTATIONS[1].id
  );
  const [lomoPernilSauce, setLomoPernilSauce] = useState<string>(LOMOS_PERNILES_SAUCES[0]);
  const [pernilCompletoId, setPernilCompletoId] = useState<string>(
    PERNILES_COMPLETOS_OPTIONS[0].id
  );
  const [pernilCompletoBone, setPernilCompletoBone] = useState<'Con hueso' | 'Sin hueso'>(
    'Sin hueso'
  );
  const [pernilCompletoSauce, setPernilCompletoSauce] = useState<string>(
    LOMOS_PERNILES_SAUCES[0]
  );
  const [roastBrochureMode, setRoastBrochureMode] = useState<'lomos' | 'completos'>('lomos');
  const pernilesCompletosCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab !== 'lomos-perniles') return;
    const syncBrochureOnScroll = () => {
      const cardEl = pernilesCompletosCardRef.current;
      if (!cardEl) return;
      const rect = cardEl.getBoundingClientRect();
      const threshold = window.innerHeight * 0.55;
      setRoastBrochureMode(rect.top <= threshold ? 'completos' : 'lomos');
    };
    syncBrochureOnScroll();
    window.addEventListener('scroll', syncBrochureOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', syncBrochureOnScroll);
  }, [activeTab]);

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

  const handleDownloadBrochureImage = async (imageUrl: string, itemId: string) => {
    const cleanFilename = `Fusion-del-Mar-${itemId}-4K.jpg`;
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = cleanFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = imageUrl;
      fallbackLink.download = cleanFilename;
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    }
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
    {
      id: 'lomos-perniles',
      label: 'Lomos y Perniles',
      pageIndex: roastBrochureMode === 'completos' ? 4 : 3,
    },
    { id: 'combos', label: 'Combos Todo en Uno', pageIndex: 5 },
    { id: 'reservas', label: 'Información y Reservas', pageIndex: 6 },
    { id: 'folleto', label: 'Ver Folleto Completo', pageIndex: 0 },
  ];

  const activePageIndex = tabs.find((t) => t.id === activeTab)?.pageIndex ?? 0;
  const activeBrochurePage = CHRISTMAS_BROCHURE_PAGES[activePageIndex];
  const totalBrochurePagesLabel = String(CHRISTMAS_BROCHURE_PAGES.length).padStart(2, '0');

  const selectedLomoPernil =
    LOMOS_PERNILES_PRESENTATIONS.find((p) => p.id === lomoPernilWeightId) ??
    LOMOS_PERNILES_PRESENTATIONS[0];
  const selectedPernilCompleto =
    PERNILES_COMPLETOS_OPTIONS.find((p) => p.id === pernilCompletoId) ??
    PERNILES_COMPLETOS_OPTIONS[0];

  const buildWhatsAppLink = (message: string) =>
    `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;

  const handleComboWhatsApp = (
    comboName: string,
    serves: string,
    price: number,
    pricePerPerson: number
  ) =>
    buildWhatsAppLink(
      `¡Hola Fusión del Mar! Quisiera reservar del Menú Especial Navidad y Fin de Año 2026:\n\n• Paquete: ${comboName} (${serves})\n• Valor: ${formatShortCOP(price)} (${formatShortCOP(pricePerPerson)} c/p)\n• Fecha y hora deseada de entrega: [indicar fecha]\n\n¿Me confirman disponibilidad para agendar con el abono del 60%? Gracias.`
    );

  const picadaWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar del Menú Especial Navidad y Fin de Año 2026:\n\n• Plato: Picada Fusión del Mar\n• Tamaño: ${picadaSize}\n• Preparación: ${picadaStyle}\n• Fecha y hora de entrega: [indicar fecha]\n\n¿Me confirman el precio y disponibilidad? Gracias.`
  );

  const cevicheWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar del Menú Especial Navidad y Fin de Año 2026:\n\n• Plato: ${cevicheDish}\n• Presentación: ${cevicheLiters === 'Porciones individuales' ? 'Porciones individuales' : `Por litros (${cevicheLiters})`}\n• Acompañamiento: ${cevicheSide}\n• Fecha y hora de entrega: [indicar fecha]\n\n¿Me confirman el precio y disponibilidad? Gracias.`
  );

  const cerdoWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar la Cena Navideña de Cerdo Festivo Horneado (Especial 2026):\n\n• Salsa elegida: ${selectedSauce}\n• Acompañante elegido: ${selectedSide}\n• Ensalada elegida: ${selectedSalad}\n• Cantidad de personas / Fecha de entrega: [indicar]\n\n¿Me confirman precio y disponibilidad para reservar? Gracias.`
  );

  const lomosPernilesWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar del Menú Especial Navidad y Fin de Año 2026:\n\n• Producto: ${lomoPernilCut} Horneado\n• Presentación: ${selectedLomoPernil.weight} (${selectedLomoPernil.serves})\n• Valor: ${formatShortCOP(selectedLomoPernil.price)}\n• Salsa incluida: ${lomoPernilSauce}\n• Fecha y hora de entrega: [indicar fecha]\n\n¿Me confirman disponibilidad para reservar? Gracias.`
  );

  const pernilesCompletosWhatsAppUrl = buildWhatsAppLink(
    `¡Hola Fusión del Mar! Quisiera reservar un Pernil Completo Horneado (Especial Navidad y Fin de Año 2026):\n\n• Tamaño: ${selectedPernilCompleto.weight} (${selectedPernilCompleto.servesRange})\n• Valor: ${formatShortCOP(selectedPernilCompleto.price)}\n• Presentación: ${pernilCompletoBone} (${pernilCompletoBone === 'Con hueso' ? selectedPernilCompleto.withBone : selectedPernilCompleto.boneless})\n• Salsa incluida: ${pernilCompletoSauce}\n• Fecha y hora de entrega: [indicar fecha]\n\n¿Me confirman disponibilidad actual para agendar? Gracias.`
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
                  Catálogo Oficial Ilustrado · {CHRISTMAS_BROCHURE_PAGES.length} Páginas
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
                <div
                  key={page.id}
                  className="group rounded-2xl overflow-hidden bg-[#000000] border border-[#C9973D]/30 hover:border-[#C9973D]/80 transition-all duration-300 text-left flex flex-col hover:-translate-y-1 shadow-xl shadow-black/50"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    aria-label={`Ampliar ${page.title}`}
                    className="relative w-full overflow-hidden bg-[#050B11] p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                  >
                    <img
                      src={page.image}
                      alt={page.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto object-contain rounded-xl brightness-[1.04] contrast-[1.04] saturate-[1.08] group-hover:scale-[1.015] transition-transform duration-500"
                    />
                    <div className="absolute bottom-4 right-4 w-9 h-9 rounded-lg bg-black/85 border border-[#C9973D]/60 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shadow-lg">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </button>
                  <div className="p-5 space-y-3 border-t border-white/10 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono text-[#C9973D] tabular-nums block">
                        Página 0{idx + 1} de {totalBrochurePagesLabel} · 4K UHD
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-[#F5EBDD] group-hover:text-[#D6B56A] transition-colors">
                        {page.title}
                      </h4>
                      <p className="text-xs text-[#F5EBDD]/65 font-light leading-relaxed">
                        {page.subtitle}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openLightbox(idx)}
                        className="text-xs font-medium text-[#F5EBDD]/80 hover:text-[#D6B56A] transition-colors cursor-pointer"
                      >
                        Ver en visor
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadBrochureImage(page.image, page.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Descargar 4K</span>
                      </button>
                    </div>
                  </div>
                </div>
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
                          {/* Price & Per-Person Highlight Bar */}
                          <div className="mb-4 pb-4 border-b border-white/10 flex flex-wrap items-baseline justify-between gap-3">
                            <div>
                              <span className="text-[11px] uppercase tracking-wider text-[#C9973D] font-semibold block">
                                Precio del Combo
                              </span>
                              <div className="flex items-baseline gap-2.5 flex-wrap mt-0.5">
                                <span className="text-2xl sm:text-3xl font-bold font-mono text-[#D6B56A] tabular-nums">
                                  {formatShortCOP(combo.price)}
                                </span>
                                <span className="text-xs sm:text-sm font-mono text-[#F5EBDD]/80 tabular-nums">
                                  · {formatShortCOP(combo.pricePerPerson)} c/p
                                </span>
                              </div>
                            </div>
                            <span className="text-[11px] font-mono text-[#F5EBDD]/70 tabular-nums">
                              Abono 60%: {formatShortCOP(Math.round(combo.price * 0.6))}
                            </span>
                          </div>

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
                              href={handleComboWhatsApp(
                                combo.name,
                                combo.serves,
                                combo.price,
                                combo.pricePerPerson
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                              <WhatsAppIcon className="w-4 h-4 text-black" />
                              <span>Reservar {combo.name}</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="font-serif italic text-sm sm:text-base text-[#D6B56A] pt-1">
                    “Que tu única preocupación sea disfrutar en familia.”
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
                            Disponibles por litros o en porciones individuales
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
                                      ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                      : 'bg-[#0B1F33]/60 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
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
                                  ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                  : 'bg-[#0B1F33]/60 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                              }`}
                            >
                              Porciones individuales
                            </button>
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
                          {cevicheDish} · {cevicheLiters}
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

              {/* TAB: LOMOS Y PERNILES + PERNILES COMPLETOS (PÁGINAS 4 Y 5) */}
              {activeTab === 'lomos-perniles' && (
                <div className="space-y-8">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-[#C9973D] font-semibold">
                      Especial Navidad y Fin de Año 2026
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#F5EBDD] font-sans">
                      Lomos y Perniles de Cerdo Horneados
                    </h3>
                    <p className="font-serif italic text-base text-[#D6B56A]">
                      ¡El sabor perfecto para compartir en estas fiestas!
                    </p>
                  </div>

                  {/* Card 1: Lomos y Perniles (4, 6, 8 y 10 libras) */}
                  <div
                    onMouseEnter={() => setRoastBrochureMode('lomos')}
                    className="rounded-2xl overflow-hidden bg-[#000000]/85 border border-[#C9973D]/45 shadow-xl shadow-black/50"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setRoastBrochureMode('lomos');
                        openLightboxById('foto-lomos-perniles');
                      }}
                      className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#050B11] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                      aria-label="Ver fotografía ampliada de Lomos y Perniles de Cerdo Horneados"
                    >
                      <img
                        src={CHRISTMAS_DISH_IMAGES.lomosPerniles}
                        alt="Lomos y Perniles de Cerdo Horneados gourmet - Fusión del Mar"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3">
                        <div className="text-left">
                          <span className="text-[11px] uppercase tracking-widest text-[#C9973D] font-semibold block">
                            Por libras · 4, 6, 8 y 10 lb
                          </span>
                          <h4 className="text-xl sm:text-2xl font-bold text-[#F5EBDD] font-sans">
                            Lomos y Perniles Horneados
                          </h4>
                        </div>
                        <span className="w-8 h-8 rounded-lg bg-black/75 border border-[#C9973D]/50 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shrink-0">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <div className="p-6 sm:p-7 space-y-5">
                      <p className="text-sm text-[#F5EBDD]/85 font-light leading-relaxed">
                        Exquisitos lomos y perniles de cerdo, cuidadosamente sazonados y horneados lentamente para lograr una carne tierna, jugosa y con un dorado irresistible.
                      </p>

                      {/* Corte */}
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          1. Elige el corte
                        </span>
                        <div className="grid grid-cols-2 gap-2.5">
                          {(['Lomo de Cerdo', 'Pernil de Cerdo'] as const).map((cut) => (
                            <button
                              key={cut}
                              type="button"
                              onClick={() => {
                                setRoastBrochureMode('lomos');
                                setLomoPernilCut(cut);
                              }}
                              className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-left transition-colors cursor-pointer border ${
                                lomoPernilCut === cut
                                  ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                  : 'bg-[#0B1F33]/60 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                              }`}
                            >
                              {cut}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Presentaciones, rendimiento y precios */}
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          2. Presentaciones, rendimiento y precios
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {LOMOS_PERNILES_PRESENTATIONS.map((pres) => {
                            const active = lomoPernilWeightId === pres.id;
                            return (
                              <button
                                key={pres.id}
                                type="button"
                                onClick={() => {
                                  setRoastBrochureMode('lomos');
                                  setLomoPernilWeightId(pres.id);
                                }}
                                className={`p-3.5 rounded-xl text-left transition-all cursor-pointer border flex items-center justify-between gap-2 ${
                                  active
                                    ? 'bg-[#0B1F33] border-[#C9973D] ring-1 ring-[#C9973D]'
                                    : 'bg-[#050B11] border-white/10 hover:border-[#C9973D]/45'
                                }`}
                              >
                                <div>
                                  <span className="text-sm font-bold text-[#F5EBDD] block">
                                    {pres.weight}
                                  </span>
                                  <span className="text-[11px] font-serif italic text-[#D6B56A]">
                                    {pres.serves}
                                  </span>
                                </div>
                                <span className="text-base font-bold font-mono text-[#D6B56A] tabular-nums shrink-0">
                                  {formatShortCOP(pres.price)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <p className="text-[11px] text-[#F5EBDD]/60 italic">
                          Precios aplicables tanto para lomos como para perniles. Rendimiento aproximado según el tamaño de las porciones.
                        </p>
                      </div>

                      {/* Salsa a elección */}
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          3. Incluye salsa a elección
                        </span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {LOMOS_PERNILES_SAUCES.map((sauce) => (
                            <button
                              key={sauce}
                              type="button"
                              onClick={() => {
                                setRoastBrochureMode('lomos');
                                setLomoPernilSauce(sauce);
                              }}
                              className={`px-3 py-2 rounded-xl text-xs text-left font-medium transition-colors cursor-pointer border ${
                                lomoPernilSauce === sauce
                                  ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                  : 'bg-[#0B1F33]/50 text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                              }`}
                            >
                              {sauce}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs text-[#F5EBDD]/75">
                          <span className="text-[#C9973D] font-semibold block">
                            {lomoPernilCut} · {selectedLomoPernil.weight} ({selectedLomoPernil.serves})
                          </span>
                          <span>
                            Salsa {lomoPernilSauce} · {formatShortCOP(selectedLomoPernil.price)}
                          </span>
                        </div>
                        <a
                          href={lomosPernilesWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-black" />
                          <span>Reservar Pedido</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Perniles Completos Horneados (13,5 y 15 libras) */}
                  <div
                    ref={pernilesCompletosCardRef}
                    onMouseEnter={() => setRoastBrochureMode('completos')}
                    className="rounded-2xl overflow-hidden bg-[#0B1F33]/55 border border-[#C9973D]/60 shadow-xl shadow-black/60"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setRoastBrochureMode('completos');
                        openLightboxById('foto-pernil-completo');
                      }}
                      className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#050B11] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                      aria-label="Ver fotografía ampliada de Perniles Completos Horneados"
                    >
                      <img
                        src={CHRISTMAS_DISH_IMAGES.pernilCompleto}
                        alt="Perniles Completos Horneados gourmet - Fusión del Mar"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between gap-3">
                        <div className="text-left">
                          <span className="text-[11px] uppercase tracking-widest text-[#C9973D] font-semibold block">
                            Disponibilidad Actual · 13,5 y 15 lb
                          </span>
                          <h4 className="text-xl sm:text-2xl font-bold text-[#F5EBDD] font-sans">
                            Perniles Completos Horneados
                          </h4>
                        </div>
                        <span className="w-8 h-8 rounded-lg bg-black/75 border border-[#C9973D]/50 text-[#D6B56A] flex items-center justify-center group-hover:bg-[#C9973D] group-hover:text-black transition-colors shrink-0">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>

                    <div className="p-6 sm:p-7 space-y-5">
                      <div>
                        <p className="font-serif italic text-sm text-[#D6B56A]">
                          ¡El gran protagonista de tu mesa navideña!
                        </p>
                        <p className="text-sm text-[#F5EBDD]/85 font-light leading-relaxed mt-1">
                          Disfruta de nuestros exquisitos perniles de cerdo completos, cuidadosamente sazonados y horneados lentamente para lograr una carne tierna, jugosa y llena de sabor.
                        </p>
                      </div>

                      {/* Disponibilidad actual */}
                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-[#D6B56A] block">
                          1. Disponibilidad actual por peso
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {PERNILES_COMPLETOS_OPTIONS.map((opt) => {
                            const active = pernilCompletoId === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  setRoastBrochureMode('completos');
                                  setPernilCompletoId(opt.id);
                                }}
                                className={`p-4 rounded-xl text-left transition-all cursor-pointer border space-y-1.5 ${
                                  active
                                    ? 'bg-[#000000]/90 border-[#C9973D] ring-1 ring-[#C9973D]'
                                    : 'bg-[#050B11] border-white/10 hover:border-[#C9973D]/45'
                                }`}
                              >
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-base font-bold text-[#F5EBDD]">
                                    {opt.weight}
                                  </span>
                                  <span className="text-lg font-bold font-mono text-[#D6B56A] tabular-nums">
                                    {formatShortCOP(opt.price)}
                                  </span>
                                </div>
                                <span className="text-xs font-serif italic text-[#D6B56A] block">
                                  {opt.servesRange}
                                </span>
                                <span className="text-[11px] text-[#F5EBDD]/70 block">
                                  {opt.withBone} · {opt.boneless}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Con hueso / Sin hueso & Salsa */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            2. Presentación del pernil
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            {(['Con hueso', 'Sin hueso'] as const).map((bone) => (
                              <button
                                key={bone}
                                type="button"
                                onClick={() => {
                                  setRoastBrochureMode('completos');
                                  setPernilCompletoBone(bone);
                                }}
                                className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer border ${
                                  pernilCompletoBone === bone
                                    ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                    : 'bg-[#050B11] text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                                }`}
                              >
                                {bone}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-semibold text-[#D6B56A] block">
                            3. Incluye salsa a elección
                          </span>
                          <div className="grid grid-cols-2 gap-2">
                            {LOMOS_PERNILES_SAUCES.map((sauce) => (
                              <button
                                key={sauce}
                                type="button"
                                onClick={() => {
                                  setRoastBrochureMode('completos');
                                  setPernilCompletoSauce(sauce);
                                }}
                                className={`px-2.5 py-2 rounded-xl text-[11px] text-left font-medium transition-colors cursor-pointer border ${
                                  pernilCompletoSauce === sauce
                                    ? 'bg-[#C9973D] text-black border-[#C9973D] font-semibold'
                                    : 'bg-[#050B11] text-[#F5EBDD]/85 border-white/10 hover:border-[#C9973D]/50'
                                }`}
                              >
                                {sauce}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] text-[#F5EBDD]/65 italic">
                        Consulta la disponibilidad de otros perniles completos y cotiza según su peso. Unidades limitadas. Disponibilidad sujeta a confirmación.
                      </p>

                      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs text-[#F5EBDD]/75">
                          <span className="text-[#C9973D] font-semibold block">
                            Pernil Completo {selectedPernilCompleto.weight} · {pernilCompletoBone}
                          </span>
                          <span>
                            Salsa {pernilCompletoSauce} · {formatShortCOP(selectedPernilCompleto.price)}
                          </span>
                        </div>
                        <a
                          href={pernilesCompletosWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-black bg-[#C9973D] hover:bg-[#D6B56A] transition-colors whitespace-nowrap shrink-0"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-black" />
                          <span>Reservar Pernil</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: INFORMACIÓN Y RESERVAS (PÁGINA 7) */}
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
                      “Que tu única preocupación sea disfrutar en familia.”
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

            {/* Right Column (5 cols): Official Visual Brochure Preview (Uncropped) + Page Switcher */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
              {activeTab === 'lomos-perniles' && (
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#000000]/90 border border-[#C9973D]/35">
                  <button
                    type="button"
                    onClick={() => setRoastBrochureMode('lomos')}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold text-center transition-colors cursor-pointer ${
                      roastBrochureMode === 'lomos'
                        ? 'bg-[#C9973D] text-black'
                        : 'text-[#F5EBDD]/80 hover:text-[#F5EBDD] hover:bg-[#0B1F33]/70'
                    }`}
                  >
                    Lomos y Perniles (4–10 lb)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoastBrochureMode('completos')}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold text-center transition-colors cursor-pointer ${
                      roastBrochureMode === 'completos'
                        ? 'bg-[#C9973D] text-black'
                        : 'text-[#F5EBDD]/80 hover:text-[#F5EBDD] hover:bg-[#0B1F33]/70'
                    }`}
                  >
                    Perniles Completos (13,5–15 lb)
                  </button>
                </div>
              )}
              <div className="rounded-2xl overflow-hidden border border-[#C9973D]/45 bg-[#050B11] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85),0_0_30px_-10px_rgba(201,151,61,0.22)]">
                <button
                  type="button"
                  onClick={() => openLightbox(activePageIndex)}
                  className="group relative block w-full overflow-hidden rounded-xl bg-black cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                  aria-label={`Ampliar imagen: ${activeBrochurePage.title}`}
                >
                  <img
                    src={activeBrochurePage.image}
                    alt={activeBrochurePage.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain brightness-[1.04] contrast-[1.04] saturate-[1.08] group-hover:scale-[1.015] transition-transform duration-500"
                  />
                </button>
                <div className="mt-2.5 px-2 pb-1 flex items-center justify-between gap-2 text-left">
                  <button
                    type="button"
                    onClick={() => openLightbox(activePageIndex)}
                    className="text-left cursor-pointer group"
                  >
                    <span className="text-[11px] font-mono text-[#C9973D] block">
                      Folleto Oficial · Página 0{activePageIndex + 1} de {totalBrochurePagesLabel} · 4K
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#F5EBDD] group-hover:text-[#D6B56A] transition-colors">
                      Toca para ver en pantalla completa
                    </span>
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadBrochureImage(activeBrochurePage.image, activeBrochurePage.id)
                      }
                      aria-label={`Descargar en 4K: ${activeBrochurePage.title}`}
                      title="Descargar imagen en calidad 4K"
                      className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg bg-[#0B1F33] border border-[#C9973D]/50 text-[#D6B56A] hover:bg-[#C9973D] hover:text-black transition-colors text-xs font-semibold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>4K</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openLightbox(activePageIndex)}
                      aria-label={`Ampliar ${activeBrochurePage.title}`}
                      className="w-9 h-9 rounded-lg bg-[#C9973D] text-black flex items-center justify-center shrink-0 hover:bg-[#D6B56A] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick 5-page visual strip */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#F5EBDD]/65">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#C9973D]" />
                    <span>Las {CHRISTMAS_BROCHURE_PAGES.length} páginas del especial</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('folleto')}
                    className="text-[#D6B56A] hover:underline cursor-pointer font-medium"
                  >
                    Ver galería completa
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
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
              <button
                type="button"
                onClick={() =>
                  handleDownloadBrochureImage(
                    LIGHTBOX_GALLERY_ITEMS[lightboxIndex].image,
                    LIGHTBOX_GALLERY_ITEMS[lightboxIndex].id
                  )
                }
                aria-label="Descargar imagen en calidad 4K"
                title="Descargar imagen en calidad 4K"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#0B1F33] border border-[#C9973D]/40 text-[#D6B56A] hover:border-[#C9973D] hover:bg-[#C9973D] hover:text-black transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Descargar 4K</span>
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
                  ? 'w-full max-w-5xl h-auto max-h-none cursor-zoom-out my-2'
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
