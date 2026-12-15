import { motion } from 'motion/react';
import { useLanguage } from '../i18n';
import { ArrowDownRight } from 'lucide-react';

export default function Services() {
  const { t } = useLanguage();

  const handleServiceClick = (targetId?: string) => {
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const investmentSection = document.getElementById('investment');
      investmentSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="pt-24 md:pt-32 pb-8 md:pb-12 z-10 relative bg-bg-body text-text-main border-t border-terracotta/10">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <motion.span 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[12px] uppercase tracking-[0.4em] opacity-60 mb-4 block text-terracotta font-bold"
              >
              {t.services.label}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[50px] md:text-[80px] font-serif leading-[0.85] tracking-tight"
            >
              {t.services.title}
            </motion.h2>
          </div>
          {t.services.subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-text-muted font-light max-w-sm mb-2"
            >
              {t.services.subtitle}
            </motion.p>
          )}
        </div>
      </div>

      <div className="space-y-0 border-t border-text-muted/20 bg-bg-body w-full">
        {t.services.items.map((service, idx) => (
          <motion.div 
            key={idx}
            role="button"
            tabIndex={0}
            onClick={() => handleServiceClick((service as { targetId?: string }).targetId)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleServiceClick((service as { targetId?: string }).targetId);
              }
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="border-b border-text-muted/20 py-10 md:py-16 px-6 md:px-12 group hover:bg-bg-warm-2 md:hover:px-16 transition-all duration-500 cursor-pointer w-full focus:outline-none focus-visible:bg-bg-warm-2"
          >
            <div className="max-w-[1600px] mx-auto grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-1 text-terracotta/50 font-serif text-2xl italic flex flex-col justify-between">
                <span>0{idx + 1}</span>
              </div>
              <div className="md:col-span-5">
                <h3 className="text-3xl md:text-5xl font-serif font-light transition-all duration-300 group-hover:text-terracotta">
                  {service.title}
                </h3>
              </div>
              <div className="md:col-span-5 flex items-center">
                <p className="text-text-muted font-light leading-relaxed text-sm max-w-lg group-hover:text-text-main transition-colors">
                  {service.description}
                </p>
              </div>
              <div className="md:col-span-1 flex md:justify-end">
                <span className="w-9 h-9 rounded-full border border-terracotta/25 flex items-center justify-center text-terracotta group-hover:bg-terracotta group-hover:text-white group-hover:border-terracotta transition-all duration-300">
                  <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
