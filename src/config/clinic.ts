export type Language = 'fr' | 'ar' | 'en';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export const CLINIC_IMAGES = {
  heroSkin: '/src/assets/images/hero_dermatology_skin_1798556562676.jpg',
  doctorConsult: '/src/assets/images/doctor_consultation_skin_1798556563766.jpg',
  acneTexture: '/src/assets/images/concern_acne_texture_1798556563175.jpg',
  laserTreatment: '/src/assets/images/treatment_laser_dermatology_1798556563941.jpg',
  mesotherapyGlow: '/src/assets/images/treatment_mesotherapy_glow_1798556564284.jpg',
  pigmentationTone: '/src/assets/images/concern_pigmentation_tone_1798556564549.jpg',
  psoriasisSensitive: '/src/assets/images/concern_psoriasis_sensitive_1798557939922.jpg',
  vascularLaser: '/src/assets/images/concern_vascular_laser_1798557939659.jpg',
  hairScalp: '/src/assets/images/concern_hair_scalp_care_1798557941711.jpg',
  chemicalPeel: '/src/assets/images/treatment_chemical_peel_1798557941138.jpg',
  prpVial: '/src/assets/images/treatment_prp_vial_1798557941476.jpg',
  botoxContour: '/src/assets/images/treatment_botox_contour_1798557942486.jpg',
  realHyaluronic: '/src/assets/images/real_hyaluronic_filler_1798558283531.jpg',
  realPatchTest: '/src/assets/images/real_patch_test_allergy_1798558282552.jpg',
  verifiedPlaque: '/assets/aistudio/image_0b3faa39.png',
} as const;

export const CLINIC_CONFIG = {
  clinicName: {
    fr: 'Cabinet Dr Ahlam Asriri',
    ar: 'عيادة الدكتورة أحلام عسريري',
    en: 'Dr Ahlam Asriri Clinic',
  },
  wordmark: 'Dr Ahlam Asriri',
  doctorName: 'Dr Ahlam Asriri',
  title: {
    fr: 'Médecin Dermatologue — Vénérologue',
    ar: 'طبيبة أخصائية في الأمراض الجلدية والتناسلية',
    en: 'Specialist Dermatologist & Venereologist',
  },
  city: {
    fr: 'Casablanca, Maroc',
    ar: 'الدار البيضاء، المغرب',
    en: 'Casablanca, Morocco',
  },
  address: {
    fr: '179, Boulevard Reda Guédira (ex-Boulevard du Nil), 2ème étage — Quartier Sidi Othmane / Sbata (au-dessus de la Pharmacie Adiba), Casablanca',
    ar: '179، شارع رضا اكديرة (شارع النيل سابقاً)، الطابق الثاني — حي سيدي عثمان / سباتة (فوق صيدلية أديبة)، الدار البيضاء',
    en: '179, Boulevard Reda Guédira (formerly Boulevard du Nil), 2nd Floor — Sidi Othmane / Sbata (above Pharmacie Adiba), Casablanca',
  },
  phoneDisplay: '+212 5 22 56 20 13',
  phoneHref: 'tel:+212522562013',
  email: 'ahlamasriri@yahoo.fr',
  emailHref: 'mailto:ahlamasriri@yahoo.fr',
  // Leave blank until the clinic supplies an official mobile WhatsApp number.
  // Never fabricate a phone number.
  whatsappNumber: '',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=179+Boulevard+Reda+Guedira+Pharmacie+Adiba+Casablanca+Morocco',
  hoursNote: {
    fr: 'Horaires sur confirmation téléphonique au +212 5 22 56 20 13',
    ar: 'تُؤكَّد مواعيد العمل هاتفياً عبر الرقم +212 5 22 56 20 13',
    en: 'Opening hours confirmed by phone at +212 5 22 56 20 13',
  },
  languagesSpoken: {
    fr: 'Français · Arabe',
    ar: 'العربية · الفرنسية',
    en: 'French · Arabic',
  },
  specialtiesSummary: {
    fr: 'Dermatologie Générale · Esthétique & Cosmétologie · Lasers Médicaux · Dermato-Allergologie',
    ar: 'طب الجلد العام · الطب التجميلي · الليزر الطبي · حساسية الجلد',
    en: 'General Dermatology · Aesthetic Medicine · Medical Lasers · Dermato-Allergology',
  },
} as const;

export function buildWhatsAppUrl(message: string): string | null {
  const digits = CLINIC_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
