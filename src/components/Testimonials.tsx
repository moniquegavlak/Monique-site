import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n';
import { ChevronLeft, ChevronRight, Quote, Pause, Play } from 'lucide-react';

export default function Testimonials() {
  const { t, lang } = useLanguage();
  const items = t.testimonials?.items || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [cardOffset, setCardOffset] = useState(344);
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isPaused = isHovered || isManuallyPaused || selectedCardId !== null;

  // Measure card offset (card width + gap) dynamically for responsive precision
  useEffect(() => {
    const updateOffset = () => {
      if (cardRef.current) {
        const width = cardRef.current.offsetWidth;
        // Gap is 20px on mobile (gap-5) and 24px on md+ (gap-6)
        const gap = window.innerWidth >= 768 ? 24 : 20;
        setCardOffset(width + gap);
      }
    };

    updateOffset();
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, []);

  // Auto-advance slowly and calmly (7.5 seconds)
  useEffect(() => {
    if (isPaused || items.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 7500);

    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const toggleManualPause = () => {
    setIsManuallyPaused((prev) => !prev);
    if (selectedCardId) setSelectedCardId(null);
  };

  const handleCardClick = (id: string, originalIdx: number) => {
    if (selectedCardId === id) {
      setSelectedCardId(null);
    } else {
      setSelectedCardId(id);
      setCurrentIndex(originalIdx % items.length);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsHovered(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
      touchStartX.current = null;
    }
  };

  if (!items.length) return null;

  // Quadruple items to allow smooth continuous browsing
  const displayItems = [...items, ...items, ...items, ...items];

  const pauseLabel = lang === 'pt' 
    ? 'Pausado para leitura' 
    : lang === 'es' 
    ? 'Pausado para lectura' 
    : 'Paused for reading';

  const resumeLabel = lang === 'pt' 
    ? 'Continuar' 
    : lang === 'es' 
    ? 'Reanudar' 
    : 'Play';

  return (
    <section 
      id="testimonials" 
      className="py-20 md:py-28 relative overflow-hidden bg-bg-body text-text-main border-b border-terracotta/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-terracotta/5 rounded-full blur-[100px] pointer-events-none -z-0" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header & Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[11px] uppercase tracking-[0.4em] font-bold text-terracotta mb-3 block"
            >
              {t.testimonials.label}
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl lg:text-6xl font-serif font-light leading-[0.95] tracking-tight"
            >
              {t.testimonials.title}
            </motion.h2>
          </div>

          {/* Reading Controls: Pause/Play & Arrows */}
          <div className="flex items-center gap-3">
            {/* Pause indicator pill */}
            {isPaused && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/10 border border-terracotta/20 text-terracotta text-[10px] uppercase tracking-widest font-semibold transition-all">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
                {pauseLabel}
              </span>
            )}

            {/* Pause / Play Toggle Button */}
            <button
              onClick={toggleManualPause}
              aria-label={isPaused ? resumeLabel : pauseLabel}
              title={isPaused ? resumeLabel : pauseLabel}
              className={`h-10 px-3.5 rounded-full border text-[11px] uppercase tracking-wider font-semibold flex items-center gap-1.5 transition-all duration-300 shadow-sm backdrop-blur-sm ${
                isPaused
                  ? 'border-terracotta bg-terracotta text-white shadow-md'
                  : 'border-terracotta/20 bg-bg-body/60 hover:bg-terracotta/10 text-text-main'
              }`}
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span className="hidden sm:inline">{resumeLabel}</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span className="hidden sm:inline">Pausar</span>
                </>
              )}
            </button>

            {/* Previous */}
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-terracotta/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta hover:text-white transition-all duration-300 group shadow-sm bg-bg-body/60 backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            </button>

            {/* Next */}
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-terracotta/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta hover:text-white transition-all duration-300 group shadow-sm bg-bg-body/60 backdrop-blur-sm"
            >
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Queued Cards Carousel Track */}
      <div className="relative w-full overflow-hidden">
        
        {/* Editorial soft fade gradients on edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-28 bg-gradient-to-r from-bg-body via-bg-body/80 to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-28 bg-gradient-to-l from-bg-body via-bg-body/80 to-transparent z-20" />

        {/* Fluid sliding queue */}
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <motion.div 
            className="flex gap-5 md:gap-6 will-change-transform"
            animate={{
              x: -(currentIndex * cardOffset),
            }}
            transition={{
              duration: 1.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {displayItems.map((item, idx) => {
              const isSelected = selectedCardId === `${item.id}-${idx}`;
              return (
                <motion.div
                  key={`${item.id}-${idx}`}
                  ref={idx === 0 ? cardRef : undefined}
                  onClick={() => handleCardClick(`${item.id}-${idx}`, idx)}
                  whileHover={{ y: -4 }}
                  className={`w-[280px] sm:w-[320px] md:w-[340px] shrink-0 rounded-sm p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-sm cursor-pointer select-none ${
                    isSelected
                      ? 'bg-bg-warm-1 border-2 border-terracotta shadow-lg ring-1 ring-terracotta/30 scale-[1.02]'
                      : 'bg-bg-warm-1/40 hover:bg-bg-warm-1/70 border border-terracotta/15 hover:border-terracotta/40 hover:shadow-md'
                  }`}
                  title={lang === 'pt' ? 'Clique para fixar e ler' : lang === 'es' ? 'Haga clic para pausar y leer' : 'Click to freeze and read'}
                >
                  <div>
                    {/* Rating / Diamond glyphs & Subtle quote mark */}
                    <div className="flex items-center justify-between text-terracotta mb-4">
                      <div className="flex items-center gap-1">
                        <span className="text-[11px]">✦</span>
                        <span className="text-[11px]">✦</span>
                        <span className="text-[11px]">✦</span>
                        <span className="text-[11px]">✦</span>
                        <span className="text-[11px]">✦</span>
                      </div>
                      <Quote className="w-3.5 h-3.5 opacity-30 group-hover:opacity-60 transition-opacity" />
                    </div>

                    {/* Compact quote */}
                    <p className="font-serif italic font-light text-[14px] sm:text-[15px] leading-relaxed text-text-main/90 mb-6">
                      “{item.quote}”
                    </p>
                  </div>

                  {/* Author: Only first name without surname, no brand, no location */}
                  <div className="pt-4 border-t border-terracotta/10 flex items-center justify-between">
                    <span className="font-serif text-base sm:text-lg font-medium text-text-main tracking-wide">
                      {item.name}
                    </span>
                    <span 
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isSelected ? 'bg-terracotta scale-125' : 'bg-terracotta/40'
                      }`} 
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Progress Dots */}
      <div className="mt-8 flex justify-center items-center gap-1.5">
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentIndex(idx);
              if (selectedCardId) setSelectedCardId(null);
            }}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-1 transition-all duration-500 rounded-full ${
              idx === (currentIndex % items.length)
                ? 'w-6 bg-terracotta'
                : 'w-1.5 bg-text-muted/30 hover:bg-text-muted/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
