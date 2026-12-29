import { CLINIC_IMAGES, type LocalizedText } from '../config/clinic';

export type TreatmentCategory = 'medical' | 'aesthetic' | 'laser' | 'allergology';

export interface TreatmentFAQ {
  q: LocalizedText;
  a: LocalizedText;
}

export interface Treatment {
  slug: string;
  category: TreatmentCategory;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  shortDesc: LocalizedText;
  heroImage: string;
  showPhotoOnHome?: boolean;
  intro: LocalizedText;
  whatItInvolves: {
    fr: string[];
    ar: string[];
    en: string[];
  };
  benefits: {
    fr: string[];
    ar: string[];
    en: string[];
  };
  whatToExpect: LocalizedText;
  precautions: LocalizedText;
  faqs: TreatmentFAQ[];
}

export const TREATMENTS: Treatment[] = [
  {
    slug: 'dermatologie-generale',
    category: 'medical',
    index: '01',
    title: {
      fr: 'Dermatologie Générale',
      ar: 'طب الجلد العام',
      en: 'General Dermatology',
    },
    subtitle: {
      fr: 'Adultes et Enfants · Diagnostic & Suivi Médical',
      ar: 'البالغون والأطفال · التشخيص والمتابعة الطبية',
      en: 'Adults & Children · Clinical Diagnosis & Care',
    },
    shortDesc: {
      fr: 'Prise en charge médicale des affections de la peau, des cheveux et des ongles chez l’adulte et l’enfant, incluant l’acné et le psoriasis.',
      ar: 'رعاية طبية شاملة لأمراض الجلد والشعر والأظافر للبالغين والأطفال، بما في ذلك حب الشباب والصدفية.',
      en: 'Medical care for skin, hair, and nail conditions across adults and children, including acne and psoriasis.',
    },
    heroImage: CLINIC_IMAGES.doctorConsult,
    intro: {
      fr: 'La consultation de dermatologie générale permet d’établir un diagnostic clinique rigoureux pour l’ensemble des pathologies cutanées, du cuir chevelu et des ongles, aussi bien chez l’adulte que chez l’enfant. Chaque plan de soin est adapté à la physiologie de la peau, au mode de vie et à l’évolution observée.',
      ar: 'تتيح استشارة طب الجلد العام وضع تشخيص سريري دقيق لجميع أمراض الجلد وفروة الرأس والأظافر لدى البالغين والأطفال، مع إعداد خطة علاجية فردية تتناسب مع طبيعة البشرة وتطور الحالة.',
      en: 'A general dermatology consultation establishes a careful clinical diagnosis for conditions affecting the skin, scalp, and nails in both adults and children, guiding an individualized medical care plan.',
    },
    whatItInvolves: {
      fr: [
        'Examen clinique détaillé et dermoscopique si nécessaire',
        'Suivi personnalisé de l’acné de l’adolescent et de l’adulte',
        'Prise en charge et accompagnement des dermatoses chroniques telles que le psoriasis',
        'Surveillance et traitement des affections pédiatriques courantes',
      ],
      ar: [
        'فحص سريري دقيق وبالمنظار الجلدي عند الحاجة',
        'متابعة مخصصة لحب الشباب لدى المراهقين والبالغين',
        'مواكبة وعلاج الأمراض الجلدية المزمنة مثل الصدفية',
        'رعاية أمراض الجلد الشائعة لدى الأطفال',
      ],
      en: [
        'Detailed clinical examination and dermoscopy when indicated',
        'Individualized management of adolescent and adult acne',
        'Structured follow-up for chronic skin conditions such as psoriasis',
        'Evaluation and care for common pediatric skin conditions',
      ],
    },
    benefits: {
      fr: [
        'Compréhension claire du diagnostic et des facteurs déclenchants',
        'Traitements prescrits de façon progressive et sécurisée',
        'Accompagnement attentif dans la durée pour les pathologies récidivantes',
      ],
      ar: [
        'فهم واضح للتشخيص والعوامل المحفزة للحالة',
        'وصفات علاجية مدروسة وتدريجية وآمنة',
        'متابعة مستمرة للحالات الجلدية المزمنة أو المتكررة',
      ],
      en: [
        'Clear explanation of the diagnosis and contributing factors',
        'Thoughtful, stepwise medical protocols tailored to your skin',
        'Long-term support for chronic or recurring dermatological concerns',
      ],
    },
    whatToExpect: {
      fr: 'La consultation débute par une écoute attentive de votre historique cutané, suivie d’un examen ciblé et d’explications claires sur le protocole proposé et les soins d’hygiène adaptés à domicile.',
      ar: 'تبدأ الاستشارة بالاستماع الدقيق لتاريخ بشرتك الصحي، يليها فحص شامل وشرح مبسط لخطة العلاج وروتين العناية اليومية المناسب.',
      en: 'Your visit begins with an attentive review of your skin history, followed by a focused clinical exam and practical guidance on prescribed therapy and daily skincare.',
    },
    precautions: {
      fr: 'Apportez vos ordonnances antérieures et la liste des produits cosmétiques ou médicaments en cours. Ne modifiez pas un traitement chronique sans avis médical.',
      ar: 'يُنصح بإحضار الوصفات الطبية السابقة وقائمة المستحضرات أو الأدوية المستخدمة حالياً. لا تُوقف أي علاج مزمن دون استشارة الطبيب.',
      en: 'Please bring previous prescriptions and a list of current skincare products or medications. Do not alter ongoing chronic therapy without medical advice.',
    },
    faqs: [
      {
        q: {
          fr: 'Le cabinet reçoit-il les enfants ?',
          ar: 'هل تستقبل العيادة الأطفال؟',
          en: 'Does the clinic treat children?',
        },
        a: {
          fr: 'Oui, la dermatologie générale au cabinet couvre les adultes et les enfants.',
          ar: 'نعم، يشمل طب الجلد العام في العيادة كلاً من البالغين والأطفال.',
          en: 'Yes, general dermatology care covers both adults and children.',
        },
      },
      {
        q: {
          fr: 'Accompagnez-vous le suivi du psoriasis et de l’acné ?',
          ar: 'هل توفر العيادة متابعة لحالات الصدفية وحب الشباب؟',
          en: 'Do you manage psoriasis and acne?',
        },
        a: {
          fr: 'Oui, ces pathologies chroniques font partie intégrante des consultations de dermatologie générale.',
          ar: 'نعم، تندرج هذه الحالات ضمن الاستشارات الأساسية لطب الجلد العام.',
          en: 'Yes, both conditions are regularly managed through individualized dermatology consultations.',
        },
      },
    ],
  },
  {
    slug: 'peeling-medical',
    category: 'aesthetic',
    index: '02',
    title: {
      fr: 'Peeling Médical',
      ar: 'التقشير الطبي',
      en: 'Medical Chemical Peels',
    },
    subtitle: {
      fr: 'AHA · TCA · Combiné',
      ar: 'أحماض الفواكه AHA · TCA · تقشير مدمج',
      en: 'AHA · TCA · Combined Formulations',
    },
    shortDesc: {
      fr: 'Renouvellement cutané maîtrisé par acides de fruits (AHA), acide trichloroacétique (TCA) ou protocoles combinés selon le phototype.',
      ar: 'تجديد مدروس للبشرة باستعمال أحماض الفواكه (AHA) أو حمض TCA أو البروتوكولات المدمجة حسب نوع البشرة.',
      en: 'Controlled epidermal renewal using AHA, TCA, or combined medical peel formulations tailored to skin phototype.',
    },
    heroImage: CLINIC_IMAGES.chemicalPeel,
    showPhotoOnHome: true,
    intro: {
      fr: 'Les peelings médicaux AHA, TCA et combinés stimulent le renouvellement des couches superficielles ou moyennes de la peau pour unifier le teint, affiner le grain et atténuer certaines irrégularités pigmentaires ou post-acnéiques.',
      ar: 'تساعد جلسات التقشير الطبي (AHA وTCA والتقشير المدمج) على تحفيز تجديد خلايا البشرة السطحية أو المتوسطة لتوحيد اللون وتحسين الملمس وتخفيف بعض التصبغات وآثار حب الشباب.',
      en: 'Medical AHA, TCA, and combined peels encourage controlled cell turnover to refine skin texture, brighten dull tone, and address selected pigmentary or post-acne irregularities.',
    },
    whatItInvolves: {
      fr: [
        'Évaluation préalable du phototype et de la sensibilité cutanée',
        'Peeling AHA pour l’éclat, la texture et les peaux ternes ou à tendance acnéique',
        'Peeling TCA ou combiné pour des indications ciblées définies par le médecin',
        'Routine apaisante et photoprotection stricte post-séance',
      ],
      ar: [
        'تقييم مسبق للون البشرة وحساسيتها',
        'تقشير AHA للإشراقة وتحسين ملمس البشرة الباهتة أو المعرضة لحب الشباب',
        'تقشير TCA أو مدمج لحالات محددة يقررها الطبيب',
        'روتين مهدئ وواقي شمس صارم بعد الجلسة',
      ],
      en: [
        'Pre-treatment assessment of phototype and skin sensitivity',
        'AHA peels for radiance, texture, and blemish-prone skin',
        'TCA or combined peels for physician-selected targeted concerns',
        'Soothing recovery care and strict sun protection afterward',
      ],
    },
    benefits: {
      fr: [
        'Aspect plus homogène et lumineux du teint',
        'Affinement progressif du grain de peau et des pores',
        'Adaptation précise de la concentration à chaque patient',
      ],
      ar: [
        'مظهر أكثر تجانساً وإشراقة للون البشرة',
        'تنعيم تدريجي لملمس البشرة والمسام',
        'ضبط دقيق لتركيز التقشير حسب احتياج كل مريض',
      ],
      en: [
        'More even, luminous complexion over planned sessions',
        'Progressive refinement of skin texture and surface pores',
        'Carefully titrated concentration matched to individual tolerance',
      ],
    },
    whatToExpect: {
      fr: 'Une sensation de picotement temporaire peut être ressentie pendant l’application. Selon le type de peeling choisi, une légère rougeur ou desquamation fine peut survenir pendant quelques jours.',
      ar: 'قد يُلاحظ إحساس مؤقت بالوخز أثناء التطبيق. وبحسب نوع التقشير، قد يظهر احمرار خفيف أو تقشر لطيف لبضعة أيام.',
      en: 'Mild tingling during application is common. Depending on peel depth, temporary redness or light flaking may follow for several days.',
    },
    precautions: {
      fr: 'Évitez toute exposition solaire directe avant et après la séance. Signalez tout antécédent d’herpès, de grossesse ou d’utilisation récente de rétinoïdes.',
      ar: 'يجب تجنب التعرض المباشر للشمس قبل الجلسة وبعدها، وإبلاغ الطبيب عن أي سوابق للهربس أو الحمل أو استخدام الريتينويدات.',
      en: 'Avoid direct sun exposure before and after treatment. Inform the doctor of any history of cold sores, pregnancy, or recent retinoid use.',
    },
    faqs: [
      {
        q: {
          fr: 'Peut-on faire un peeling en été ?',
          ar: 'هل يمكن إجراء التقشير خلال الصيف؟',
          en: 'Can chemical peels be done in summer?',
        },
        a: {
          fr: 'La faisabilité dépend du type de peeling, de votre phototype et de votre exposition solaire. Le médecin décide toujours lors de la consultation.',
          ar: 'يعتمد ذلك على نوع التقشير ولون البشرة ودرجة التعرض للشمس. ويحدد الطبيب التوقيت الأنسب خلال الفحص.',
          en: 'Timing depends on peel depth, skin phototype, and sun exposure habits. Dr Ahlam Asriri advises the safest schedule during consultation.',
        },
      },
    ],
  },
  {
    slug: 'mesotherapie',
    category: 'aesthetic',
    index: '03',
    title: {
      fr: 'Mésothérapie',
      ar: 'الميزوثيرابي',
      en: 'Mesotherapy',
    },
    subtitle: {
      fr: 'Dermapen · Pistolet Injecteur',
      ar: 'ديرمابن · مسدس الحقن الدقيق',
      en: 'Dermapen · Injector Gun',
    },
    shortDesc: {
      fr: 'Revitalisation cutanée superficielle par micro-aiguilles (Dermapen) ou pistolet injecteur afin de nourrir et hydrater la peau.',
      ar: 'تنشيط وتغذية البشرة باستخدام تقنية الإبر الدقيقة (ديرمابن) أو مسدس الحقن الدقيق لدعم الترطيب والنضارة.',
      en: 'Targeted superficial skin revitalization via Dermapen microneedling or injector gun to support hydration and glow.',
    },
    heroImage: CLINIC_IMAGES.mesotherapyGlow,
    intro: {
      fr: 'La mésothérapie réalisée au Dermapen ou au pistolet injecteur délivre des complexes hydratants et revitalisants adaptés dans le derme superficiel, soutenant la souplesse, la microcirculation et l’éclat naturel du visage.',
      ar: 'يعمل الميزوثيرابي عبر جهاز الديرمابن أو مسدس الحقن الدقيق على إيصال مركبات مرطبة ومنشطة إلى الطبقات السطحية للجلد لدعم مرونة البشرة وإشراقتها الطبيعية.',
      en: 'Mesotherapy performed with Dermapen or a precision injector delivers tailored revitalizing complexes into superficial skin layers to support elasticity, texture, and natural radiance.',
    },
    whatItInvolves: {
      fr: [
        'Nettoyage et préparation médicale rigoureuse de la peau',
        'Application au Dermapen (microneedling médical) ou au pistolet injecteur',
        'Sélection du protocole selon les besoins : hydratation, teint terne, grain irrégulier',
      ],
      ar: [
        'تنظيف وتحضير طبي دقيق للبشرة',
        'التطبيق عبر الديرمابن الطبي أو مسدس الحقن',
        'اختيار التركيبة حسب الحاجة: ترطيب، إشراقة، أو تحسين الملمس',
      ],
      en: [
        'Thorough clinical cleansing and skin preparation',
        'Delivery via medical Dermapen microneedling or precision injector gun',
        'Protocol selection tailored to hydration, dullness, or textural concerns',
      ],
    },
    benefits: {
      fr: [
        'Hydratation et confort cutané améliorés',
        'Aspect reposé et lumineux sans modification des volumes',
        'Reprise rapide des activités courantes dans la majorité des cas',
      ],
      ar: [
        'تحسين ترطيب البشرة ومرونتها',
        'مظهر منتعش وطبيعي دون تغيير ملامح الوجه أو حجمه',
        'عودة سريعة للأنشطة اليومية في أغلب الحالات',
      ],
      en: [
        'Enhanced skin hydration and surface suppleness',
        'Refreshed, natural appearance without altering facial volume',
        'Minimal downtime for most everyday activities',
      ],
    },
    whatToExpect: {
      fr: 'De légères rougeurs diffuses ou de discrets points peuvent persister 24 à 48 heures selon la technique employée. Des soins apaisants et une protection solaire sont recommandés.',
      ar: 'قد يظهر احمرار خفيف يستمر عادة من 24 إلى 48 ساعة حسب التقنية المستعملة، مع التوصية بمرطب مهدئ وواقي شمس.',
      en: 'Mild transient redness or tiny marks typically settle within 24 to 48 hours. Soothing skincare and sun protection are advised.',
    },
    precautions: {
      fr: 'Évitez le maquillage occlusif, le sauna et l’effort physique intense durant les 24 heures suivant la séance.',
      ar: 'يُفضل تجنب المكياج الثقيل والساونا والمجهود الرياضي المكثف خلال الـ 24 ساعة الأولى بعد الجلسة.',
      en: 'Avoid heavy makeup, saunas, and intense exercise for 24 hours following treatment.',
    },
    faqs: [],
  },
  {
    slug: 'prp-visage-cheveux',
    category: 'aesthetic',
    index: '04',
    title: {
      fr: 'Plasma Riche en Plaquettes (PRP)',
      ar: 'البلازما الغنية بالصفائح (PRP)',
      en: 'Platelet-Rich Plasma (PRP)',
    },
    subtitle: {
      fr: 'Visage & Cheveux',
      ar: 'للوجه والشعر',
      en: 'Face & Hair / Scalp',
    },
    shortDesc: {
      fr: 'Biostimulation autologue utilisant les plaquettes du patient pour accompagner la qualité de la peau du visage et la densité capillaire.',
      ar: 'تحفيز حيوي ذاتي يعتمد على بلازما المريض نفسه لدعم جودة بشرة الوجه وصحة فروة الرأس والشعر.',
      en: 'Autologous biostimulation using the patient’s own platelet-rich plasma to support facial skin quality and scalp vitality.',
    },
    heroImage: CLINIC_IMAGES.prpVial,
    showPhotoOnHome: true,
    intro: {
      fr: 'Le PRP (Plasma Riche en Plaquettes) repose sur un prélèvement sanguin autologue centrifugé au cabinet pour isoler une fraction riche en facteurs de croissance. Il est utilisé en dermatologie esthétique pour le visage et les cheveux.',
      ar: 'يعتمد علاج PRP على عينة دم ذاتية من المريض تخضع للطرد المركزي لاستخلاص البلازما الغنية بعوامل النمو، ويُستخدم لدعم نضارة الوجه وكثافة الشعر.',
      en: 'PRP uses a small sample of the patient’s own blood, carefully centrifuged to concentrate platelet growth factors for aesthetic facial rejuvenation and scalp support.',
    },
    whatItInvolves: {
      fr: [
        'Bilan dermatologique préalable pour confirmer l’indication',
        'Préparation stérile du plasma autologue du patient',
        'Micro-injections ciblées au niveau du visage ou du cuir chevelu',
      ],
      ar: [
        'تقييم طبي مسبق لتأكيد ملاءمة العلاج',
        'تحضير معقم للبلازما الذاتية للمريض',
        'حقن دقيقة وموجهة في الوجه أو فروة الرأس',
      ],
      en: [
        'Clinical assessment to confirm suitability for treatment',
        'Sterile preparation of autologous platelet-rich plasma',
        'Targeted micro-injections across facial skin or scalp areas',
      ],
    },
    benefits: {
      fr: [
        'Produit 100 % autologue issu de votre propre organisme',
        'Soutien progressif de la tonicité et de la qualité cutanée',
        'Approche complémentaire dans la prise en charge des chutes de cheveux sélectionnées',
      ],
      ar: [
        'مادة طبيعية ذاتية 100% من جسم المريض نفسه',
        'دعم تدريجي لنضارة البشرة وجودتها',
        'خيار مساند ضمن خطة متابعة تساقط الشعر لبعض الحالات',
      ],
      en: [
        '100% autologous composition from your own blood',
        'Gradual support for skin texture and vitality',
        'Complementary option for selected hair-thinning concerns',
      ],
    },
    whatToExpect: {
      fr: 'Plusieurs séances espacées sont généralement discutées selon l’indication. Les effets sont progressifs et variables selon chaque patient.',
      ar: 'غالباً ما يُقترح برنامج من عدة جلسات متباعدة حسب الحالة، وتظهر النتائج بشكل تدريجي يختلف من شخص لآخر.',
      en: 'A series of spaced sessions is typically discussed depending on the indication. Improvements develop progressively and vary between individuals.',
    },
    precautions: {
      fr: 'Signalez tout trouble de la coagulation, traitement anticoagulant ou infection active avant la séance.',
      ar: 'يجب إبلاغ الطبيب عن أي اضطرابات في تخثر الدم أو أدوية مميعة أو التهاب نشط قبل الإجراء.',
      en: 'Please disclose any clotting disorders, blood-thinning medications, or active infections beforehand.',
    },
    faqs: [],
  },
  {
    slug: 'toxine-botulinique',
    category: 'aesthetic',
    index: '05',
    title: {
      fr: 'Toxine Botulinique',
      ar: 'توكسين البوتولينوم (البوتوكس)',
      en: 'Botulinum Toxin',
    },
    subtitle: {
      fr: 'Rides d’expression & Sudation (Hyperhidrose)',
      ar: 'التجاعيد التعبيرية وفرط التعرق',
      en: 'Expression Lines & Hyperhidrosis',
    },
    shortDesc: {
      fr: 'Acte médical de précision visant à détendre les rides dynamiques du haut du visage ou à réduire la sudation excessive localisée.',
      ar: 'إجراء طبي دقيق لإرخاء التجاعيد التعبيرية في أعلى الوجه أو لتخفيف فرط التعرق الموضعي.',
      en: 'Precision medical injections to soften dynamic facial expression lines or manage localized excessive sweating.',
    },
    heroImage: CLINIC_IMAGES.botoxContour,
    showPhotoOnHome: true,
    intro: {
      fr: 'La toxine botulinique permet à la fois de lisser naturellement les rides d’expression (sans figer les traits) et de traiter médicalement la sudation excessive localisée (hyperhidrose).',
      ar: 'يُستعمل توكسين البوتولينوم لتنعيم التجاعيد التعبيرية بشكل طبيعي دون تجميد الملامح، وكذلك لعلاج فرط التعرق الموضعي بإشراف طبي.',
      en: 'Botulinum toxin offers both subtle softening of dynamic expression lines while preserving natural facial movement, and targeted relief for localized excessive sweating.',
    },
    whatItInvolves: {
      fr: [
        'Analyse anatomique dynamique des expressions ou des zones de sudation',
        'Micro-injections ciblées réalisées personnellement par le médecin',
        'Contrôle clinique si nécessaire pour harmoniser le résultat',
      ],
      ar: [
        'تحليل دقيق لعضلات الوجه التعبيرية أو مناطق التعرق المفرط',
        'حقن مجهرية دقيقة تجريها الطبيبة شخصياً',
        'متابعة سريرية عند الحاجة لضمان توازن النتيجة',
      ],
      en: [
        'Dynamic anatomical assessment of facial expression or sweating zones',
        'Precise physician-administered micro-injections',
        'Follow-up review as needed for balanced outcomes',
      ],
    },
    benefits: {
      fr: [
        'Rendu subtil et respectueux de votre expressivité naturelle',
        'Confort notable dans les cas d’hyperhidrose axillaire ou localisée',
        'Acte rapide réalisé au cabinet sans éviction sociale lourde',
      ],
      ar: [
        'نتيجة طبيعية ومتزنة تحترم تعابير الوجه',
        'راحة ملحوظة في حالات فرط التعرق الموضعي',
        'إجراء سريع في العيادة دون فترة نقاهة طويلة',
      ],
      en: [
        'Natural, balanced look that respects facial expressiveness',
        'Meaningful comfort for localized excessive sweating',
        'Brief in-clinic procedure with minimal interruption to routine',
      ],
    },
    whatToExpect: {
      fr: 'Les premiers effets apparaissent généralement progressivement dans les jours qui suivent la séance et restent temporaires, nécessitant un renouvellement si souhaité.',
      ar: 'تبدأ الملاحظات الأولية تدريجياً خلال الأيام التي تلي الجلسة وتكون مؤقتة بطبيعتها.',
      en: 'Initial effects typically appear gradually over the days following treatment and remain temporary by nature.',
    },
    precautions: {
      fr: 'Évitez de masser les zones injectées, de pratiquer un sport intense ou de vous allonger immédiatement dans les heures suivant le geste. Contre-indiqué en cas de grossesse ou d’allaitement.',
      ar: 'تجنب تدليك المنطقة المحقونة أو التمارين الشاقة خلال الساعات الأولى. لا يُجرى أثناء الحمل أو الرضاعة.',
      en: 'Avoid massaging treated areas or strenuous exercise for the first few hours. Not indicated during pregnancy or breastfeeding.',
    },
    faqs: [],
  },
  {
    slug: 'acide-hyaluronique',
    category: 'aesthetic',
    index: '06',
    title: {
      fr: 'Comblement à l’Acide Hyaluronique',
      ar: 'الفيلر بحمض الهيالورونيك',
      en: 'Hyaluronic Acid Fillers',
    },
    subtitle: {
      fr: 'Harmonie des volumes & Soutien cutané',
      ar: 'توازن الملامح ودعم نضارة البشرة',
      en: 'Balanced Volume & Facial Harmony',
    },
    shortDesc: {
      fr: 'Injections résorbables d’acide hyaluronique réalisées par le dermatologue pour restaurer subtilement les volumes et l’hydratation profonde.',
      ar: 'حقن طبية قابلة للامتصاص من حمض الهيالورونيك لاستعادة التناسق الطبيعي للوجه ودعم الترطيب العميق.',
      en: 'Resorbable physician-administered hyaluronic acid injections designed to subtly restore facial harmony and deep hydration.',
    },
    heroImage: CLINIC_IMAGES.realHyaluronic,
    showPhotoOnHome: true,
    intro: {
      fr: 'Naturellement présent dans le derme, l’acide hyaluronique permet une correction mesurée des sillons, des pertes de volume ou des asymétries légères tout en respectant l’identité anatomique de chaque visage.',
      ar: 'يُعد حمض الهيالورونيك مكوناً طبيعياً في الجلد، ويُستخدم بجرعات مدروسة لملء الخطوط واستعادة الامتلاء الطبيعي مع الحفاظ التام على ملامح الوجه الأصلية.',
      en: 'Naturally occurring in skin tissue, hyaluronic acid allows measured restoration of contour, hydration, and soft tissue support while honoring each patient’s authentic features.',
    },
    whatItInvolves: {
      fr: [
        'Consultation esthétique détaillée et définition d’objectifs réalistes',
        'Choix du gel d’acide hyaluronique adapté à chaque zone',
        'Technique d’injection sécurisée respectant les repères anatomiques',
      ],
      ar: [
        'استشارة تجميلية مفصلة وتحديد أهداف واقعية',
        'اختيار نوع الجل المناسب لكل منطقة تشريحية',
        'تقنية حقن طبية آمنة تحترم البنية التشريحية للوجه',
      ],
      en: [
        'Detailed aesthetic consultation with realistic goal-setting',
        'Selection of gel rheology matched to each anatomical zone',
        'Precision injection technique guided by medical anatomy',
      ],
    },
    benefits: {
      fr: [
        'Résultat naturel, harmonieux et résorbable',
        'Prise en charge médicale attentive et progressive',
        'Approche sur mesure plébiscitée dans les témoignages patients vérifiés',
      ],
      ar: [
        'نتيجة طبيعية ومتناغمة وقابلة للامتصاص',
        'رعاية طبية دقيقة وتدريجية',
        'نهج مخصص لكل وجه بإشراف طبي متخصص',
      ],
      en: [
        'Natural, harmonious, and resorbable aesthetic support',
        'Measured, patient-centered medical care',
        'Individualized approach valued in verified patient feedback',
      ],
    },
    whatToExpect: {
      fr: 'Un léger gonflement ou de petites ecchymoses peuvent apparaître temporairement selon la zone traitée. Un contrôle peut être proposé après stabilisation.',
      ar: 'قد يظهر تورم خفيف أو كدمات بسيطة ومؤقتة حسب المنطقة المعالجة، ويمكن برمجة زيارة متابعة عند الحاجة.',
      en: 'Mild temporary swelling or bruising can occur depending on the treated area. A follow-up check may be arranged once settled.',
    },
    precautions: {
      fr: 'Signalez tout antécédent d’allergie, de maladie auto-immune, d’injection antérieure ou de prise d’anti-inflammatoires.',
      ar: 'يرجى إبلاغ الطبيبة عن أي حساسية سابقة أو أمراض مناعية أو حقن سابقة أو تناول مضادات التهاب.',
      en: 'Inform Dr Ahlam Asriri of any prior fillers, allergies, autoimmune history, or anti-inflammatory medication use.',
    },
    faqs: [],
  },
  {
    slug: 'lasers-medicaux',
    category: 'laser',
    index: '07',
    title: {
      fr: 'Lasers Médicaux',
      ar: 'الليزر الطبي',
      en: 'Medical Lasers',
    },
    subtitle: {
      fr: 'Épilatoires · Détatouages · Vasculaires · Remodelage · Onychomycoses',
      ar: 'إزالة الشعر · إزالة الوشم · الأوعية الدموية · تجديد البشرة · فطريات الأظافر',
      en: 'Hair Removal · Tattoo Removal · Vascular · Remodeling · Onychomycosis',
    },
    shortDesc: {
      fr: 'Plateau laser dermatologique complet encadré par le médecin : épilation durable, détatouage, lésions vasculaires, remodelage-rajeunissement et onychomycoses.',
      ar: 'مجموعة متكاملة من علاجات الليزر الطبي بإشراف الدكتورة: إزالة الشعر، إزالة الوشم، العلاجات الوعائية، تجديد البشرة، وعلاج فطريات الأظافر.',
      en: 'Physician-supervised laser dermatology covering hair removal, tattoo removal, vascular lesions, skin remodeling/rejuvenation, and fungal nail therapy.',
    },
    heroImage: CLINIC_IMAGES.laserTreatment,
    showPhotoOnHome: true,
    intro: {
      fr: 'Les lasers médicaux permettent de cibler avec précision différents chromophores cutanés (mélanine, hémoglobine, pigments de tatouage ou eau dermique) en réglant finement les paramètres selon chaque phototype.',
      ar: 'تتيح أجهزة الليزر الطبي استهداف أنسجة الجلد المحددة بدقة عالية مع ضبط المعايير حسب نوع البشرة لضمان أفضل مستويات الأمان والفعالية.',
      en: 'Medical lasers selectively target specific skin structures—melanin, hemoglobin, tattoo pigment, or dermal water—using physician-calibrated settings matched to each phototype.',
    },
    whatItInvolves: {
      fr: [
        'Lasers Épilatoires — réduction durable de la pilosité adaptée au phototype',
        'Lasers de Détatouages — fragmentation progressive des pigments de tatouage',
        'Lasers Vasculaires — prise en charge des rougeurs et petits vaisseaux visibles',
        'Lasers Remodelage – Rajeunissement — amélioration de la texture et de la fermeté',
        'Lasers Onychomycoses — protocole laser complémentaire pour mycoses unguéales',
      ],
      ar: [
        'ليزر إزالة الشعر — تقليل دائم لنمو الشعر بما يناسب لون البشرة',
        'ليزر إزالة الوشم — تفتيت تدريجي لأصباغ الوشم',
        'الليزر الوعائي — معالجة الاحمرار والشعيرات الدموية الظاهرة',
        'ليزر إعادة البناء والتجديد — تحسين ملمس البشرة ونضارتها',
        'ليزر فطريات الأظافر — بروتوكول علاجي مساند لفطريات الأظافر',
      ],
      en: [
        'Hair Removal Lasers — phototype-adapted reduction of unwanted hair',
        'Tattoo Removal Lasers — progressive fragmentation of tattoo pigments',
        'Vascular Lasers — targeted management of redness and visible tiny vessels',
        'Remodeling & Rejuvenation Lasers — supporting skin tone, texture, and firmness',
        'Onychomycosis Lasers — adjunctive laser care for fungal nail infections',
      ],
    },
    benefits: {
      fr: [
        'Sécurité renforcée par un diagnostic et un paramétrage médical',
        'Protection oculaire systématique pendant chaque séance',
        'Plan de séances réaliste expliqué dès la première consultation',
      ],
      ar: [
        'أمان معزز بالتشخيص وضبط الإعدادات من طرف الطبيبة',
        'حماية إلزامية للعينين خلال كل جلسة',
        'تحديد خطة جلسات واقعية وموضحة منذ الاستشارة الأولى',
      ],
      en: [
        'Safety anchored in physician diagnosis and parameter calibration',
        'Mandatory clinical eye protection throughout every session',
        'Realistic multi-session planning explained upfront',
      ],
    },
    whatToExpect: {
      fr: 'Le nombre de séances varie selon le laser utilisé, l’indication et le phototype. Une protection solaire rigoureuse avant et après chaque passage est essentielle.',
      ar: 'يختلف عدد الجلسات حسب نوع الليزر والحالة ولون البشرة، مع ضرورة الالتزام بالحماية من الشمس قبل وبعد كل جلسة.',
      en: 'Session counts vary by laser modality, indication, and skin type. Consistent sun protection before and after treatment is essential.',
    },
    precautions: {
      fr: 'Évitez le bronzage et les autobronzants avant toute séance laser. Signalez toute prise de médicaments photosensibilisants.',
      ar: 'تجنب التسمير أو التعرض المكثف للشمس قبل جلسة الليزر، وأبلغ الطبيبة عن أي أدوية تسبب حساسية للضوء.',
      en: 'Avoid tanning and self-tanners prior to laser sessions. Disclose any photosensitizing medications.',
    },
    faqs: [
      {
        q: {
          fr: 'Quels types de lasers sont proposés au cabinet ?',
          ar: 'ما هي أنواع الليزر المتوفرة في العيادة؟',
          en: 'Which laser treatments are offered at the clinic?',
        },
        a: {
          fr: 'D’après la plaque officielle du cabinet : lasers épilatoires, détatouages, vasculaires, remodelage-rajeunissement et onychomycoses.',
          ar: 'وفق اللوحة الرسمية للعيادة: ليزر إزالة الشعر، إزالة الوشم، الليزر الوعائي، ليزر التجديد وإعادة البناء، وليزر فطريات الأظافر.',
          en: 'Per the clinic’s official specialty list: hair removal, tattoo removal, vascular, remodeling/rejuvenation, and onychomycosis lasers.',
        },
      },
    ],
  },
  {
    slug: 'dermato-allergologie',
    category: 'allergology',
    index: '08',
    title: {
      fr: 'Dermato-Allergologie',
      ar: 'حساسية الجلد',
      en: 'Dermato-Allergology',
    },
    subtitle: {
      fr: 'Test Allergologique Épicutané (Patch-Test)',
      ar: 'اختبار الحساسية الجلدي (الباتش تيست)',
      en: 'Epicutaneous Patch Testing',
    },
    shortDesc: {
      fr: 'Exploration médicale des eczémas et allergies de contact par tests épicutanés afin d’identifier les substances responsables.',
      ar: 'فحص طبي لتحديد أسباب الإكزيما وحساسية التلامس عبر اختبارات الرقعة الجلدية للتعرف على المواد المسببة.',
      en: 'Medical investigation of contact dermatitis and skin allergies through epicutaneous patch testing to identify triggers.',
    },
    heroImage: CLINIC_IMAGES.realPatchTest,
    showPhotoOnHome: true,
    intro: {
      fr: 'Le test allergologique épicutané (patch-test) est l’examen de référence pour identifier une allergie cutanée retardée (eczéma de contact lié aux cosmétiques, métaux, parfums, produits professionnels ou topiques).',
      ar: 'يُعد اختبار الحساسية الجلدي (Patch-Test) الفحص المرجعي للكشف عن الحساسية المتأخرة بالتماس تجاه مستحضرات التجميل أو المعادن أو العطور أو المواد المهنية.',
      en: 'Epicutaneous patch testing is the clinical reference method for identifying delayed contact allergies related to cosmetics, metals, fragrances, workplace substances, or topical products.',
    },
    whatItInvolves: {
      fr: [
        'Interrogatoire précis sur les expositions professionnelles et domestiques',
        'Pose de patchs standardisés (et parfois de produits personnels) sur le dos',
        'Lecture médicale rigoureuse après 48 h et 72 h / 96 h',
      ],
      ar: [
        'استجواب دقيق حول التعرض للمواد المهنية والمنزلية والتجميلية',
        'تثبيت لصقات اختبار معيارية على منطقة الظهر',
        'قراءة طبية دقيقة للنتائج بعد 48 ثم 72 إلى 96 ساعة',
      ],
      en: [
        'Focused review of occupational, household, and cosmetic exposures',
        'Application of standardized allergen patches to the back',
        'Structured medical readings at 48 hours and 72/96 hours',
      ],
    },
    benefits: {
      fr: [
        'Identification objective de l’allergène responsable',
        'Conseils d’éviction clairs pour limiter les récidives',
        'Recommandations de soins dermo-cosmétiques mieux tolérés',
      ],
      ar: [
        'تحديد دقيق للمادة المسببة للحساسية',
        'إرشادات واضحة لتفادي المسببات والحد من تكرار النوبات',
        'توصيات لمستحضرات عناية لطيفة ومناسبة للبشرة الحساسة',
      ],
      en: [
        'Objective identification of responsible contact allergens',
        'Clear avoidance guidance to help reduce flare-ups',
        'Better-tolerated skincare recommendations moving forward',
      ],
    },
    whatToExpect: {
      fr: 'Les patchs restent secs en place durant 48 heures. Le médecin procède ensuite aux lectures successives pour distinguer une véritable allergie d’une simple irritation.',
      ar: 'تبقى اللصقات جافة على الظهر لمدة 48 ساعة، ثم تُقرأ النتائج على مراحل للتمييز بين الحساسية الحقيقية والتهيج البسيط.',
      en: 'Patches must stay dry on the back for 48 hours, followed by staged physician readings to distinguish true allergy from irritation.',
    },
    precautions: {
      fr: 'Évitez l’eau sur le dos, le sport intense et l’exposition solaire pendant la durée du test. Signalez la prise récente de corticoïdes ou d’immunosuppresseurs.',
      ar: 'تجنب بلل الظهر والمجهود البدني المكثف والشمس طوال مدة الاختبار، وأبلغ الطبيبة عن أي استخدام حديث للكورتيزون.',
      en: 'Keep the back dry and avoid strenuous exercise or sun exposure during testing. Report any recent corticosteroid use.',
    },
    faqs: [],
  },
];

// All 8 treatments have strictly unique dedicated photographs.
