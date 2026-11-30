import type { IncomingMessage, ServerResponse } from 'http';
import * as cheerio from 'cheerio';

const CPB_JOVEM_INDEX_URL = 'https://mais.cpb.com.br/meditacao-jovem/';
const CPB_JOVEM_ARCHIVE_URL = 'https://mais.cpb.com.br/devocional-jovem-ano/';
const CPB_FALLBACK_POST_URL = 'https://mais.cpb.com.br/?post_type=meditacao&p=67726';

export interface CachedCpbDevotional {
  ok: true;
  dateIso: string;
  bookTitle: string;
  titulo: string;
  weekday: string;
  dayMonth: string;
  verse: string;
  texto: string;
  sourceUrl: string;
  meditacaoUrl: string;
  fetchedAt: number;
}

export interface CpbArchiveItem {
  dateIso: string;
  dayLabel: string;
  weekday: string;
  dayMonth: string;
  titulo: string;
  url: string;
}

interface CachedCpbArchive {
  ok: true;
  year: number;
  bookTitle: string;
  count: number;
  items: CpbArchiveItem[];
  fetchedAt: number;
}

const globalCpbCache: Map<string, CachedCpbDevotional> =
  (globalThis as any).__dbvCpbDevotionalCache || new Map<string, CachedCpbDevotional>();
(globalThis as any).__dbvCpbDevotionalCache = globalCpbCache;

const globalArchiveCache: Map<string, CachedCpbArchive> =
  (globalThis as any).__dbvCpbArchiveCache || new Map<string, CachedCpbArchive>();
(globalThis as any).__dbvCpbArchiveCache = globalArchiveCache;

const MONTHS_FULL_PT: Record<string, string> = {
  janeiro: '01',
  fevereiro: '02',
  marco: '03',
  março: '03',
  abril: '04',
  maio: '05',
  junho: '06',
  julho: '07',
  agosto: '08',
  setembro: '09',
  outubro: '10',
  novembro: '11',
  dezembro: '12'
};

const MONTHS_ABBR_PT: Record<string, { num: string; full: string }> = {
  jan: { num: '01', full: 'janeiro' },
  fev: { num: '02', full: 'fevereiro' },
  mar: { num: '03', full: 'março' },
  abr: { num: '04', full: 'abril' },
  mai: { num: '05', full: 'maio' },
  jun: { num: '06', full: 'junho' },
  jul: { num: '07', full: 'julho' },
  ago: { num: '08', full: 'agosto' },
  set: { num: '09', full: 'setembro' },
  out: { num: '10', full: 'outubro' },
  nov: { num: '11', full: 'novembro' },
  dez: { num: '12', full: 'dezembro' }
};

const WEEKDAY_ABBR_PT: Record<string, string> = {
  dom: 'Domingo',
  seg: 'Segunda-feira',
  ter: 'Terça-feira',
  qua: 'Quarta-feira',
  qui: 'Quinta-feira',
  sex: 'Sexta-feira',
  sab: 'Sábado',
  sáb: 'Sábado'
};

function getBrazilDateIso(date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

function parseDayMonthToIso(dayMonth: string, fallbackIso: string): string {
  const match = (dayMonth || '')
    .toLowerCase()
    .trim()
    .match(/(\d{1,2})\s+de\s+([a-zç]+)/i);

  if (!match) return fallbackIso;

  const day = match[1].padStart(2, '0');
  const monthNum = MONTHS_FULL_PT[match[2]];
  if (!monthNum) return fallbackIso;

  const year = fallbackIso.slice(0, 4);
  return `${year}-${monthNum}-${day}`;
}

async function fetchHtml(url: string, timeoutMs = 15000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9'
      }
    });
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status} ao acessar CPB`);
    }
    return await resp.text();
  } finally {
    clearTimeout(timer);
  }
}

function normalizeUrl(rawHref: string | undefined): string {
  if (!rawHref) return '';
  const cleaned = rawHref.replace(/&amp;/g, '&').trim();
  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
    return cleaned;
  }
  if (cleaned.startsWith('/')) {
    return `https://mais.cpb.com.br${cleaned}`;
  }
  return `https://mais.cpb.com.br/${cleaned}`;
}

async function resolveCurrentBookAndUrl(): Promise<{ bookTitle: string; meditacaoUrl: string }> {
  let meditacaoUrl = CPB_FALLBACK_POST_URL;
  let bookTitle = 'Meditação Jovem';

  try {
    const indexHtml = await fetchHtml(CPB_JOVEM_INDEX_URL);
    const $index = cheerio.load(indexHtml);
    const firstCard = $index('.mdl-card').first();
    const cardTitle = firstCard.find('.mdl-card__title-text').first().text().trim();
    if (cardTitle) bookTitle = cardTitle;

    const cardLink =
      firstCard.find('a[href*="post_type=meditacao"]').first().attr('href') ||
      $index('a[href*="post_type=meditacao"]').first().attr('href');

    const resolved = normalizeUrl(cardLink);
    if (resolved) meditacaoUrl = resolved;
  } catch {
    // Usa fallback direto caso a página índice falhe temporariamente
  }

  return { bookTitle, meditacaoUrl };
}

function parseDevotionalPostHtml(
  postHtml: string,
  meditacaoUrl: string,
  bookTitle: string,
  fallbackIso: string
): CachedCpbDevotional {
  const $ = cheerio.load(postHtml);

  const titulo = $('.mdl-typography--headline').first().text().replace(/\s+/g, ' ').trim();
  const weekday = $('.diaSemanaMeditacao').first().text().replace(/\s+/g, ' ').trim();
  const dayMonth = $('.diaMesMeditacao').first().text().replace(/\s+/g, ' ').trim();
  const verse = $('.versoBiblico').first().text().replace(/\s+/g, ' ').trim();

  let paragraphs = $('.conteudoMeditacao p')
    .map((_, el) => $(el).text().replace(/\s+/g, ' ').trim())
    .get()
    .filter(Boolean);

  if (paragraphs.length === 0) {
    const fallbackText = $('.conteudoMeditacao').text().replace(/\s+\n/g, '\n').trim();
    if (fallbackText) paragraphs = [fallbackText];
  }

  if (!titulo || paragraphs.length === 0) {
    throw new Error('Não foi possível extrair o conteúdo da meditação.');
  }

  const dateIso = parseDayMonthToIso(dayMonth, fallbackIso);
  const parts: string[] = [];
  if (verse) {
    parts.push(`📖 "${verse}"`);
  }
  parts.push(...paragraphs);
  const metaLabel = [bookTitle, [weekday, dayMonth].filter(Boolean).join(', ')]
    .filter(Boolean)
    .join(' • ');
  if (metaLabel) {
    parts.push(`— Meditação Jovem CPB (${metaLabel})`);
  }

  return {
    ok: true,
    dateIso,
    bookTitle,
    titulo,
    weekday,
    dayMonth,
    verse,
    texto: parts.join('\n\n'),
    sourceUrl: CPB_JOVEM_INDEX_URL,
    meditacaoUrl,
    fetchedAt: Date.now()
  };
}

async function handleArchive(todayIso: string, forceRefresh: boolean): Promise<CachedCpbArchive> {
  const cached = globalArchiveCache.get(todayIso);
  if (cached && !forceRefresh && Date.now() - cached.fetchedAt < 1000 * 60 * 60 * 4) {
    return cached;
  }

  const currentYear = Number(todayIso.slice(0, 4));
  const currentMonth = Number(todayIso.slice(5, 7));

  const [archiveHtml, bookMeta] = await Promise.all([
    fetchHtml(CPB_JOVEM_ARCHIVE_URL),
    resolveCurrentBookAndUrl().catch(() => ({ bookTitle: 'Meditação Jovem', meditacaoUrl: CPB_FALLBACK_POST_URL }))
  ]);

  const $ = cheerio.load(archiveHtml);
  const byDate = new Map<string, CpbArchiveItem>();

  const parseAnchor = (el: any, isMixedDecJanWeek: boolean) => {
    const $a = $(el);
    const href = normalizeUrl($a.attr('href'));
    if (!href || !href.includes('/meditacao/')) return;

    const dayLabel = $a.text().replace(/\s+/g, ' ').trim();
    const rawTitle = ($a.attr('title') || '').replace(/\s+/g, ' ').trim();

    const match = dayLabel.toLowerCase().match(/(?:([a-zá]+)\s+)?(\d{1,2})\/([a-zç]+)/i);
    if (!match) return;

    const wkAbbr = (match[1] || '').toLowerCase();
    const dayNum = match[2].padStart(2, '0');
    const monAbbr = match[3].toLowerCase().slice(0, 3);
    const monInfo = MONTHS_ABBR_PT[monAbbr];
    if (!monInfo) return;

    const monInt = Number(monInfo.num);
    let itemYear = currentYear;
    if ((isMixedDecJanWeek && monInt === 12) || monInt > currentMonth) {
      itemYear = currentYear - 1;
    }

    const dateIso = `${itemYear}-${monInfo.num}-${dayNum}`;
    if (dateIso < `${currentYear}-01-01` || dateIso > todayIso) {
      return;
    }

    if (!byDate.has(dateIso)) {
      byDate.set(dateIso, {
        dateIso,
        dayLabel,
        weekday: WEEKDAY_ABBR_PT[wkAbbr] || '',
        dayMonth: `${Number(dayNum)} de ${monInfo.full}`,
        titulo: rawTitle || `Meditação de ${dayNum}/${monInfo.num}`,
        url: href
      });
    }
  };

  const semanaBlocks = $('.semana-bloco');
  if (semanaBlocks.length > 0) {
    semanaBlocks.each((_, block) => {
      const $block = $(block);
      const headerText = $block.find('.semana-header').text().toLowerCase();
      const isMixedDecJanWeek = headerText.includes('dez') && headerText.includes('jan');
      $block.find('.dia-item a').each((__, anchor) => parseAnchor(anchor, isMixedDecJanWeek));
    });
  } else {
    $('main .dia-item a, main a[href*="/meditacao/"]').each((_, anchor) => parseAnchor(anchor, false));
  }

  const items = Array.from(byDate.values()).sort((a, b) => b.dateIso.localeCompare(a.dateIso));

  const payload: CachedCpbArchive = {
    ok: true,
    year: currentYear,
    bookTitle: bookMeta.bookTitle,
    count: items.length,
    items,
    fetchedAt: Date.now()
  };

  globalArchiveCache.set(todayIso, payload);
  return payload;
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method !== 'GET') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  const reqUrl = new URL(req.url || '/api/devocional-cpb', 'http://localhost');
  const forceRefresh = reqUrl.searchParams.get('refresh') === '1';
  const mode = reqUrl.searchParams.get('mode') || '';
  const targetPostUrl = reqUrl.searchParams.get('url') || '';
  const dateIsoHint = reqUrl.searchParams.get('dateIso') || '';
  const todayIso = getBrazilDateIso();

  try {
    // 1. Modo Arquivo Anual (todos os devocionais desde 01/01 até hoje)
    if (mode === 'archive') {
      const archivePayload = await handleArchive(todayIso, forceRefresh);
      res.statusCode = 200;
      res.end(JSON.stringify(archivePayload));
      return;
    }

    // 2. Modo Post Específico por URL (dias anteriores sob demanda)
    if (targetPostUrl) {
      let parsedUrl: URL;
      try {
        parsedUrl = new URL(targetPostUrl);
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'URL inválida.' }));
        return;
      }

      if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== 'mais.cpb.com.br') {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'Apenas URLs oficiais da CPB são permitidas.' }));
        return;
      }

      const canonicalTarget = parsedUrl.toString();
      const cachedByUrl = globalCpbCache.get(canonicalTarget);
      if (cachedByUrl && !forceRefresh && Date.now() - cachedByUrl.fetchedAt < 1000 * 60 * 60 * 12) {
        res.statusCode = 200;
        res.end(JSON.stringify(cachedByUrl));
        return;
      }

      const fallbackIso = /^\d{4}-\d{2}-\d{2}$/.test(dateIsoHint) ? dateIsoHint : todayIso;
      const [postHtml, bookMeta] = await Promise.all([
        fetchHtml(canonicalTarget),
        resolveCurrentBookAndUrl().catch(() => ({ bookTitle: 'Meditação Jovem', meditacaoUrl: canonicalTarget }))
      ]);

      const payload = parseDevotionalPostHtml(postHtml, canonicalTarget, bookMeta.bookTitle, fallbackIso);
      globalCpbCache.set(canonicalTarget, payload);
      globalCpbCache.set(payload.dateIso, payload);

      res.statusCode = 200;
      res.end(JSON.stringify(payload));
      return;
    }

    // 3. Padrão: Meditação Jovem de Hoje
    const cached = globalCpbCache.get(todayIso);
    if (cached && !forceRefresh && Date.now() - cached.fetchedAt < 1000 * 60 * 60 * 4) {
      res.statusCode = 200;
      res.end(JSON.stringify(cached));
      return;
    }

    const { bookTitle, meditacaoUrl } = await resolveCurrentBookAndUrl();
    const postHtml = await fetchHtml(meditacaoUrl);
    const payload = parseDevotionalPostHtml(postHtml, meditacaoUrl, bookTitle, todayIso);

    globalCpbCache.set(todayIso, payload);
    if (payload.dateIso !== todayIso) {
      globalCpbCache.set(payload.dateIso, payload);
    }
    globalCpbCache.set(meditacaoUrl, payload);

    res.statusCode = 200;
    res.end(JSON.stringify(payload));
  } catch (err: any) {
    res.statusCode = 502;
    res.end(
      JSON.stringify({
        ok: false,
        error: err?.message || 'Erro ao buscar Meditação Jovem da CPB'
      })
    );
  }
}
