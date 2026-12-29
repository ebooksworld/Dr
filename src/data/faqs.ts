import type { LocalizedText } from '../config/clinic';

export interface FAQItem {
  id: string;
  category: 'clinic' | 'medical' | 'aesthetic' | 'booking';
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQS: FAQItem[] = [
  {
    id: 'address',
    category: 'clinic',
    question: {
      fr: 'Où se trouve exactement le cabinet du Dr Ahlam Asriri ?',
      ar: 'أين توجد عيادة الدكتورة أحلام عسريري بالضبط؟',
      en: 'Where is Dr Ahlam Asriri’s clinic located?',
    },
    answer: {
      fr: 'Le cabinet est situé au 179, Boulevard Reda Guédira (anciennement Boulevard du Nil), 2ème étage, quartier Sidi Othmane / Sbata, au-dessus de la Pharmacie Adiba à Casablanca.',
      ar: 'تقع العيادة في 179 شارع رضا اكديرة (شارع النيل سابقاً)، الطابق الثاني، حي سيدي عثمان / سباتة، فوق صيدلية أديبة بالدار البيضاء.',
      en: 'The clinic is located at 179, Boulevard Reda Guédira (formerly Boulevard du Nil), 2nd Floor, Sidi Othmane / Sbata, above Pharmacie Adiba in Casablanca.',
    },
  },
  {
    id: 'hours-phone',
    category: 'booking',
    question: {
      fr: 'Comment confirmer les horaires d’ouverture et prendre rendez-vous ?',
      ar: 'كيف يمكن تأكيد أوقات العمل وحجز موعد؟',
      en: 'How can I confirm opening hours and book an appointment?',
    },
    answer: {
      fr: 'Les horaires n’étant pas standardisés en ligne, il est recommandé d’appeler directement le secrétariat au +212 5 22 56 20 13 ou d’envoyer une demande via notre formulaire en ligne. Toute demande nécessite une confirmation du cabinet.',
      ar: 'نظراً لعدم نشر جدول زمني موحد عبر الإنترنت، يُنصح بالاتصال مباشرة بالعيادة على الرقم +212 5 22 56 20 13 أو إرسال طلب حجز عبر الموقع، ويحتاج كل طلب إلى تأكيد من العيادة.',
      en: 'Because opening hours are not standardized online, we recommend calling +212 5 22 56 20 13 directly or submitting our online appointment request form. All requests require clinic confirmation.',
    },
  },
  {
    id: 'specialties',
    category: 'medical',
    question: {
      fr: 'Quelles sont les spécialités vérifiées du cabinet ?',
      ar: 'ما هي التخصصات المعتمدة في العيادة؟',
      en: 'What specialties are offered at the clinic?',
    },
    answer: {
      fr: 'D’après la plaque officielle du cabinet : dermatologie générale (adultes et enfants), dermatologie esthétique & cosmétologie (peeling AHA/TCA/combiné, mésothérapie Dermapen et pistolet injecteur, PRP visage et cheveux, toxine botulinique rides et sudation, comblement à l’acide hyaluronique), lasers médicaux (épilatoires, détatouages, vasculaires, remodelage-rajeunissement, onychomycoses) et dermato-allergologie (test allergologique épicutané).',
      ar: 'وفق اللوحة الرسمية للعيادة: طب الجلد العام (البالغون والأطفال)، طب الجلد التجميلي (التقشير AHA/TCA/المدمج، الميزوثيرابي، البلازما PRP للوجه والشعر، البوتوكس للتجاعيد والتعرق، الفيلر بحمض الهيالورونيك)، الليزر الطبي (إزالة الشعر، إزالة الوشم، الوعائي، التجديد، فطريات الأظافر)، وحساسية الجلد (اختبار الباتش تيست).',
      en: 'Per the clinic’s official specialty plaque: general dermatology (adults and children), aesthetic dermatology & cosmetology (AHA/TCA/combined peels, Dermapen & injector mesotherapy, face & hair PRP, botulinum toxin for lines and sweating, hyaluronic acid fillers), medical lasers (hair removal, tattoo removal, vascular, remodeling/rejuvenation, onychomycosis), and dermato-allergology (epicutaneous patch testing).',
    },
  },
  {
    id: 'prices',
    category: 'booking',
    question: {
      fr: 'Les tarifs des consultations ou des actes esthétiques sont-ils affichés ?',
      ar: 'هل أسعار الاستشارات والعلاجات التجميلية منشورة على الموقع؟',
      en: 'Are consultation or treatment prices listed online?',
    },
    answer: {
      fr: 'Non, aucun tarif n’est publié en ligne afin de ne pas induire en erreur. Le coût exact d’un protocole esthétique ou laser dépend de l’indication médicale et est précisé lors de la consultation.',
      ar: 'لا يتم نشر الأسعار عبر الإنترنت، إذ تختلف تكلفة كل بروتوكول تجميلي أو ليزر حسب التقييم الطبي، ويتم تحديدها بوضوح خلال الاستشارة.',
      en: 'No prices are published online because treatment plans and laser protocols are individualized. Applicable fees are explained clearly during your consultation.',
    },
  },
  {
    id: 'children-patch',
    category: 'medical',
    question: {
      fr: 'Faites-vous les tests allergologiques cutanés ?',
      ar: 'هل يتم إجراء اختبارات الحساسية الجلدية في العيادة؟',
      en: 'Do you perform skin allergy patch testing?',
    },
    answer: {
      fr: 'Oui, le cabinet réalise le test allergologique épicutané (patch-test) dans le cadre de la dermato-allergologie.',
      ar: 'نعم، توفر العيادة اختبار الحساسية الجلدي (الباتش تيست) ضمن تخصص حساسية الجلد.',
      en: 'Yes, the clinic performs epicutaneous patch testing within its dermato-allergology service.',
    },
  },
  {
    id: 'assistant-safety',
    category: 'aesthetic',
    question: {
      fr: 'L’assistant virtuel peut-il poser un diagnostic ?',
      ar: 'هل يمكن للمساعد الافتراضي تقديم تشخيص طبي؟',
      en: 'Can the virtual assistant diagnose my condition?',
    },
    answer: {
      fr: 'Non. L’assistant virtuel est un outil automatisé d’information générale (relié à des sources éducatives open-source). Il ne remplace jamais l’examen clinique du Dr Ahlam Asriri.',
      ar: 'لا. المساعد الافتراضي هو أداة آلية للمعلومات العامة فقط (متصلة بمصادر تثقيفية مفتوحة المصدر)، ولا يُغني أبداً عن الفحص الطبي لدى الدكتورة أحلام عسريري.',
      en: 'No. The virtual assistant provides automated general information (linked to open-source educational references) and never replaces an in-person clinical evaluation by Dr Ahlam Asriri.',
    },
  },
];
