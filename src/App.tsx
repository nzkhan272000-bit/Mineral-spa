/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Globe,
  Clock,
  MapPin,
  ChevronRight,
  Star,
  Check,
  Instagram,
  Facebook,
} from 'lucide-react';
import {cn} from './lib/utils';
import {Language, Service} from './types';
import {
  TRANSLATIONS,
  MASSAGE_SERVICES,
  FACIAL_SERVICES,
  GROOMING_SERVICES,
  TESTIMONIALS,
  WHATSAPP_LINK,
  PHONE_LINK,
  IMAGES,
} from './constants';

const ImageWithFallback = ({src, alt, className}: {src: string; alt: string; className?: string}) => {
  return (
    <div className={cn("overflow-hidden rounded-[24px]", className)}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={(e) => {
          (e.target as HTMLImageElement).parentElement!.style.display = 'none';
        }}
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
      />
    </div>
  );
};

const SectionTitle = ({
  title,
  subtitle,
  centered = true,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
}) => (
  <div className={cn("mb-16", centered ? "text-center" : "text-start")}>
    <motion.h2
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true}}
      className="text-4xl md:text-5xl font-display text-gradient-gold mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{opacity: 0, y: 10}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{delay: 0.2}}
        className="text-white/60 max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
    <div className={cn("w-24 h-1 bg-gold mt-6", centered ? "mx-auto" : "")} />
  </div>
);

interface ServiceCardProps {
  service: Service;
  lang: Language;
}

const ServiceCard = ({service, lang}: ServiceCardProps) => (
  <motion.div
    initial={{opacity: 0, y: 20}}
    whileInView={{opacity: 1, y: 0}}
    viewport={{once: true}}
    className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.05] shadow-2xl rounded-[24px] overflow-hidden transition-all duration-500 hover:border-gold/30 hover:scale-[1.02] p-8 flex flex-col h-full"
  >
    <h3 className="text-xl font-display text-gold-light mb-4">{service.title[lang]}</h3>
    <div className="space-y-4 flex-grow">
      {service.variants ? (
        service.variants.map((v, i) => (
          <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-white/80">{v.label[lang]}</span>
            <span className="text-gold font-medium">{v.price[lang]}</span>
          </div>
        ))
      ) : (
        <div className="flex justify-between items-center">
          <span className="text-white/60">{service.duration?.[lang]}</span>
          <span className="text-gold font-medium">{service.price?.[lang]}</span>
        </div>
      )}
    </div>
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-8 flex items-center justify-center gap-2 text-sm uppercase tracking-widest text-white/40 hover:text-gold transition-colors"
    >
      {lang === 'en' ? 'Book Now' : 'احجز الآن'} <ChevronRight className="w-4 h-4" />
    </a>
  </motion.div>
);

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ar' : 'en');
  };

  return (
    <div className={cn("min-h-screen selection:bg-gold selection:text-black", isRtl ? "rtl" : "ltr")} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Navbar */}
      <nav
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500 py-6",
          isScrolled ? "bg-matte-black/90 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <a href="#" className="text-2xl font-display tracking-[0.2em] text-white flex items-center gap-2">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-matte-black font-bold">M</div>
              <span className="hidden sm:inline">MINERAL SPA</span>
            </a>
            
            <div className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-widest text-white/60">
              <a href="#home" className="hover:text-gold transition-colors">{t.nav.home}</a>
              <a href="#about" className="hover:text-gold transition-colors">{t.nav.about}</a>
              <a href="#services" className="hover:text-gold transition-colors">{t.nav.services}</a>
              <a href="#packages" className="hover:text-gold transition-colors">{t.nav.packages}</a>
              <a href="#home-service" className="hover:text-gold transition-colors">{t.nav.homeService}</a>
              <a href="#contact" className="hover:text-gold transition-colors">{t.nav.contact}</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="luxury-glass px-4 py-2 rounded-full text-xs font-medium flex items-center gap-2 hover:bg-white/10 transition-colors uppercase"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-semibold shadow-xl transition-all duration-300 hover:scale-105 items-center gap-2 text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              {lang === 'en' ? 'Book on WhatsApp' : 'احجز عبر الواتساب'}
            </a>
            <button
              className="lg:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{opacity: 0, x: isRtl ? -100 : 100}}
            animate={{opacity: 1, x: 0}}
            exit={{opacity: 0, x: isRtl ? -100 : 100}}
            className="fixed inset-0 z-40 bg-matte-black/95 backdrop-blur-xl lg:hidden flex flex-col items-center justify-center gap-8 text-2xl font-display uppercase tracking-widest"
          >
            <a href="#home" onClick={() => setIsMenuOpen(false)}>{t.nav.home}</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>{t.nav.about}</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)}>{t.nav.services}</a>
            <a href="#packages" onClick={() => setIsMenuOpen(false)}>{t.nav.packages}</a>
            <a href="#home-service" onClick={() => setIsMenuOpen(false)}>{t.nav.homeService}</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>{t.nav.contact}</a>
            <a
              href={WHATSAPP_LINK}
              className="btn-gold flex items-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <MessageCircle /> {t.nav.whatsapp}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img
            src={IMAGES.hero}
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-20 text-center px-6 max-w-4xl">
          <motion.p
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            className="text-gold uppercase tracking-[0.4em] mb-6 font-medium"
          >
            Mineral Spa Jabriya
          </motion.p>
          <motion.h1
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.2}}
            className="text-5xl md:text-8xl font-display mb-8 text-white drop-shadow-2xl"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.4}}
            className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>
          
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.6}}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-full font-semibold shadow-2xl transition-all duration-300 hover:scale-105 w-full sm:w-auto text-lg text-center flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-6 h-6" />
              {lang === 'en' ? 'Book on WhatsApp' : 'احجز عبر الواتساب'}
            </a>
            <a href={PHONE_LINK} className="btn-outline w-full sm:w-auto text-lg px-12 py-4">
              {t.nav.call}
            </a>
          </motion.div>
        </div>

        <motion.div
          animate={{y: [0, 10, 0]}}
          transition={{duration: 2, repeat: Infinity}}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold to-transparent" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-gold/10 rounded-full blur-[100px]" />
            <motion.div
              initial={{opacity: 0, scale: 0.9}}
              whileInView={{opacity: 1, scale: 1}}
              viewport={{once: true}}
              className="relative z-10 grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <ImageWithFallback src={IMAGES.massage} alt="Spa Interior" className="aspect-[3/4]" />
                <ImageWithFallback src={IMAGES.lobby} alt="Spa Details" className="aspect-[4/5]" />
              </div>
              <div className="space-y-4 pt-12">
                <ImageWithFallback src={IMAGES.facial} alt="Spa Treatment" className="aspect-[3/4]" />
                <ImageWithFallback src={IMAGES.grooming} alt="Mineral Spa Signature" className="aspect-square" />
              </div>
            </motion.div>
          </div>

          <div>
            <SectionTitle title={t.about.title} centered={false} />
            <p className="text-2xl font-light text-white/80 leading-relaxed mb-12">
              {t.about.content}
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="luxury-glass p-6 rounded-2xl">
                <div className="text-gold mb-4"><Clock className="w-8 h-8" /></div>
                <h4 className="text-lg font-display mb-2">{t.contact.hours}</h4>
                <p className="text-white/40 text-sm">{lang === 'en' ? 'Daily Service' : 'خدمة يومية'}</p>
              </div>
              <div className="luxury-glass p-6 rounded-2xl">
                <div className="text-gold mb-4"><MapPin className="w-8 h-8" /></div>
                <h4 className="text-lg font-display mb-2">{t.contact.address}</h4>
                <p className="text-white/40 text-sm">{lang === 'en' ? 'Prime Location' : 'موقع متميز'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Massage Services */}
      <section id="services" className="py-32 px-6 bg-charcoal/50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title={t.services.massage} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MASSAGE_SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} lang={lang as Language} />
            ))}
          </div>
        </div>
      </section>

      {/* Facial & Grooming */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionTitle title={t.services.facial} centered={false} />
              <div className="space-y-6">
                {FACIAL_SERVICES.map((service) => (
                  <ServiceCard key={service.id} service={service} lang={lang as Language} />
                ))}
              </div>
            </div>
            <div>
              <SectionTitle title={t.services.handFoot} centered={false} />
              <div className="space-y-6">
                {GROOMING_SERVICES.map((service) => (
                  <ServiceCard key={service.id} service={service} lang={lang as Language} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bridal Package - Premium Gold Section */}
      <section id="packages" className="py-32 px-6 bg-matte-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/5 blur-[120px] rounded-full -translate-y-1/2" />
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{opacity: 0, y: 40}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            className="relative z-10 border border-gold/30 bg-gradient-to-b from-gold/10 to-transparent rounded-[40px] p-8 md:p-16 overflow-hidden text-center"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
            
            <div className="inline-block px-6 py-2 bg-gold/20 rounded-full text-gold text-sm tracking-widest mb-8 uppercase">
              {t.bridal.subtitle}
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display text-gradient-gold mb-8">{t.bridal.title}</h2>
            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto italic">
              "{t.bridal.description}"
            </p>

            <div className="grid md:grid-cols-2 gap-8 text-start max-w-3xl mx-auto mb-16">
              {t.bridal.includes.map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-white/80">
                  <div className="min-w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                    <Check className="w-4 h-4" />
                  </div>
                  {item}
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-8">
              <div className="text-4xl font-display text-gold">{t.bridal.price}</div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-12 py-5 rounded-full font-semibold shadow-2xl transition-all duration-300 hover:scale-105 text-xl flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-7 h-7" />
                {lang === 'en' ? 'Book on WhatsApp' : 'احجز عبر الواتساب'}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Subscriptions */}
      <section className="py-32 px-6 bg-charcoal/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title={t.packages.title} />
          <div className="grid md:grid-cols-3 gap-8">
            {t.packages.plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{opacity: 0, scale: 0.95}}
                whileInView={{opacity: 1, scale: 1}}
                viewport={{once: true}}
                transition={{delay: i * 0.1}}
                className="luxury-card p-10 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-gold mb-6 text-2xl font-display">
                  0{i + 1}
                </div>
                <h3 className="text-3xl font-display mb-4">{plan.sessions}</h3>
                <div className="text-4xl text-gold mb-8 font-display">{plan.price}</div>
                <button className="btn-outline w-full">{lang === 'en' ? 'Select Plan' : 'اختر الخطة'}</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Home Service */}
      <section id="home-service" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle title={t.homeService.title} centered={false} />
            <div className="space-y-8">
              <div className="luxury-glass p-8 rounded-[32px] border-l-4 border-gold">
                <div className="grid gap-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">{lang === 'en' ? 'Standard Sessions' : 'الجلسات العادية'}</span>
                    <span className="text-gold font-display">{t.homeService.pricing.standard}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">{lang === 'en' ? 'Head & Shoulders' : 'الرأس والأكتاف'}</span>
                    <span className="text-gold font-display">{t.homeService.pricing.headShoulders}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">{lang === 'en' ? 'Hand & Foot' : 'اليد والقدم'}</span>
                    <span className="text-gold font-display">{t.homeService.pricing.handFoot}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">{lang === 'en' ? 'Manicure & Pedicure' : 'الأظافر والقدمين'}</span>
                    <span className="text-gold font-display">{t.homeService.pricing.pediMani}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {t.homeService.includes.map((item, i) => (
                  <span key={i} className="px-4 py-2 bg-gold/10 text-gold rounded-full text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback src={IMAGES.bridal} alt="Home Service" className="aspect-[4/3]" />
            <div className="absolute -bottom-10 -right-10 luxury-glass p-8 rounded-[32px] max-w-sm hidden md:block">
              <p className="text-white/60 italic">
                {lang === 'en' 
                  ? 'Expert therapists bringing the high-end spa experience directly to your doorstep.' 
                  : 'معالجون خبراء ينقلون تجربة السبا الفاخرة مباشرة إلى باب منزلك.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-32 px-6 bg-charcoal/20">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title={lang === 'en' ? 'Guest Reviews' : 'آراء الضيوف'} />
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review, i) => (
              <motion.div
                key={i}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                className="luxury-card p-10"
              >
                <div className="flex text-gold mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-lg italic text-white/80 mb-8 leading-relaxed">
                  "{review.text[lang]}"
                </p>
                <div className="font-display uppercase tracking-widest text-gold text-sm">
                  — {review.author}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div className="luxury-card p-10 md:p-16">
            <SectionTitle title={t.contact.title} centered={false} />
            <div className="space-y-12">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gold/10 rounded-2xl text-gold">
                  <MapPin />
                </div>
                <div>
                  <h4 className="text-xl font-display mb-1">{t.contact.address}</h4>
                  <p className="text-white/40">{lang === 'en' ? 'Jabriya, Block 1A, Street 4' : 'الجابرية، قطعة 1أ، شارع 4'}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gold/10 rounded-2xl text-gold">
                  <Phone />
                </div>
                <div>
                  <h4 className="text-xl font-display mb-1">{t.contact.phone}</h4>
                  <p className="text-white/40">{t.contact.hours}</p>
                </div>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-6">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-5 rounded-full font-semibold shadow-xl transition-all duration-300 hover:scale-105 flex-1 text-center flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  {lang === 'en' ? 'Book on WhatsApp' : 'احجز عبر الواتساب'}
                </a>
                <a href={PHONE_LINK} className="btn-outline flex-1 text-center py-5">
                  {t.nav.call}
                </a>
              </div>
            </div>
          </div>

          <div className="h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11128.51408892784!2d48.0163351659103!3d29.3245464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf9ca96677f5bf%3A0x7d6c54784793f0b2!2zSmFicml5YSwgS3V3YWl0!5e0!3m2!1sen!2sae!4v1715678901234!5m2!1sen!2sae"
              className="w-full h-full rounded-[40px] grayscale invert opacity-50 contrast-125 border border-white/5"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="text-4xl font-display tracking-[0.4em] mb-12">MINERAL</div>
          
          <div className="flex gap-12 mb-12 text-white/40">
            <a href="#" className="hover:text-gold transition-colors"><Instagram /></a>
            <a href="#" className="hover:text-gold transition-colors"><Facebook /></a>
            <a href={WHATSAPP_LINK} className="hover:text-gold transition-colors"><MessageCircle /></a>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-12 text-sm uppercase tracking-widest text-white/40">
             <a href="#home">{t.nav.home}</a>
             <a href="#about">{t.nav.about}</a>
             <a href="#services">{t.nav.services}</a>
             <a href="#packages">{t.nav.packages}</a>
             <a href="#contact">{t.nav.contact}</a>
          </div>

          <div className="text-white/20 text-xs tracking-widest uppercase">
            {t.footer.rights}
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{scale: 0}}
        animate={{scale: 1}}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-110 transition-transform active:scale-95"
      >
        <MessageCircle className="w-8 h-8 fill-current" />
      </motion.a>
    </div>
  );
}
