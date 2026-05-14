import {Language, Service, Testimonial} from './types';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      packages: 'Packages',
      homeService: 'Home Service',
      gallery: 'Gallery',
      contact: 'Contact',
      whatsapp: 'WhatsApp Us',
      call: 'Call Now',
    },
    hero: {
      title: 'Luxury Wellness For Men',
      subtitle: 'Premium massage therapies and wellness experiences designed for modern gentlemen.',
      book: 'Book Appointment',
    },
    about: {
      title: 'About Mineral Spa',
      content: 'Mineral Spa is a premium men’s wellness destination in Jabriya, Kuwait, offering luxury massage therapy and elite relaxation experiences.',
    },
    services: {
      massage: 'Massage Treatments',
      facial: 'Facial Treatments',
      handFoot: 'Hand & Foot Treatment',
    },
    bridal: {
      title: 'Bridal Package',
      subtitle: 'For the groom who deserves excellence',
      description: 'A comprehensive journey of relaxation and rejuvenation before your big day.',
      includes: [
        'Relax Massage',
        'Scrub Massage',
        'Royal Hand & Foot Care',
        'Deep Facial Cleaning with Collagen',
        'Free Massage Session After Wedding',
      ],
      price: '90KD / 330MINS',
    },
    packages: {
      title: 'Packages & Subscriptions',
      plans: [
        {sessions: '5 Sessions', price: '90KD'},
        {sessions: '9 Sessions', price: '170KD'},
        {sessions: '12 Sessions', price: '220KD'},
      ],
    },
    homeService: {
      title: 'Home Services',
      pricing: {
        standard: '32KD / 60MINS • 41KD / 90MINS',
        headShoulders: '36KD / 60MINS • 45KD / 90MINS',
        handFoot: '13KD / 30MINS',
        pediMani: '26KD / 60MINS',
      },
      includes: ['Relax Massage', 'Deep Tissue', 'Hot Stone', 'Scrub Massage', 'Cupping Massage'],
    },
    contact: {
      title: 'Contact Us',
      address: 'Jabriya, Kuwait',
      hours: '1 PM – 1 AM',
      phone: '+965 507 03157',
    },
    footer: {
      rights: '© 2026 Mineral Spa For Men. All Rights Reserved.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      packages: 'الباقات',
      homeService: 'خدمة المنازل',
      gallery: 'المعرض',
      contact: 'اتصل بنا',
      whatsapp: 'واتساب',
      call: 'اتصال',
    },
    hero: {
      title: 'رفاهية فاخرة للرجال',
      subtitle: 'تجارب تدليك وعناية فاخرة مصممة للرجل العصري.',
      book: 'احجز الآن',
    },
    about: {
      title: 'عن مينيرال سبا',
      content: 'مينيرال سبا هو وجهة فاخرة للعناية والاسترخاء للرجال في الجابرية، الكويت، يقدم خدمات تدليك فاخرة وتجارب استرخاء متميزة.',
    },
    services: {
      massage: 'علاجات التدليك',
      facial: 'علاجات الوجه',
      handFoot: 'علاج اليد والقدم',
    },
    bridal: {
      title: 'باقة المعاريس',
      subtitle: 'للعريس الذي يستحق الأفضل',
      description: 'رحلة شاملة من الاسترخاء وتجديد النشاط قبل يومك الكبير.',
      includes: [
        'مساج استرخائي',
        'مساج تقشيري',
        'عناية ملكية لليد والقدم',
        'تنظيف بشرة عميق بالكولاجين',
        'جلسة مساج مجانية بعد الزفاف',
      ],
      price: '90 د.ك / 330 دقيقة',
    },
    packages: {
      title: 'باقات الاشتراكات والتوفير',
      plans: [
        {sessions: '5 جلسات', price: '90 د.ك'},
        {sessions: '9 جلسات', price: '170 د.ك'},
        {sessions: '12 جلسة', price: '220 د.ك'},
      ],
    },
    homeService: {
      title: 'الخدمة المنزلية',
      pricing: {
        standard: '32 د.ك / 60 دقيقة • 41 د.ك / 90 دقيقة',
        headShoulders: '36 د.ك / 60 دقيقة • 45 د.ك / 90 دقيقة',
        handFoot: '13 د.ك / 30 دقيقة',
        pediMani: '26 د.ك / 60 دقيقة',
      },
      includes: ['مساج استرخائي', 'مساج الأنسجة العميقة', 'مساج الحجر الساخن', 'مساج تقشيري', 'مساج كاسات الهواء'],
    },
    contact: {
      title: 'اتصل بنا',
      address: 'الجابرية، الكويت',
      hours: '1 ظهراً – 1 صباحاً',
      phone: '+965 507 03157',
    },
    footer: {
      rights: '© 2026 مينيرال سبا للرجال. جميع الحقوق محفوظة.',
    },
  },
};

export const MASSAGE_SERVICES: Service[] = [
  {
    id: 'relax',
    title: {en: 'Relax Massage', ar: 'مساج استرخائي'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '21KD', ar: '21 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '29KD', ar: '29 د.ك'}},
    ],
  },
  {
    id: 'sport',
    title: {en: 'Sport Massage', ar: 'مساج رياضي'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '21KD', ar: '21 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '29KD', ar: '29 د.ك'}},
    ],
  },
  {
    id: 'deep-tissue',
    title: {en: 'Deep Tissue', ar: 'مساج الأنسجة العميقة'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '21KD', ar: '21 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '29KD', ar: '29 د.ك'}},
    ],
  },
  {
    id: 'hot-stone',
    title: {en: 'Hot Stone', ar: 'مساج الحجر الساخن'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '21KD', ar: '21 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '29KD', ar: '29 د.ك'}},
    ],
  },
  {
    id: 'scrub',
    title: {en: 'Scrub Massage', ar: 'مساج تقشيري'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '21KD', ar: '21 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '29KD', ar: '29 د.ك'}},
    ],
  },
  {
    id: 'cupping',
    title: {en: 'Cupping Massage', ar: 'مساج كاسات الهواء'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '21KD', ar: '21 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '29KD', ar: '29 د.ك'}},
    ],
  },
  {
    id: 'head-shoulders',
    title: {en: 'Head & Shoulders', ar: 'مساج الرأس والأكتاف'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '25KD', ar: '25 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '32KD', ar: '32 د.ك'}},
    ],
  },
  {
    id: 'four-hands',
    title: {en: 'Four Hands Massage', ar: 'مساج الأيدي الأربعة'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '31KD', ar: '31 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '39KD', ar: '39 د.ك'}},
    ],
  },
  {
    id: 'foot',
    title: {en: 'Foot Massage', ar: 'مساج القدم'},
    variants: [
      {label: {en: '60 MINS', ar: '60 دقيقة'}, price: {en: '18KD', ar: '18 د.ك'}},
      {label: {en: '90 MINS', ar: '90 دقيقة'}, price: {en: '26KD', ar: '26 د.ك'}},
    ],
  },
];

export const FACIAL_SERVICES: Service[] = [
  {
    id: 'cleaning-facial',
    title: {en: 'Cleaning Facial', ar: 'تنظيف البشرة + ماسك'},
    duration: {en: '60 MINS', ar: '60 دقيقة'},
    price: {en: '21KD', ar: '21 د.ك'},
  },
  {
    id: 'deep-facial',
    title: {en: 'Deep Skin Cleaning + Blackhead Removal + Freshness Ampoule', ar: 'تنظيف البشرة العميق + إزالة الرؤوس السوداء + أمبولة النضارة'},
    duration: {en: '90 MINS', ar: '90 دقيقة'},
    price: {en: '26KD', ar: '26 د.ك'},
  },
];

export const GROOMING_SERVICES: Service[] = [
  {
    id: 'manicure',
    title: {en: 'Manicure', ar: 'عناية الأظافر'},
    duration: {en: '30 MINS', ar: '30 دقيقة'},
    price: {en: '8KD', ar: '8 د.ك'},
  },
  {
    id: 'pedicure',
    title: {en: 'Pedicure', ar: 'عناية القدمين'},
    duration: {en: '30 MINS', ar: '30 دقيقة'},
    price: {en: '8KD', ar: '8 د.ك'},
  },
  {
    id: 'mani-pedi',
    title: {en: 'Manicure & Pedicure', ar: 'عناية الأظافر والقدمين'},
    duration: {en: '60 MINS', ar: '60 دقيقة'},
    price: {en: '16KD', ar: '16 د.ك'},
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: {en: 'The best massage ever in Kuwait.', ar: 'أفضل مساج في الكويت على الإطلاق.'},
    author: 'El Mish',
  },
  {
    text: {en: 'Excellent. Clean. Relaxing.', ar: 'ممتاز. نظيف. مريح للأعصاب.'},
    author: 'Hussain Bahman',
  },
  {
    text: {en: 'Wonderful experience with great service.', ar: 'تجربة رائعة مع خدمة ممتازة.'},
    author: 'Mohammed Afifi',
  },
];

export const WHATSAPP_NUMBER = '96550703157';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_LINK = `tel:+${WHATSAPP_NUMBER}`;

export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1544161515-4af6b1d8d16c?q=80&w=2070&auto=format&fit=crop',
  massage: 'https://lh3.googleusercontent.com/d/1WYnhP1dwPzuQR1LhcqiADSRxjCm0B6eJ',
  facial: 'https://lh3.googleusercontent.com/d/196eLCqPP8xHEQ1vxdtpa-7I56AyN5ePn',
  grooming: 'https://lh3.googleusercontent.com/d/1aTtmUd6cxnPSnVhf77fAPejCIBZnciTj',
  bridal: 'https://lh3.googleusercontent.com/d/1q3eQYVpe71Lr66v8f_3feWI7nMRkqpro',
  lobby: 'https://lh3.googleusercontent.com/d/1Xx4O_M_aFgjNyz_oT5SAOXUX4RqCvwM4',
};
