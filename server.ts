import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  content: string;
}

const VERIFIED_CLINIC_CONTEXT = `
CABINET DU DR AHLAM ASRIRI — CASABLANCA, MAROC
Informations vérifiées uniquement (ne rien inventer) :
- Nom du praticien : Dr Ahlam Asriri
- Spécialité : Médecin Dermatologue (Dermatologie Générale Adultes & Enfants, Dermatologie Esthétique & Cosmétologie, Lasers Médicaux, Dermato-Allergologie)
- Adresse : 179, Boulevard Reda Guédira (ex-Boulevard du Nil), 2ème étage, Quartier Sidi Othmane / Sbata (au-dessus de la Pharmacie Adiba), Casablanca, Maroc
- Téléphone : +212 5 22 56 20 13
- Email : ahlamasriri@yahoo.fr
- Horaires : Non publiés en ligne de façon standardisée. Toujours inviter le patient à appeler le cabinet au +212 5 22 56 20 13 pour confirmer les horaires et disponibilités.
- Numéro WhatsApp direct : Non publié publiquement — orienter vers la demande de rendez-vous en ligne ou l'appel au +212 5 22 56 20 13.
- Tarifs : Non publiés. Expliquer que les tarifs dépendent de l'indication médicale et sont communiqués après examen au cabinet.

Spécialités & soins vérifiés (relevés directement sur la plaque du cabinet) :
1. Dermatologie Générale : Adultes et Enfants (prise en charge notamment de l'acné, du psoriasis et des pathologies cutanées chroniques).
2. Dermatologie Esthétique – Cosmétologie :
   - Peeling : AHA, TCA, Combiné
   - Mésothérapie : Dermapen, Pistolet Injecteur
   - Plasma Riche en Plaquettes (PRP) : visage et cheveux
   - Toxine Botulinique BOTOX : rides et sudation (hyperhidrose)
   - Comblement à l'Acide Hyaluronique
3. Lasers :
   - Lasers Épilatoires
   - Lasers de Détatouages
   - Lasers Vasculaires
   - Lasers Remodelage – Rajeunissement
   - Lasers Onychomycoses
4. Dermato-Allergologie :
   - Test Allergologique Épicutané

Règles strictes :
- Tu es un assistant virtuel automatisé du Cabinet Dr Ahlam Asriri. Présente-toi honnêtement si on te le demande.
- Ne pose JAMAIS de diagnostic médical, ne prescris JAMAIS de médicaments ou de posologies, et ne garantis JAMAIS de résultat.
- Pour toute urgence cutanée, signe infectieux ou réaction allergique sévère, recommande immédiatement une consultation médicale urgente.
- Réponds naturellement dans la langue utilisée par le patient (français, arabe standard/darija compréhensible, ou anglais).
- Reste concis, chaleureux, clair et rigoureux médicalement (2 à 5 phrases en général, ou une courte liste lisible).
`;

const WIKI_TOPIC_MAP: Array<{ terms: string[]; query: string }> = [
  { terms: ['psoriasis', 'صدفية'], query: 'Psoriasis' },
  { terms: ['acné', 'acne', 'حب الشباب', 'bouton'], query: 'Acné' },
  { terms: ['prp', 'plasma riche', 'بلازما'], query: 'Plasma riche en plaquettes' },
  { terms: ['botox', 'botulinique', 'بوتوكس', 'sudation', 'hyperhidrose'], query: 'Toxine botulique' },
  { terms: ['hyaluronique', 'hyaluronic', 'filler', 'comblement', 'فيلر', 'هيالورونيك'], query: 'Acide hyaluronique' },
  { terms: ['peeling', 'aha', 'tca', 'تقشير'], query: 'Peeling' },
  { terms: ['mésothérapie', 'mesotherapie', 'mesotherapy', 'dermapen', 'ميزوثيرابي'], query: 'Mésothérapie' },
  { terms: ['onychomycose', 'onychomycosis', 'mycose', 'فطريات'], query: 'Onychomycose' },
  { terms: ['épicutané', 'epicutane', 'allerg', 'patch test', 'حساسية'], query: 'Patch-test' },
  { terms: ['mélasma', 'melasma', 'كلف', 'hyperpigmentation', 'taches'], query: 'Mélasma' },
  { terms: ['eczéma', 'eczema', 'إكزيما'], query: 'Eczéma' },
  { terms: ['laser', 'ليزر', 'épilatoire', 'détatouage', 'vasculaire'], query: 'Laser' },
];

async function fetchOpenSourceWikiSummary(
  message: string,
  lang: 'fr' | 'ar' | 'en'
): Promise<{ title: string; extract: string; url: string } | null> {
  const normalized = message.toLowerCase();
  const matched = WIKI_TOPIC_MAP.find((entry) =>
    entry.terms.some((term) => normalized.includes(term))
  );
  if (!matched) return null;

  const wikiLang = lang === 'ar' ? 'ar' : lang === 'en' ? 'en' : 'fr';
  const searchQuery = encodeURIComponent(matched.query);

  try {
    // Open-source Wikimedia REST API (CC BY-SA, free, no key required)
    const searchUrl = `https://${wikiLang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${searchQuery}&srlimit=1&format=json&origin=*`;
    const searchRes = await fetch(searchUrl, {
      signal: AbortSignal.timeout(4000),
      headers: { 'User-Agent': 'CabinetDrAhlamAsriri/1.0 (dermatology educational lookup)' },
    });
    if (!searchRes.ok) return null;
    const searchData = (await searchRes.json()) as {
      query?: { search?: Array<{ title: string }> };
    };
    const topTitle = searchData?.query?.search?.[0]?.title;
    if (!topTitle) return null;

    const summaryUrl = `https://${wikiLang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topTitle)}`;
    const sumRes = await fetch(summaryUrl, {
      signal: AbortSignal.timeout(4000),
      headers: { 'User-Agent': 'CabinetDrAhlamAsriri/1.0 (dermatology educational lookup)' },
    });
    if (!sumRes.ok) return null;
    const sumData = (await sumRes.json()) as {
      title?: string;
      extract?: string;
      content_urls?: { desktop?: { page?: string } };
    };
    if (!sumData.extract) return null;

    return {
      title: sumData.title || topTitle,
      extract: sumData.extract.slice(0, 650),
      url:
        sumData.content_urls?.desktop?.page ||
        `https://${wikiLang}.wikipedia.org/wiki/${encodeURIComponent(topTitle)}`,
    };
  } catch {
    return null;
  }
}

async function queryPollinationsOpenSource(
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
): Promise<string | null> {
  const models = ['openai-fast', 'mistral'];
  for (const model of models) {
    try {
      const res = await fetch('https://text.pollinations.ai/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.4,
        }),
      });
      if (!res.ok) continue;
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = data?.choices?.[0]?.message?.content?.trim();
      if (content) return content;
    } catch {
      continue;
    }
  }
  return null;
}

function buildGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // In-memory store for appointment requests submitted during the session
  const appointmentRequests: Array<Record<string, unknown>> = [];

  app.post('/api/appointments', (req, res) => {
    const body = req.body as Record<string, unknown>;
    if (!body?.fullName || !body?.phone || !body?.service) {
      return res.status(400).json({ error: 'Missing required appointment fields.' });
    }
    const id = `REQ-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      id,
      service: String(body.service).slice(0, 160),
      preferredDate: String(body.preferredDate || '').slice(0, 40),
      preferredTime: String(body.preferredTime || '').slice(0, 40),
      fullName: String(body.fullName).slice(0, 120),
      phone: String(body.phone).slice(0, 40),
      language: String(body.language || 'fr').slice(0, 10),
      message: String(body.message || '').slice(0, 1000),
      status: 'pending_confirmation',
      createdAt: new Date().toISOString(),
    };
    appointmentRequests.push(record);
    return res.status(201).json({ request: record });
  });

  app.post('/api/assistant', async (req, res) => {
    const { message, history = [], lang = 'fr' } = (req.body || {}) as {
      message?: string;
      history?: ChatMessageInput[];
      lang?: 'fr' | 'ar' | 'en';
    };

    const userText = typeof message === 'string' ? message.trim() : '';
    if (!userText) {
      return res.status(400).json({ error: 'Message is required.' });
    }
    if (userText.length > 1500) {
      return res.status(400).json({ error: 'Message is too long.' });
    }

    const safeLang: 'fr' | 'ar' | 'en' =
      lang === 'ar' || lang === 'en' ? lang : 'fr';

    // 1. Live free open-source medical/educational lookup via Wikimedia REST API
    const wikiRef = await fetchOpenSourceWikiSummary(userText, safeLang);
    const wikiContext = wikiRef
      ? `\n\nContexte éducatif open-source (Wikipédia — ${wikiRef.title}) :\n${wikiRef.extract}\n(Ne présente ce texte que comme une information générale, jamais comme un diagnostic.)`
      : '';

    const systemInstruction = `${VERIFIED_CLINIC_CONTEXT}${wikiContext}\nLangue de l'interface sélectionnée : ${
      safeLang === 'ar' ? 'Arabe' : safeLang === 'en' ? 'Anglais' : 'Français'
    }.`;

    const recentHistory = Array.isArray(history)
      ? history
          .filter(
            (m) =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.content === 'string'
          )
          .slice(-6)
      : [];

    // 2. Try free open-source LLM source (Pollinations) first or Gemini server-side Interactions API
    let reply: string | null = null;
    let sourceLabel = '';

    const gemini = buildGeminiClient();
    if (gemini) {
      try {
        const transcript = recentHistory
          .map((m) => `${m.role === 'user' ? 'Patient' : 'Assistant'}: ${m.content}`)
          .join('\n');
        const promptInput = transcript
          ? `${transcript}\nPatient: ${userText}`
          : userText;

        const interaction = await gemini.interactions.create({
          model: 'gemini-helium',
          input: promptInput,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: 'minimal' },
          store: false,
        });
        if (interaction.output_text?.trim()) {
          reply = interaction.output_text.trim();
          sourceLabel = wikiRef
            ? `Assistant IA + Wikipédia (${wikiRef.title})`
            : 'Assistant IA';
        }
      } catch (err) {
        console.error('Gemini interaction error, attempting open-source fallback:', err);
      }
    }

    // 3. Free open-source LLM fallback (Pollinations OpenAI-compatible API, no API key required)
    if (!reply) {
      const openMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
        { role: 'system', content: systemInstruction },
        ...recentHistory.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        { role: 'user', content: userText },
      ];
      const ossReply = await queryPollinationsOpenSource(openMessages);
      if (ossReply) {
        reply = ossReply;
        sourceLabel = wikiRef
          ? `Modèle open-source + Wikipédia (${wikiRef.title})`
          : 'Modèle open-source';
      }
    }

    // 4. Direct open-source Wikipedia summary fallback if both LLM endpoints are unreachable
    if (!reply && wikiRef) {
      const intro =
        safeLang === 'ar'
          ? `معلومة عامة من مصدر مفتوح (ويكيبيديا — ${wikiRef.title}):`
          : safeLang === 'en'
          ? `General educational information from open-source Wikipedia (${wikiRef.title}):`
          : `Information générale issue de la source open-source Wikipédia (${wikiRef.title}) :`;
      const cta =
        safeLang === 'ar'
          ? 'لتقييم شخصي مع الدكتورة أحلام عسريري، يرجى حجز موعد أو الاتصال بالرقم +212 5 22 56 20 13.'
          : safeLang === 'en'
          ? 'For an individualized evaluation with Dr Ahlam Asriri, please request an appointment or call +212 5 22 56 20 13.'
          : 'Pour une évaluation personnalisée avec le Dr Ahlam Asriri, veuillez demander un rendez-vous ou appeler le +212 5 22 56 20 13.';
      reply = `${intro}\n\n${wikiRef.extract}\n\n${cta}`;
      sourceLabel = `Wikipédia (${wikiRef.title})`;
    }

    if (!reply) {
      return res.status(503).json({
        error:
          safeLang === 'ar'
            ? 'المساعد الآلي غير متاح مؤقتاً. يمكنك الاتصال مباشرة بالعيادة على الرقم +212 5 22 56 20 13.'
            : safeLang === 'en'
            ? 'The automated assistant is temporarily unavailable. You can reach the clinic directly at +212 5 22 56 20 13.'
            : 'L’assistant automatisé est momentanément indisponible. Vous pouvez joindre directement le cabinet au +212 5 22 56 20 13.',
      });
    }

    return res.json({
      reply,
      source: sourceLabel,
      reference: wikiRef
        ? { title: wikiRef.title, url: wikiRef.url }
        : null,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cabinet Dr Ahlam Asriri server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
