import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import img1 from '../assets/images/nasirFirstRaised.png';
import img2 from '../assets/images/nasirRedScarf.png';
import img3 from '../assets/images/nasirDarkEdit.png';

const photos = [
  { src: img1, caption: 'Rally Speech' },
  { src: img2, caption: 'Press Conference' },
  { src: img3, caption: 'March for Unity' },
];

const placeholders = [
  { caption: 'Coming Soon' },
  { caption: 'Coming Soon' },
  { caption: 'Coming Soon' },
];

export default function Gallery() {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const navigate = (dir) => {
    if (lightboxIdx === null) return;
    const next = lightboxIdx + dir;
    if (next >= 0 && next < photos.length) setLightboxIdx(next);
  };

  return (
    <section id="gallery" className="relative bg-soft-green py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          {/* Gold ornamental line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent mx-auto mb-6"
          />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-charcoal tracking-tight ${isBn ? 'font-bangla-display' : 'font-display uppercase'}`}
          >
            {t('gallery.title')}
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-1 sm:h-1.5 bg-gradient-to-r from-primary to-primary/30 rounded-full mx-auto mt-3 sm:mt-4"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              onClick={() => setLightboxIdx(i)}
              className="relative rounded-xl overflow-hidden cursor-pointer group aspect-[4/3] bg-charcoal shadow-md hover:shadow-xl transition-shadow duration-500"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Warm green overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-green/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-4 sm:pb-6">
                <span className="text-white font-display font-bold text-sm sm:text-base lg:text-lg uppercase tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {photo.caption}
                </span>
              </div>
            </motion.div>
          ))}

          {placeholders.map((p, i) => (
            <motion.div
              key={`ph-${i}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (photos.length + i) * 0.1 }}
              className="relative rounded-xl overflow-hidden aspect-[4/3] bg-charcoal/[0.03] border border-dashed border-primary/15 flex flex-col items-center justify-center gap-2"
            >
              <div className="w-8 h-8 rounded-full border border-primary/15 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary/20" />
              </div>
              <span className={`text-muted-gray/50 text-sm font-medium ${isBn ? 'font-bangla' : ''}`}>
                {t('gallery.coming_soon')}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 bg-charcoal/95 z-50 flex items-center justify-center p-3 sm:p-6 backdrop-blur-md"
          >
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute top-3 right-3 sm:top-6 sm:right-6 text-white/40 hover:text-white transition-colors z-50"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {lightboxIdx > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                className="absolute left-2 sm:left-6 text-white/30 hover:text-white transition-colors z-50"
              >
                <ChevronLeft className="w-8 h-8 sm:w-9 sm:h-9" />
              </button>
            )}
            {lightboxIdx < photos.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigate(1); }}
                className="absolute right-2 sm:right-6 text-white/30 hover:text-white transition-colors z-50"
              >
                <ChevronRight className="w-8 h-8 sm:w-9 sm:h-9" />
              </button>
            )}

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[lightboxIdx]?.src}
                alt={photos[lightboxIdx]?.caption}
                className="max-w-full max-h-[80vh] object-contain rounded-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-charcoal/80 to-transparent rounded-b-xl">
                <span className="text-white font-display text-sm uppercase tracking-wide">{photos[lightboxIdx]?.caption}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
