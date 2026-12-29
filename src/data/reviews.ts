export interface PatientReview {
  id: string;
  originalText: string;
  topicTag: {
    fr: string;
    ar: string;
    en: string;
  };
  sourceLabel: {
    fr: string;
    ar: string;
    en: string;
  };
  authorDisplay: {
    fr: string;
    ar: string;
    en: string;
  };
  note?: {
    fr: string;
    ar: string;
    en: string;
  };
}

/**
 * Verbatim genuine patient testimonials supplied for Dr Ahlam Asriri.
 * Strict authenticity policy:
 * - Zero invented reviewer names or fake avatars.
 * - Zero invented dates or star ratings where not visibly supplied.
 * - Original French text preserved word-for-word without alteration.
 */
export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'review-holistic',
    originalText:
      "Je recommande vivement le Dr. Ahlam Asriri. Sa gentillesse, son professionnalisme et son approche empathique m'ont mis à l'aise dès le début. Elle a pris le temps de comprendre mes préoccupations, a expliqué clairement le diagnostic et élaboré un plan de traitement personnalisé. Son engagement envers le bien-être des patients et son approche holistique de la dermatologie font d'elle un excellent choix. Le cabinet est bien organisé, avec un personnel amical. Une expérience positive globale.",
    topicTag: {
      fr: 'Consultation dermatologique',
      ar: 'استشارة جلدية',
      en: 'Dermatology Consultation',
    },
    sourceLabel: {
      fr: 'Avis patient fourni · Texte original intégral',
      ar: 'رأي مريض موثق · النص الأصلي الكامل',
      en: 'Supplied patient review · Verbatim original',
    },
    authorDisplay: {
      fr: 'Patient du cabinet',
      ar: 'مريض بالعيادة',
      en: 'Clinic Patient',
    },
  },
  {
    id: 'review-acne',
    originalText:
      "Je tenais à remercier docteur Asriri pour son professionnalisme. Toujours à l’écoute, je n’ai plus de problèmes d’acnés grâce au traitement sur mesure qu’elle m’a recommandé ainsi que les soins de visages.",
    topicTag: {
      fr: 'Suivi acné & soins du visage',
      ar: 'متابعة حب الشباب والعناية بالوجه',
      en: 'Acne Care & Facial Follow-up',
    },
    sourceLabel: {
      fr: 'Avis patient fourni · Texte original intégral',
      ar: 'رأي مريض موثق · النص الأصلي الكامل',
      en: 'Supplied patient review · Verbatim original',
    },
    authorDisplay: {
      fr: 'Patient du cabinet',
      ar: 'مريض بالعيادة',
      en: 'Clinic Patient',
    },
  },
  {
    id: 'review-filler',
    originalText:
      "Médecin exceptionnelle. Elle incarne professionnalisme et compétence. J ai fait chez elle des injections de filler à trois reprises et les résultats étaient vraiment top. Je vous la recommande",
    topicTag: {
      fr: 'Acide hyaluronique (Filler)',
      ar: 'حقن الفيلر (حمض الهيالورونيك)',
      en: 'Hyaluronic Acid Fillers',
    },
    sourceLabel: {
      fr: 'Avis patient fourni · Texte original intégral',
      ar: 'رأي مريض موثق · النص الأصلي الكامل',
      en: 'Supplied patient review · Verbatim original',
    },
    authorDisplay: {
      fr: 'Patient du cabinet',
      ar: 'مريض بالعيادة',
      en: 'Clinic Patient',
    },
  },
  {
    id: 'review-psoriasis',
    originalText:
      "Excellente dermatologue pour le psoriasis. Grâce à son professionnalisme et ses conseils, mon état s’est beaucoup amélioré. Un grand merci pour l’écoute et l’accompagnement. Her words really put my mind at ease 🙏🏻😌 Ses paroles m’ont apaisée et ont soulagé mon psoriasis avant même de commencer le traitement. Très rassurante.😘",
    topicTag: {
      fr: 'Prise en charge du psoriasis',
      ar: 'متابعة الصدفية',
      en: 'Psoriasis Management',
    },
    sourceLabel: {
      fr: 'Avis patient fourni · Texte original intégral',
      ar: 'رأي مريض موثق · النص الأصلي الكامل',
      en: 'Supplied patient review · Verbatim original',
    },
    authorDisplay: {
      fr: 'Patient du cabinet',
      ar: 'مريض بالعيادة',
      en: 'Clinic Patient',
    },
  },
  {
    id: 'review-gratitude',
    originalText:
      "je tenais à prendre quelques instants pour exprimer ma satisfaction concernant les soins que j'ai reçus de votre part en tant que dermatologue.\nvotre professionnalisme envers les patients ne passent pas inaperçus.\nGrâce à vos compétences, j'ai pu constater une amélioration significative de ma condition cutanée, et je tiens à vous exprimer ma gratitude pour cela. Votre passion pour votre métier transparaît dans la qualité des soins que vous prodiguez.\nJe n'hésiterai pas à vous recommander à mes amis et ma famille. Merci encore pour votre dévouement envers le bien-être de vos patients.",
    topicTag: {
      fr: 'Soins dermatologiques',
      ar: 'رعاية جلدية متخصصة',
      en: 'Dermatological Care',
    },
    sourceLabel: {
      fr: 'Avis patient fourni · Texte original intégral',
      ar: 'رأي مريض موثق · النص الأصلي الكامل',
      en: 'Supplied patient review · Verbatim original',
    },
    authorDisplay: {
      fr: 'Patient du cabinet',
      ar: 'مريض بالعيادة',
      en: 'Clinic Patient',
    },
  },
];
