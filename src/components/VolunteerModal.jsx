import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, MapPin, CheckCircle, Send } from 'lucide-react';

export default function VolunteerModal({ isOpen, onClose }) {
  const { t, i18n } = useTranslation();
  const isBn = i18n.language === 'bn';
  const [formData, setFormData] = useState({ name: '', phone: '', area: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Store in localStorage
    const volunteers = JSON.parse(localStorage.getItem('ncp_volunteers') || '[]');
    volunteers.push({ ...formData, timestamp: new Date().toISOString() });
    localStorage.setItem('ncp_volunteers', JSON.stringify(volunteers));

    setIsSubmitting(false);
    setSubmitted(true);

    // Reset after showing success
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', area: '' });
      onClose();
    }, 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/90 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md mx-4 z-50"
          >
            <div
              className="relative rounded-2xl p-8 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(10, 31, 26, 0.98) 100%)',
                border: '1px solid rgba(244, 42, 65, 0.2)',
                boxShadow: '0 0 60px rgba(244, 42, 65, 0.2), 0 25px 50px rgba(0, 0, 0, 0.5)',
              }}
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-revolution-red/40 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-gold-accent/40 rounded-br-2xl" />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {submitted ? (
                /* Success State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                  >
                    <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
                  </motion.div>
                  <h3 className={`text-2xl font-bold text-white mb-2 ${isBn ? 'font-bangla-display' : 'font-display'}`}>
                    {t('campaign.volunteer_success_title')}
                  </h3>
                  <p className={`text-white/60 ${isBn ? 'font-bangla' : ''}`}>
                    {t('campaign.volunteer_success_msg')}
                  </p>
                </motion.div>
              ) : (
                /* Form State */
                <>
                  <div className="text-center mb-8">
                    <h3
                      className={`text-2xl sm:text-3xl font-black text-white mb-2 ${isBn ? 'font-bangla-display' : 'font-display uppercase'}`}
                    >
                      {t('campaign.volunteer_form_title')}
                    </h3>
                    <p className={`text-white/50 text-sm ${isBn ? 'font-bangla' : ''}`}>
                      {t('campaign.volunteer_form_subtitle')}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name Field */}
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder={t('campaign.volunteer_name')}
                        className={`w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-revolution-red/50 focus:ring-1 focus:ring-revolution-red/30 transition-all ${isBn ? 'font-bangla' : ''}`}
                      />
                    </div>

                    {/* Phone Field */}
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder={t('campaign.volunteer_phone')}
                        className={`w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-revolution-red/50 focus:ring-1 focus:ring-revolution-red/30 transition-all ${isBn ? 'font-bangla' : ''}`}
                      />
                    </div>

                    {/* Area Field */}
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <input
                        type="text"
                        name="area"
                        value={formData.area}
                        onChange={handleChange}
                        required
                        placeholder={t('campaign.volunteer_area')}
                        className={`w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-revolution-red/50 focus:ring-1 focus:ring-revolution-red/30 transition-all ${isBn ? 'font-bangla' : ''}`}
                      />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full flex items-center justify-center gap-3 bg-gradient-to-r from-revolution-red to-dark-red text-white font-bold py-4 rounded-lg transition-all duration-300 disabled:opacity-70 ${isBn ? 'font-bangla' : 'font-display uppercase tracking-wider'}`}
                      style={{
                        boxShadow: '0 4px 20px rgba(244, 42, 65, 0.4)',
                      }}
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>{t('campaign.volunteer_submit')}</span>
                        </>
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
