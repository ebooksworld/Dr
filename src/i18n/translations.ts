import type { Language } from '../config/clinic';

export const UI_TEXT = {
  fr: {
    nav: {
      about: 'À propos',
      treatments: 'Soins',
      concerns: 'Préoccupations',
      results: 'Résultats',
      reviews: 'Avis',
      contact: 'Contact',
      book: 'Prendre rendez-vous',
    },
    hero: {
      kicker: 'Dermatologie · Lasers · Médecine Esthétique · Casablanca',
      title: 'Une expertise dermatologique dédiée à la santé naturelle de votre peau.',
      subtitle:
        'Le Cabinet du Dr Ahlam Asriri accompagne adultes et enfants en dermatologie générale, médecine esthétique, lasers médicaux et dermato-allergologie à Casablanca.',
      ctaPrimary: 'Demander une consultation',
      ctaSecondary: 'Explorer les soins',
      ctaCall: 'Appeler le cabinet',
      verifiedNote: '179, Bd Reda Guédira · Sidi Othmane / Sbata · Casablanca',
    },
    home: {
      doctorKicker: 'Le Médecin',
      doctorHeading: 'Une approche médicale attentive, rigoureuse et humaine',
      doctorBody:
        'Chaque consultation débute par une écoute approfondie, un diagnostic clair et un plan de soin personnalisé — qu’il s’agisse d’une affection cutanée chronique comme l’acné ou le psoriasis, d’un bilan allergologique ou d’un protocole esthétique mesuré.',
      doctorCta: 'Découvrir le profil & les spécialités vérifiées',
      concernsKicker: 'Orientation Patient',
      concernsHeading: 'Identifier vos préoccupations cutanées',
      concernsBody:
        'Explorez les motifs de consultation courants et découvrez uniquement les soins réellement pratiqués au cabinet.',
      concernsLink: 'Voir toutes les préoccupations',
      medicalKicker: 'Dermatologie Médicale & Lasers',
      medicalHeading: 'Soins fondamentaux & plateau laser',
      aestheticKicker: 'Dermatologie Esthétique & Cosmétologie',
      aestheticHeading: 'Techniques précises, résultats mesurés',
      viewTreatment: 'Découvrir ce soin',
      allTreatments: 'Tous les traitements',
      approachKicker: 'Notre Méthode',
      approachHeading: 'Trois principes cliniques constants',
      approachSteps: [
        {
          index: '01',
          title: 'Diagnostic avant tout acte',
          desc: 'Aucun protocole esthétique ou laser n’est engagé sans évaluation médicale préalable du phototype et des contre-indications.',
        },
        {
          index: '02',
          title: 'Plans de soins sur mesure',
          desc: 'Les traitements sont adaptés progressivement selon l’évolution réelle de la peau, chez l’adulte comme chez l’enfant.',
        },
        {
          index: '03',
          title: 'Transparence et sécurité',
          desc: 'Aucune promesse de résultat garanti, des informations claires avant chaque séance et un suivi respectueux du patient.',
        },
      ],
      reviewsKicker: 'Témoignages Authentiques',
      reviewsHeading: 'La confiance des patients, exprimée avec leurs propres mots',
      reviewsNote:
        'Extraits intégraux d’avis patients fournis pour le cabinet. Aucun nom ni note fictive n’est ajouté.',
      reviewsCta: 'Lire tous les avis',
      resultsKicker: 'Galerie Avant / Après',
      resultsHeading: 'Espace résultats prêt pour cas cliniques autorisés',
      resultsDesc:
        'Conformément à notre charte d’authenticité médicale, aucune image avant/après générée par IA n’est présentée comme un cas patient. Découvrez le comparateur interactif en mode aperçu éducatif.',
      resultsCta: 'Ouvrir l’aperçu résultats',
      faqKicker: 'Questions Fréquentes',
      faqHeading: 'Informations pratiques avant votre visite',
      faqCta: 'Voir toute la FAQ',
      ctaBandHeading: 'Planifier une consultation dermatologique à Casablanca',
      ctaBandBody:
        'Adressez une demande de rendez-vous en ligne ou joignez directement le secrétariat pour confirmer les disponibilités du cabinet.',
    },
    about: {
      pageTitle: 'À propos du Dr Ahlam Asriri',
      pageSub: 'Dermatologie Générale, Esthétique, Lasers & Dermato-Allergologie à Casablanca.',
      bioTitle: 'Informations vérifiées du cabinet',
      bioP1:
        'Le Dr Ahlam Asriri exerce en tant que médecin dermatologue à Casablanca, au 179 Boulevard Reda Guédira (ex-Boulevard du Nil), 2ème étage, au-dessus de la Pharmacie Adiba (quartier Sidi Othmane / Sbata).',
      bioP2:
        'Les témoignages patients soulignent son écoute, la clarté de ses explications diagnostiques, son approche empathique et le sérieux du suivi en dermatologie médicale (acné, psoriasis) comme en actes esthétiques.',
      plaqueCaption:
        'Photographie authentique de la plaque officielle des spécialités du cabinet Dr Ahlam Asriri.',
      credentialsNote:
        'Seules les informations vérifiées publiquement ou figurant sur les supports fournis par le cabinet sont publiées sur cette page. Les diplômes détaillés peuvent être ajoutés sur confirmation du praticien.',
    },
    results: {
      title: 'Galerie Avant / Après — Mode Aperçu',
      subtitle:
        'Aucun cas clinique réel n’ayant encore été transmis avec consentement écrit, cet espace présente la structure interactive de comparaison à l’aide d’illustrations clairement étiquetées comme éducatives.',
      banner:
        'Avertissement d’authenticité : aucune photo avant/après artificielle n’est présentée comme résultat médical réel. Les résultats authentiques autorisés seront publiés ici dès leur fourniture.',
      sliderHint: 'Glissez le curseur pour tester le comparateur avant/après',
      beforeLabel: 'Avant (illustration)',
      afterLabel: 'Après (illustration)',
      allFilter: 'Toutes catégories',
    },
    booking: {
      title: 'Demander un rendez-vous',
      subtitle:
        'Complétez votre demande ci-dessous. Chaque rendez-vous nécessite une confirmation directe du cabinet par téléphone au +212 5 22 56 20 13.',
      serviceLabel: 'Soin ou motif de consultation',
      dateLabel: 'Date souhaitée',
      timeLabel: 'Créneau préféré',
      nameLabel: 'Nom complet',
      phoneLabel: 'Téléphone',
      langLabel: 'Langue préférée',
      msgLabel: 'Message ou précision (facultatif)',
      submit: 'Envoyer la demande',
      submitting: 'Envoi en cours...',
      successTitle: 'Demande enregistrée — En attente de confirmation',
      successBody:
        'Votre demande a bien été transmise en attente de confirmation par le cabinet. Ce formulaire ne constitue pas une confirmation automatique : veuillez appeler le +212 5 22 56 20 13 pour valider définitivement votre créneau.',
      whatsappPending:
        'Aucun numéro WhatsApp mobile officiel n’est encore configuré. Appelez directement le cabinet au +212 5 22 56 20 13.',
      copySummary: 'Copier le récapitulatif',
      copied: 'Copié',
    },
    contact: {
      title: 'Contact & Accès',
      subtitle: 'Retrouvez le Cabinet Dr Ahlam Asriri au quartier Sidi Othmane / Sbata à Casablanca.',
      directions: 'Ouvrir dans Google Maps',
      phoneTitle: 'Téléphone',
      emailTitle: 'Email',
      addressTitle: 'Adresse',
      hoursTitle: 'Horaires',
      formTitle: 'Envoyer un message au cabinet',
      sendBtn: 'Préparer le message',
    },
    assistant: {
      title: 'Assistant Virtuel',
      subtitle: 'Réponses naturelles via source IA & Wikipédia open-source',
      placeholder: 'Posez une question sur un soin, l’adresse, l’acné…',
      welcome:
        'Bonjour. Je suis l’assistant automatisé du Cabinet Dr Ahlam Asriri. Je peux vous informer sur nos spécialités vérifiées, l’accès au cabinet ou des notions générales de dermatologie (via sources open-source). Je ne pose jamais de diagnostic médical.',
      send: 'Envoyer',
      disclaimer:
        'Information générale automatisée — ne remplace pas la consultation du Dr Ahlam Asriri.',
      openLabel: 'Assistant',
      suggestions: [
        'Quels lasers propose le cabinet ?',
        'Où se trouve le cabinet ?',
        'Qu’est-ce que le psoriasis ?',
        'Comment prendre rendez-vous ?',
      ],
    },
    footer: {
      tagline:
        'Dermatologie générale adultes et enfants, esthétique médicale, lasers dermatologiques et dermato-allergologie à Casablanca.',
      navTitle: 'Navigation',
      careTitle: 'Spécialités vérifiées',
      contactTitle: 'Cabinet',
      legalPrivacy: 'Confidentialité',
      legalNotice: 'Mentions légales',
      copyright: 'Cabinet Dr Ahlam Asriri. Tous droits réservés.',
    },
  },
  ar: {
    nav: {
      about: 'عن الطبيبة',
      treatments: 'العلاجات',
      concerns: 'مشاكل البشرة',
      results: 'النتائج',
      reviews: 'آراء المرضى',
      contact: 'التواصل',
      book: 'طلب موعد',
    },
    hero: {
      kicker: 'طب الجلد · الليزر الطبي · الطب التجميلي · الدار البيضاء',
      title: 'خبرة طبية متخصصة لصحة بشرتك وجمالها الطبيعي.',
      subtitle:
        'ترافق عيادة الدكتورة أحلام عسريري البالغين والأطفال في طب الجلد العام، التجميل الطبي، الليزر وحساسية الجلد بمدينة الدار البيضاء.',
      ctaPrimary: 'طلب استشارة طبية',
      ctaSecondary: 'استكشاف العلاجات',
      ctaCall: 'الاتصال بالعيادة',
      verifiedNote: '179، شارع رضا اكديرة · سيدي عثمان / سباتة · الدار البيضاء',
    },
    home: {
      doctorKicker: 'الطبيبة',
      doctorHeading: 'نهج طبي دقيق يجمع بين الإصغاء والخبرة',
      doctorBody:
        'تبدأ كل استشارة بالاستماع المتأني، والتشخيص الواضح، وإعداد خطة علاج مخصصة سواء للأمراض الجلدية المزمنة مثل حب الشباب والصدفية، أو اختبارات الحساسية، أو الإجراءات التجميلية المتزنة.',
      doctorCta: 'التعرف على الطبيبة والتخصصات الموثقة',
      concernsKicker: 'توجيه المرضى',
      concernsHeading: 'تعرّف على احتياجات بشرتك',
      concernsBody:
        'تصفح أكثر مشاكل البشرة شيوعاً وارتبط فقط بالعلاجات المتوفرة فعلياً في العيادة.',
      concernsLink: 'عرض جميع الحالات',
      medicalKicker: 'طب الجلد العام والليزر',
      medicalHeading: 'العلاجات الطبية وأجهزة الليزر',
      aestheticKicker: 'طب الجلد التجميلي',
      aestheticHeading: 'تقنيات دقيقة بنتائج طبيعية متزنة',
      viewTreatment: 'تفاصيل العلاج',
      allTreatments: 'جميع العلاجات',
      approachKicker: 'منهجنا الطبي',
      approachHeading: 'ثلاث ركائز سريرية ثابتة',
      approachSteps: [
        {
          index: '01',
          title: 'التشخيص قبل أي إجراء',
          desc: 'لا يُنفّذ أي بروتوكول ليزر أو تجميل دون فحص طبي مسبق للون البشرة وموانع الاستعمال.',
        },
        {
          index: '02',
          title: 'خطة علاجية فردية',
          desc: 'تُكيّف العلاجات تدريجياً حسب طبيعة البشرة وتطورها لدى البالغين والأطفال.',
        },
        {
          index: '03',
          title: 'الشفافية والأمان',
          desc: 'لا نقدم وعوداً بنتائج مضمونة، بل معلومات واضحة ومتابعة طبية محترمة.',
        },
      ],
      reviewsKicker: 'شهادات موثقة',
      reviewsHeading: 'ثقة المرضى بكلماتهم الأصلية',
      reviewsNote:
        'تُعرض شهادات المرضى المرسلة بنصها الأصلي دون إضافة أسماء أو تقييمات مختلقة.',
      reviewsCta: 'قراءة جميع الآراء',
      resultsKicker: 'معرض قبل / بعد',
      resultsHeading: 'مساحة نتائج مهيأة للحالات السريرية المرخصة',
      resultsDesc:
        'التزاماً بأخلاقيات المحتوى الطبي، لا نعرض صوراً مولّدة بالذكاء الاصطناعي كنتائج حقيقية للمرضى. يمكنك تجربة أداة المقارنة في وضع المعاينة التثقيفي.',
      resultsCta: 'فتح معاينة النتائج',
      faqKicker: 'الأسئلة الشائعة',
      faqHeading: 'معلومات عملية قبل زيارتك',
      faqCta: 'عرض جميع الأسئلة',
      ctaBandHeading: 'خطط لاستشارتك الجلدية بالدار البيضاء',
      ctaBandBody:
        'أرسل طلب موعد عبر الموقع أو اتصل مباشرة بالعيادة لتأكيد الأوقات المتاحة.',
    },
    about: {
      pageTitle: 'عن الدكتورة أحلام عسريري',
      pageSub: 'طب الجلد العام، الطب التجميلي، الليزر الطبي وحساسية الجلد بالدار البيضاء.',
      bioTitle: 'معلومات العيادة الموثقة',
      bioP1:
        'تزاول الدكتورة أحلام عسريري تخصص طب الجلد بمدينة الدار البيضاء، في 179 شارع رضا اكديرة (شارع النيل سابقاً)، الطابق الثاني، فوق صيدلية أديبة (حي سيدي عثمان / سباتة).',
      bioP2:
        'تُشيد آراء المرضى بحسن الإصغاء ووضوح التشخيص وتعاملها الإنساني في متابعة الأمراض الجلدية المزمنة (حب الشباب والصدفية) والإجراءات التجميلية.',
      plaqueCaption:
        'صورة حقيقية للوحة التخصصات الرسمية داخل عيادة الدكتورة أحلام عسريري.',
      credentialsNote:
        'لا تُنشر على هذه الصفحة إلا المعلومات المؤكدة من المصادر العامة أو الوثائق المرفقة من طرف العيادة.',
    },
    results: {
      title: 'معرض قبل / بعد — وضع المعاينة',
      subtitle:
        'في انتظار تزويدنا بصور سريرية حقيقية مرفقة بموافقة المرضى، تعرض هذه المساحة أداة المقارنة التفاعلية باستعمال صور توضيحية تثقيفية.',
      banner:
        'تنبيه المصداقية: لا تُعرض أي صورة قبل/بعد مصطنعة كحالة طبية حقيقية. ستُنشر الصور المرخصة هنا فور استلامها.',
      sliderHint: 'اسحب المؤشر لتجربة مقارنة قبل / بعد',
      beforeLabel: 'قبل (توضيحي)',
      afterLabel: 'بعد (توضيحي)',
      allFilter: 'الكل',
    },
    booking: {
      title: 'طلب موعد',
      subtitle:
        'أكمل البيانات التالية. يتطلب كل طلب موعد تأكيداً مباشراً من العيادة عبر الهاتف على الرقم +212 5 22 56 20 13.',
      serviceLabel: 'الخدمة أو سبب الاستشارة',
      dateLabel: 'التاريخ المفضل',
      timeLabel: 'الوقت المفضل',
      nameLabel: 'الاسم الكامل',
      phoneLabel: 'رقم الهاتف',
      langLabel: 'اللغة المفضلة',
      msgLabel: 'رسالة أو تفاصيل إضافية (اختياري)',
      submit: 'إرسال الطلب',
      submitting: 'جاري الإرسال...',
      successTitle: 'تم تسجيل الطلب — في انتظار التأكيد',
      successBody:
        'تم تسجيل طلبك في انتظار تأكيد العيادة. هذا النموذج لا يعني تأكيداً فورياً للموعد: يرجى الاتصال على الرقم +212 5 22 56 20 13 لتأكيد التوقيت النهائي.',
      whatsappPending:
        'لم يتم ربط رقم واتساب محمول رسمي بعد. يرجى الاتصال مباشرة بالعيادة على الرقم +212 5 22 56 20 13.',
      copySummary: 'نسخ الملخص',
      copied: 'تم النسخ',
    },
    contact: {
      title: 'التواصل والموقع',
      subtitle: 'تجدون عيادة الدكتورة أحلام عسريري في حي سيدي عثمان / سباتة بالدار البيضاء.',
      directions: 'فتح في خرائط جوجل',
      phoneTitle: 'الهاتف',
      emailTitle: 'البريد الإلكتروني',
      addressTitle: 'العنوان',
      hoursTitle: 'أوقات العمل',
      formTitle: 'مراسلة العيادة',
      sendBtn: 'تجهيز الرسالة',
    },
    assistant: {
      title: 'المساعد الافتراضي',
      subtitle: 'إجابات طبيعية مدعومة بذكاء اصطناعي وويكيبيديا المفتوحة',
      placeholder: 'اسأل عن العلاجات، العنوان، حب الشباب…',
      welcome:
        'مرحباً. أنا المساعد الآلي لعيادة الدكتورة أحلام عسريري. أقدم معلومات عامة حول التخصصات الموثقة، العنوان، أو مفاهيم جلدية عامة من مصادر مفتوحة المصدر. لا أقدم أي تشخيص طبي.',
      send: 'إرسال',
      disclaimer:
        'معلومات عامة آلية — لا تُغني عن الفحص الطبي لدى الدكتورة أحلام عسريري.',
      openLabel: 'المساعد',
      suggestions: [
        'ما هي أنواع الليزر بالعيادة؟',
        'أين توجد العيادة؟',
        'ما هي الصدفية؟',
        'كيف أحجز موعداً؟',
      ],
    },
    footer: {
      tagline:
        'طب الجلد العام للبالغين والأطفال، الطب التجميلي، الليزر الطبي وحساسية الجلد بالدار البيضاء.',
      navTitle: 'روابط',
      careTitle: 'التخصصات الموثقة',
      contactTitle: 'العيادة',
      legalPrivacy: 'سياسة الخصوصية',
      legalNotice: 'إشعار قانوني',
      copyright: 'عيادة الدكتورة أحلام عسريري. جميع الحقوق محفوظة.',
    },
  },
  en: {
    nav: {
      about: 'About',
      treatments: 'Treatments',
      concerns: 'Concerns',
      results: 'Results',
      reviews: 'Reviews',
      contact: 'Contact',
      book: 'Book Consultation',
    },
    hero: {
      kicker: 'Dermatology · Lasers · Aesthetic Medicine · Casablanca',
      title: 'Clinical dermatology focused on the lasting health of your skin.',
      subtitle:
        'Dr Ahlam Asriri’s clinic cares for adults and children across general dermatology, aesthetic medicine, medical lasers, and dermato-allergology in Casablanca.',
      ctaPrimary: 'Request a Consultation',
      ctaSecondary: 'Explore Treatments',
      ctaCall: 'Call the Clinic',
      verifiedNote: '179, Bd Reda Guédira · Sidi Othmane / Sbata · Casablanca',
    },
    home: {
      doctorKicker: 'The Physician',
      doctorHeading: 'Thoughtful, evidence-led medical dermatology',
      doctorBody:
        'Every consultation begins with attentive listening, a clear explanation of your diagnosis, and an individualized plan—whether managing chronic skin conditions like acne or psoriasis, performing patch testing, or planning measured aesthetic care.',
      doctorCta: 'Explore doctor profile & verified specialties',
      concernsKicker: 'Patient Guidance',
      concernsHeading: 'Discover your skin concerns',
      concernsBody:
        'Browse common reasons patients visit the clinic, linked strictly to verified services performed by Dr Ahlam Asriri.',
      concernsLink: 'View all skin concerns',
      medicalKicker: 'Medical Dermatology & Lasers',
      medicalHeading: 'Core clinical care & laser platform',
      aestheticKicker: 'Aesthetic Dermatology & Cosmetology',
      aestheticHeading: 'Measured techniques, natural skin respect',
      viewTreatment: 'View treatment',
      allTreatments: 'All treatments',
      approachKicker: 'Clinical Philosophy',
      approachHeading: 'Three guiding medical standards',
      approachSteps: [
        {
          index: '01',
          title: 'Diagnosis before procedure',
          desc: 'No laser or aesthetic protocol begins without evaluating your skin phototype, history, and safety profile.',
        },
        {
          index: '02',
          title: 'Individualized care plans',
          desc: 'Treatments evolve progressively alongside your skin’s real response for both adults and children.',
        },
        {
          index: '03',
          title: 'Honesty and patient safety',
          desc: 'No guaranteed outcomes—only clear medical guidance, transparent expectations, and attentive follow-up.',
        },
      ],
      reviewsKicker: 'Patient Feedback',
      reviewsHeading: 'Trust expressed in patients’ own words',
      reviewsNote:
        'Verbatim supplied patient testimonials. Original French wording is preserved without fabricated names or ratings.',
      reviewsCta: 'Read all reviews',
      resultsKicker: 'Before & After Gallery',
      resultsHeading: 'Interactive gallery ready for authorized clinical cases',
      resultsDesc:
        'In accordance with medical authenticity standards, no AI-generated image is presented as a real patient result. Preview the comparison interface clearly marked as educational.',
      resultsCta: 'Open results preview',
      faqKicker: 'FAQ',
      faqHeading: 'Helpful information before your visit',
      faqCta: 'Browse full FAQ',
      ctaBandHeading: 'Schedule a dermatology consultation in Casablanca',
      ctaBandBody:
        'Submit an appointment request online or call the front desk directly to confirm current opening hours.',
    },
    about: {
      pageTitle: 'About Dr Ahlam Asriri',
      pageSub: 'General Dermatology, Aesthetic Medicine, Lasers & Dermato-Allergology in Casablanca.',
      bioTitle: 'Verified clinic information',
      bioP1:
        'Dr Ahlam Asriri practices dermatology in Casablanca at 179 Boulevard Reda Guédira (formerly Boulevard du Nil), 2nd Floor, above Pharmacie Adiba (Sidi Othmane / Sbata).',
      bioP2:
        'Supplied patient testimonials highlight her attentive listening, clear diagnostic explanations, reassuring bedside manner, and care across acne, psoriasis, and filler treatments.',
      plaqueCaption:
        'Authentic photograph of the official specialty plaque inside Dr Ahlam Asriri’s clinic.',
      credentialsNote:
        'Only publicly verified information or facts visible on clinic-supplied materials are published here. Detailed credentials can be added upon physician confirmation.',
    },
    results: {
      title: 'Before & After Gallery — Preview Mode',
      subtitle:
        'Until authorized patient photographs with written consent are supplied, this space demonstrates the interactive comparison layout using clearly labeled educational illustrations.',
      banner:
        'Authenticity notice: no AI-generated before/after images are presented as real medical cases. Authorized clinical photographs will replace this preview once supplied.',
      sliderHint: 'Drag the handle to preview the comparison slider',
      beforeLabel: 'Before (illustration)',
      afterLabel: 'After (illustration)',
      allFilter: 'All categories',
    },
    booking: {
      title: 'Request an Appointment',
      subtitle:
        'Submit your preferred details below. Every appointment request requires direct clinic confirmation by calling +212 5 22 56 20 13.',
      serviceLabel: 'Service or consultation reason',
      dateLabel: 'Preferred date',
      timeLabel: 'Preferred time window',
      nameLabel: 'Full name',
      phoneLabel: 'Phone number',
      langLabel: 'Preferred language',
      msgLabel: 'Optional message',
      submit: 'Submit Request',
      submitting: 'Submitting...',
      successTitle: 'Request Recorded — Pending Clinic Confirmation',
      successBody:
        'Your request has been logged as pending confirmation. This form does not automatically confirm a slot: please call +212 5 22 56 20 13 to finalize your visit.',
      whatsappPending:
        'No official mobile WhatsApp number is configured yet. Please call the clinic directly at +212 5 22 56 20 13.',
      copySummary: 'Copy summary',
      copied: 'Copied',
    },
    contact: {
      title: 'Contact & Location',
      subtitle: 'Visit Dr Ahlam Asriri’s clinic in Sidi Othmane / Sbata, Casablanca.',
      directions: 'Open in Google Maps',
      phoneTitle: 'Phone',
      emailTitle: 'Email',
      addressTitle: 'Address',
      hoursTitle: 'Hours',
      formTitle: 'Send a message',
      sendBtn: 'Prepare message',
    },
    assistant: {
      title: 'Virtual Assistant',
      subtitle: 'Natural answers powered by AI & open-source Wikipedia',
      placeholder: 'Ask about treatments, address, acne…',
      welcome:
        'Hello. I am the automated assistant for Dr Ahlam Asriri’s clinic. I can answer questions about verified specialties, clinic access, or general dermatology education using open-source references. I never diagnose or prescribe.',
      send: 'Send',
      disclaimer:
        'Automated general information — does not replace a consultation with Dr Ahlam Asriri.',
      openLabel: 'Assistant',
      suggestions: [
        'Which lasers are offered?',
        'Where is the clinic located?',
        'What is psoriasis?',
        'How do I book a visit?',
      ],
    },
    footer: {
      tagline:
        'General dermatology for adults and children, aesthetic medicine, medical lasers, and dermato-allergology in Casablanca.',
      navTitle: 'Navigation',
      careTitle: 'Verified Specialties',
      contactTitle: 'Clinic',
      legalPrivacy: 'Privacy Policy',
      legalNotice: 'Legal Notice',
      copyright: 'Dr Ahlam Asriri Clinic. All rights reserved.',
    },
  },
} as const;

export function getUiText(lang: Language) {
  return UI_TEXT[lang];
}
