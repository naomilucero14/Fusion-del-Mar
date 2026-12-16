import React, { useState, useRef, useEffect } from 'react';
import { Plus, Check, Users, Utensils, Sparkles, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS, formatPriceCOP } from '../data/brandData';
import { DishEditorialVisual } from './DishEditorialVisual';

const normalizeText = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

interface DigitalMenuProps {
  onAddItem: (item: MenuItem) => void;
  addedItemIds: Record<string, number>;
}

export const DigitalMenu: React.FC<DigitalMenuProps> = ({ onAddItem, addedItemIds }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<'all' | 'ecuador' | 'colombia'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const categories = [
    { id: 'all', label: 'Todos los Platos' },
    { id: 'entradas', label: 'Entradas' },
    { id: 'desayunos', label: 'Desayunos' },
    { id: 'sopas', label: 'Sopas' },
    { id: 'ceviches', label: 'Ceviches' },
    { id: 'sangos', label: 'Sangos y Guisos' },
    { id: 'arroces', label: 'Arroces' },
    { id: 'mariscos', label: 'Mariscos' },
    { id: 'carnes', label: 'Carnes' },
    { id: 'cenas_completas', label: 'Cenas Completas' },
    { id: 'acompanamientos', label: 'Acompañamientos' },
    { id: 'bebidas', label: 'Bebidas' },
  ];

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
    }
    window.addEventListener('resize', checkScroll);
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleSelectTab = (catId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setSelectedCategory(catId);
    e.currentTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  };

  const trimmedQuery = searchQuery.trim();
  const queryTerms = trimmedQuery ? normalizeText(trimmedQuery).split(/\s+/).filter(Boolean) : [];

  const matchesSearch = (item: MenuItem): boolean => {
    if (queryTerms.length === 0) return true;
    const normalizedTitle = normalizeText(item.name);
    return queryTerms.every((term) => normalizedTitle.includes(term));
  };

  const allSearchMatches = queryTerms.length > 0 ? MENU_ITEMS.filter(matchesSearch) : MENU_ITEMS;

  const categoryItems = selectedCategory === 'all'
    ? allSearchMatches
    : allSearchMatches.filter((item) => item.category === selectedCategory);

  const ecuadorCount = categoryItems.filter((item) => item.origin === 'ecuador').length;
  const colombiaCount = categoryItems.filter((item) => item.origin === 'colombia').length;

  const filteredItems = selectedOrigin === 'all'
    ? categoryItems
    : categoryItems.filter((item) => item.origin === selectedOrigin);

  return (
    <section id="carta" className="py-24 bg-[#000000] border-t border-[#0B1F33] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#C9973D] font-semibold">
            <span>Carta Digital y Menú</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>Precios en pesos colombianos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EBDD] font-sans">
            Especialidades preparadas al pedido
          </h2>
          <p className="text-base text-[#F5EBDD]/75 font-light">
            Explora nuestra fusión gastronómica entre la costa ecuatoriana y el Caribe colombiano: selecciona tus platos, bebidas artesanales o banquetes para añadirlos a tu cotización o encargo directo.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="relative max-w-4xl mx-auto mb-14 px-1 sm:px-4">
          {/* Live Search Bar */}
          <div className="max-w-xl mx-auto mb-6">
            <label htmlFor="digital-menu-search" className="sr-only">
              Buscar en la carta digital
            </label>
            <div className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9973D] absolute left-4 pointer-events-none"
              />
              <input
                id="digital-menu-search"
                type="text"
                role="searchbox"
                enterKeyHint="search"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar plato por nombre (ej. seco, arroz, ceviche, caldo...)"
                className="w-full pl-11 pr-11 py-3 sm:py-3.5 text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/45 bg-[#0B1F33]/80 border border-white/15 hover:border-[#C9973D]/40 focus:border-[#C9973D] focus:outline-none focus:ring-2 focus:ring-[#C9973D]/30 rounded-xl transition-all shadow-lg shadow-black/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 p-1.5 rounded-lg text-[#F5EBDD]/60 hover:text-[#F5EBDD] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            
            {/* Left Scroll Arrow */}
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => handleScroll('left')}
                aria-label="Desplazar categorías hacia la izquierda"
                className="absolute -left-2 sm:-left-4 z-20 p-2 rounded-full bg-[#0B1F33] border border-[#C9973D] text-[#D6B56A] shadow-lg shadow-black/80 hover:bg-[#C9973D] hover:text-black transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            {/* Scrollable Single-row Capsule Bar */}
            <div
              ref={scrollContainerRef}
              className="flex items-center gap-2 p-1.5 bg-[#0B1F33]/90 rounded-2xl border border-white/10 overflow-x-auto no-scrollbar scroll-smooth w-full sm:w-fit max-w-full justify-start mx-auto"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={(e) => handleSelectTab(cat.id, e)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                    selectedCategory === cat.id
                      ? 'bg-[#C9973D] text-black font-semibold shadow-md shadow-[#C9973D]/30'
                      : 'text-[#F5EBDD]/75 hover:text-[#F5EBDD] hover:bg-black/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Right Scroll Arrow */}
            {canScrollRight && (
              <button
                type="button"
                onClick={() => handleScroll('right')}
                aria-label="Desplazar categorías hacia la derecha"
                className="absolute -right-2 sm:-right-4 z-20 p-2 rounded-full bg-[#0B1F33] border border-[#C9973D] text-[#D6B56A] shadow-lg shadow-black/80 hover:bg-[#C9973D] hover:text-black transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D]"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

          </div>

          {/* Balanced Origin Filter & Live Count Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSelectedOrigin('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                selectedOrigin === 'all'
                  ? 'bg-[#C9973D]/15 border-[#C9973D] text-[#D6B56A]'
                  : 'bg-[#0B1F33]/40 border-white/10 text-[#F5EBDD]/70 hover:text-[#F5EBDD] hover:border-white/25'
              }`}
            >
              Fusión Completa <span className="font-mono opacity-85">({categoryItems.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedOrigin('ecuador')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                selectedOrigin === 'ecuador'
                  ? 'bg-[#C9973D]/15 border-[#C9973D] text-[#D6B56A]'
                  : 'bg-[#0B1F33]/40 border-white/10 text-[#F5EBDD]/70 hover:text-[#F5EBDD] hover:border-white/25'
              }`}
            >
              Cocina Ecuatoriana <span className="font-mono opacity-85">({ecuadorCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedOrigin('colombia')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                selectedOrigin === 'colombia'
                  ? 'bg-[#C9973D]/15 border-[#C9973D] text-[#D6B56A]'
                  : 'bg-[#0B1F33]/40 border-white/10 text-[#F5EBDD]/70 hover:text-[#F5EBDD] hover:border-white/25'
              }`}
            >
              Cocina Colombiana <span className="font-mono opacity-85">({colombiaCount})</span>
            </button>
          </div>

          {trimmedQuery && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-[#F5EBDD]/70">
              <span>
                Mostrando <strong className="text-[#D6B56A] font-mono">{filteredItems.length}</strong>{' '}
                {filteredItems.length === 1 ? 'resultado' : 'resultados'} para{' '}
                <span className="text-[#F5EBDD] font-medium">“{trimmedQuery}”</span>
              </span>
              {selectedCategory !== 'all' && allSearchMatches.length > categoryItems.length && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="text-[#C9973D] hover:text-[#D6B56A] underline underline-offset-4 cursor-pointer"
                >
                  Ver todos en la carta completa ({allSearchMatches.length})
                </button>
              )}
            </div>
          )}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const activeOption = item.options && item.options.length > 0
              ? (selectedOptions[item.id] || item.options[0])
              : null;
            const effectiveId = activeOption ? `${item.id}::${activeOption}` : item.id;
            const count = addedItemIds[effectiveId] || 0;

            const handleAddClick = () => {
              if (activeOption) {
                onAddItem({
                  ...item,
                  id: effectiveId,
                  name: `${item.name} (${activeOption})`,
                });
              } else {
                onAddItem(item);
              }
            };

            return (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden bg-[#0B1F33]/30 border border-white/10 hover:border-[#C9973D]/50 transition-all duration-300 flex flex-col justify-between shadow-lg shadow-black/40 hover:-translate-y-1 text-left"
              >
                {/* Image & Tag Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#071524]">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <DishEditorialVisual item={item} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Highlight badge */}
                  {item.highlight && (
                    <div className="absolute top-3 left-3 bg-[#C9973D] text-black text-[11px] font-bold px-2.5 py-1 rounded-md shadow-md uppercase tracking-wide flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>{item.highlight}</span>
                    </div>
                  )}

                  {/* Origin badge */}
                  <div className="absolute top-3 right-3 bg-black/75 backdrop-blur-sm text-[#D6B56A] border border-[#C9973D]/40 text-[10px] font-semibold px-2 py-1 rounded-md uppercase tracking-wider">
                    {item.origin === 'ecuador' ? 'Ecuador' : 'Colombia'}
                  </div>

                  {/* Serves Tag */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-[#F5EBDD] bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
                    <Users className="w-3.5 h-3.5 text-[#D6B56A]" />
                    <span className="truncate">{item.serves}</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#F5EBDD] group-hover:text-[#D6B56A] transition-colors font-sans">
                        {item.name}
                      </h3>
                      <span className="text-base sm:text-lg font-bold font-mono text-[#D6B56A] tabular-nums shrink-0 whitespace-nowrap">
                        {formatPriceCOP(item.price)}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#F5EBDD]/70 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Clean unboxed tags */}
                  <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] text-[#0F6B7A]">
                    {item.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="font-medium text-[#D6B56A]/80">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Selectable dish options (e.g. Con sangre / Sin sangre) */}
                  {item.options && item.options.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] uppercase tracking-wider text-[#F5EBDD]/60 font-medium block">
                        Elige tu preparación:
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {item.options.map((option) => {
                          const isSelected = activeOption === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setSelectedOptions((prev) => ({ ...prev, [item.id]: option }))
                              }
                              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                                isSelected
                                  ? 'bg-[#C9973D]/20 border-[#C9973D] text-[#D6B56A] font-semibold'
                                  : 'bg-black/40 border-white/15 text-[#F5EBDD]/70 hover:text-[#F5EBDD] hover:border-white/30'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Add to order action */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#F5EBDD]/60 flex items-center gap-1">
                      <Utensils className="w-3.5 h-3.5 text-[#C9973D]" />
                      <span>Empaque térmico</span>
                    </span>

                    <button
                      onClick={handleAddClick}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973D] ${
                        count > 0
                          ? 'bg-[#0F6B7A] text-white hover:bg-[#0a4f5b]'
                          : 'bg-[#C9973D] text-black hover:bg-[#D6B56A]'
                      }`}
                    >
                      {count > 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Agregado ({count})</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Agregar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="max-w-lg mx-auto text-center py-14 px-6 rounded-2xl bg-[#0B1F33]/35 border border-white/10 space-y-4">
            <Search className="w-8 h-8 text-[#C9973D] mx-auto opacity-80" />
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-[#F5EBDD]">
                No encontramos platos con esa búsqueda
              </h3>
              <p className="text-sm text-[#F5EBDD]/65 font-light">
                Prueba con otro ingrediente, categoría o limpia los filtros para explorar toda la carta.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {selectedCategory !== 'all' && allSearchMatches.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedOrigin('all');
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#C9973D] text-black hover:bg-[#D6B56A] transition-colors cursor-pointer"
                >
                  Buscar en toda la carta ({allSearchMatches.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedOrigin('all');
                }}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-[#0B1F33] text-[#F5EBDD] border border-white/15 hover:border-[#C9973D] transition-colors cursor-pointer"
              >
                Limpiar búsqueda y filtros
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
