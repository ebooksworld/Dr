import { CLINIC_IMAGES, type LocalizedText } from '../config/clinic';

export interface SkinConcern {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageNote: LocalizedText;
  treatmentSlug: string;
  treatmentLabel: LocalizedText;
}

export const SKIN_CONCERNS: SkinConcern[] = [
  {
    id: 'acne',
    title: {
      fr: 'Acné & Imperfections',
      ar: 'حب الشباب والشوائب',
      en: 'Acne & Blemish-Prone Skin',
    },
    summary: {
      fr: 'Compréhension des poussées inflammatoires ou rétentionnelles chez l’adolescent et l’adulte, accompagnée d’un suivi dermatologique progressif.',
      ar: 'تقييم وعلاج حب الشباب لدى المراهقين والبالغين وفق خطة طبية فردية ومواكبة مستمرة.',
      en: 'Clinical evaluation of adolescent and adult breakouts paired with individualized medical care and skin barrier support.',
    },
    image: CLINIC_IMAGES.acneTexture,
    imageNote: {
      fr: 'Illustration éducative cutanée',
      ar: 'صورة توضيحية تثقيفية',
      en: 'Educational skin illustration',
    },
    treatmentSlug: 'dermatologie-generale',
    treatmentLabel: {
      fr: 'Dermatologie Générale',
      ar: 'طب الجلد العام',
      en: 'General Dermatology',
    },
  },
  {
    id: 'pigmentation',
    title: {
      fr: 'Taches & Teint Irrégulier',
      ar: 'التصبغات وعدم توحد اللون',
      en: 'Uneven Tone & Pigmentation',
    },
    summary: {
      fr: 'Évaluation du mélasma, des taches solaires ou post-inflammatoires afin d’orienter vers une protection adaptée et des peelings médicaux si indiqués.',
      ar: 'تشخيص الكلف والبقع الشمسية أو آثار الالتهابات الجلدية واختيار بروتوكول الحماية والتقشير الطبي المناسب.',
      en: 'Assessment of sun spots, melasma, and uneven tone to guide photoprotection and physician-selected chemical peels.',
    },
    image: CLINIC_IMAGES.pigmentationTone,
    imageNote: {
      fr: 'Illustration éducative cutanée',
      ar: 'صورة توضيحية تثقيفية',
      en: 'Educational skin illustration',
    },
    treatmentSlug: 'peeling-medical',
    treatmentLabel: {
      fr: 'Peeling Médical (AHA · TCA)',
      ar: 'التقشير الطبي',
      en: 'Medical Chemical Peels',
    },
  },
  {
    id: 'aging-lines',
    title: {
      fr: 'Rides & Perte d’Éclat',
      ar: 'التجاعيد وفقدان النضارة',
      en: 'Fine Lines & Dullness',
    },
    summary: {
      fr: 'Accompagnement mesuré du vieillissement cutané grâce à la mésothérapie, au PRP, à la toxine botulinique ou à l’acide hyaluronique.',
      ar: 'عناية طبية متزنة بعلامات التقدم في السن عبر الميزوثيرابي، البلازما، البوتوكس، أو حمض الهيالورونيك.',
      en: 'Measured care for expression lines and surface dullness using mesotherapy, PRP, botulinum toxin, or hyaluronic acid.',
    },
    image: CLINIC_IMAGES.mesotherapyGlow,
    imageNote: {
      fr: 'Illustration éditoriale hydratation',
      ar: 'صورة تحريرية للترطيب',
      en: 'Editorial hydration visual',
    },
    treatmentSlug: 'toxine-botulinique',
    treatmentLabel: {
      fr: 'Toxine Botulinique & Esthétique',
      ar: 'الطب التجميلي والجلدي',
      en: 'Botulinum Toxin & Aesthetics',
    },
  },
  {
    id: 'psoriasis-chronic',
    title: {
      fr: 'Psoriasis & Peaux Sensibles',
      ar: 'الصدفية والبشرة الحساسة',
      en: 'Psoriasis & Sensitive Skin',
    },
    summary: {
      fr: 'Prise en charge médicale bienveillante des affections inflammatoires chroniques et exploration des allergies de contact par tests épicutanés.',
      ar: 'متابعة طبية مطمئنة للأمراض الجلدية المزمنة مثل الصدفية وتشخيص حساسية التلامس باختبارات الباتش تيست.',
      en: 'Compassionate medical care for chronic inflammatory conditions like psoriasis and patch testing for contact allergies.',
    },
    image: CLINIC_IMAGES.psoriasisSensitive,
    imageNote: {
      fr: 'Illustration consultation dermatologique',
      ar: 'صورة توضيحية للاستشارة',
      en: 'Clinical consultation visual',
    },
    treatmentSlug: 'dermato-allergologie',
    treatmentLabel: {
      fr: 'Dermato-Allergologie',
      ar: 'حساسية الجلد',
      en: 'Dermato-Allergology',
    },
  },
  {
    id: 'laser-indications',
    title: {
      fr: 'Pilosité, Tatouages & Rougeurs',
      ar: 'الشعر الزائد، الوشم والاحمرار',
      en: 'Hair, Tattoos & Vascular Spots',
    },
    summary: {
      fr: 'Indications ciblées par laser médical : épilation durable, détatouage, lésions vasculaires, remodelage et onychomycoses.',
      ar: 'حالات يعالجها الليزر الطبي بإشراف الدكتورة: إزالة الشعر، إزالة الوشم، الاحمرار الوعائي، تجديد البشرة وفطريات الأظافر.',
      en: 'Targeted medical laser care: hair removal, tattoo removal, visible vessels, remodeling, and fungal nail therapy.',
    },
    image: CLINIC_IMAGES.vascularLaser,
    imageNote: {
      fr: 'Illustration plateau laser médical',
      ar: 'صورة توضيحية لليزر الطبي',
      en: 'Medical laser visual',
    },
    treatmentSlug: 'lasers-medicaux',
    treatmentLabel: {
      fr: 'Lasers Médicaux',
      ar: 'الليزر الطبي',
      en: 'Medical Lasers',
    },
  },
  {
    id: 'hair-scalp',
    title: {
      fr: 'Cheveux, Cuir Chevelu & Ongles',
      ar: 'الشعر وفروة الرأس والأظافر',
      en: 'Hair, Scalp & Nail Concerns',
    },
    summary: {
      fr: 'Diagnostic des chutes de cheveux avec option PRP capillaire lorsque indiquée, et laser médical pour les onychomycoses.',
      ar: 'تشخيص تساقط الشعر مع خيار البلازما (PRP) عند الحاجة، وعلاج فطريات الأظافر بالليزر الطبي.',
      en: 'Evaluation of hair shedding with optional scalp PRP when indicated, plus medical laser support for onychomycosis.',
    },
    image: CLINIC_IMAGES.hairScalp,
    imageNote: {
      fr: 'Illustration éditoriale',
      ar: 'صورة تحريرية',
      en: 'Editorial visual',
    },
    treatmentSlug: 'prp-visage-cheveux',
    treatmentLabel: {
      fr: 'PRP Visage & Cheveux',
      ar: 'البلازما للوجه والشعر',
      en: 'PRP Face & Hair',
    },
  },
];
