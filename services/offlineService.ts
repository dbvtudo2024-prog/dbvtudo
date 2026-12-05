import { BibleDictionaryEntry, BibleVerse, ClubType, Devocional } from '../types';

const DB_NAME = 'dbv_tudo_offline_v1';
const DB_VERSION = 1;

const STORE_BIBLE_CHAPTERS = 'bible_chapters';
const STORE_BIBLE_DICTIONARY = 'bible_dictionary';
const STORE_DATASETS = 'datasets';

export const OFFLINE_IMAGES_CACHE_NAME = 'dbv-offline-images-v1';

export interface OfflineWarningDetail {
  feature: string;
  reason: string;
  hint?: string;
}

export interface OfflineDownloadProgress {
  phase: string;
  label: string;
  percent: number;
  detail?: string;
}

export interface OfflineSyncStatus {
  bibleChaptersCount: number;
  bibleBooksCount: number;
  specialtiesDbvCount: number;
  specialtiesAvtCount: number;
  dictionaryCount: number;
  cpbDevotionalsCount: number;
  cachedImagesCount: number;
  lastFullSyncAt: number | null;
  isCompleteBibleReady: boolean;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openOfflineDb(): Promise<IDBDatabase> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.reject(new Error('IndexedDB indisponível neste navegador'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_BIBLE_CHAPTERS)) {
          db.createObjectStore(STORE_BIBLE_CHAPTERS, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORE_BIBLE_DICTIONARY)) {
          db.createObjectStore(STORE_BIBLE_DICTIONARY, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORE_DATASETS)) {
          db.createObjectStore(STORE_DATASETS, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => {
        dbPromise = null;
        reject(req.error || new Error('Erro ao abrir IndexedDB'));
      };
    } catch (err) {
      dbPromise = null;
      reject(err);
    }
  });

  return dbPromise;
}

async function idbGet<T = any>(storeName: string, key: string): Promise<T | null> {
  try {
    const db = await openOfflineDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbPut(storeName: string, value: any): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}

async function idbPutMany(storeName: string, values: any[]): Promise<void> {
  if (!values || values.length === 0) return;
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      for (const val of values) {
        store.put(val);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}

async function idbCount(storeName: string): Promise<number> {
  try {
    const db = await openOfflineDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.count();
      req.onsuccess = () => resolve(Number(req.result) || 0);
      req.onerror = () => resolve(0);
    });
  } catch {
    return 0;
  }
}

async function idbClear(storeName: string): Promise<void> {
  try {
    const db = await openOfflineDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}

// ==========================================
// Helpers de Rede e Avisos Offline
// ==========================================
export function isAppOnline(): boolean {
  if (typeof navigator === 'undefined') return true;
  return navigator.onLine !== false;
}

export function notifyOfflineFeature(feature: string, reason?: string, hint?: string): void {
  if (typeof window === 'undefined') return;
  const detail: OfflineWarningDetail = {
    feature,
    reason:
      reason ||
      'Este recurso precisa de conexão com a internet para funcionar.',
    hint:
      hint ||
      'Conecte-se ao Wi-Fi ou dados móveis e tente novamente.'
  };
  window.dispatchEvent(new CustomEvent('dbv_offline_warning', { detail }));
}

export function requireOnlineOrWarn(feature: string, reason?: string, hint?: string): boolean {
  if (isAppOnline()) return true;
  notifyOfflineFeature(feature, reason, hint);
  return false;
}

// ==========================================
// Datasets & Bíblia em IndexedDB
// ==========================================
export async function saveOfflineDataset(key: string, data: any): Promise<void> {
  await idbPut(STORE_DATASETS, {
    key,
    data,
    updatedAt: Date.now()
  });
}

export async function getOfflineDataset<T = any>(key: string): Promise<T | null> {
  const row = await idbGet<{ key: string; data: T; updatedAt: number }>(STORE_DATASETS, key);
  return row ? row.data : null;
}

function normalizeBibleChapterKey(bookName: string, chapter: string | number): string {
  return `${String(bookName || '').trim()}__${String(chapter || '').trim()}`;
}

export async function saveOfflineBibleChapter(
  bookName: string,
  chapter: string | number,
  verses: BibleVerse[]
): Promise<void> {
  if (!bookName || !verses || verses.length === 0) return;
  await idbPut(STORE_BIBLE_CHAPTERS, {
    key: normalizeBibleChapterKey(bookName, chapter),
    book_name: bookName,
    chapter: String(chapter),
    verses,
    updatedAt: Date.now()
  });
}

export async function getOfflineBibleChapter(
  bookName: string,
  chapter: string | number
): Promise<BibleVerse[] | null> {
  const row = await idbGet<{ verses: BibleVerse[] }>(
    STORE_BIBLE_CHAPTERS,
    normalizeBibleChapterKey(bookName, chapter)
  );
  return row?.verses && Array.isArray(row.verses) && row.verses.length > 0 ? row.verses : null;
}

export async function saveOfflineBibleDictionary(items: BibleDictionaryEntry[]): Promise<void> {
  if (!items || items.length === 0) return;
  await idbPut(STORE_BIBLE_DICTIONARY, {
    key: 'all',
    items,
    updatedAt: Date.now()
  });
}

export async function getOfflineBibleDictionary(search?: string): Promise<BibleDictionaryEntry[]> {
  const row = await idbGet<{ items: BibleDictionaryEntry[] }>(STORE_BIBLE_DICTIONARY, 'all');
  const all = Array.isArray(row?.items) ? row.items : [];
  if (!search || !search.trim()) {
    return all.slice(0, 100);
  }
  const term = search
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return all
    .filter((entry) => {
      const nameNorm = (entry.nome || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      const textNorm = (entry.texto || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return nameNorm.includes(term) || textNorm.includes(term);
    })
    .slice(0, 100);
}

// ==========================================
// Pré-cache de Imagens em Cache Storage
// ==========================================
function normalizeOfflineImageUrl(rawUrl: string | undefined | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return null;
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  if (trimmed.startsWith('/')) {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}${trimmed}`;
    }
    return trimmed;
  }
  if (trimmed.includes('drive.google.com')) {
    const match = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/id=([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/uc?export=view&id=${match[1]}`;
    }
  }
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return null;
  return trimmed;
}

export async function precacheImages(
  urls: Array<string | undefined | null>,
  onProgress?: (done: number, total: number) => void,
  signal?: AbortSignal
): Promise<number> {
  if (typeof window === 'undefined' || !('caches' in window)) return 0;

  const uniqueUrls = Array.from(
    new Set(
      urls
        .map(normalizeOfflineImageUrl)
        .filter((u): u is string => Boolean(u))
    )
  );

  if (uniqueUrls.length === 0) return 0;

  const cache = await window.caches.open(OFFLINE_IMAGES_CACHE_NAME);
  let cursor = 0;
  let completed = 0;
  let cachedCount = 0;

  const worker = async () => {
    while (cursor < uniqueUrls.length) {
      if (signal?.aborted) return;
      const idx = cursor++;
      const url = uniqueUrls[idx];
      try {
        const existing = await cache.match(url);
        if (existing) {
          cachedCount++;
        } else {
          let response: Response | null = null;
          try {
            const r = await fetch(url, { mode: 'cors', signal });
            if (r.ok) response = r;
          } catch {}
          if (!response && !signal?.aborted) {
            try {
              const rOpaque = await fetch(url, { mode: 'no-cors', signal });
              if (rOpaque) response = rOpaque;
            } catch {}
          }
          if (response) {
            await cache.put(url, response.clone());
            cachedCount++;
          }
        }
      } catch {}
      completed++;
      onProgress?.(completed, uniqueUrls.length);
    }
  };

  const concurrency = Math.min(8, uniqueUrls.length);
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return cachedCount;
}

// ==========================================
// Status e Download Completo do Pacote Offline
// ==========================================
export async function getOfflineSyncStatus(): Promise<OfflineSyncStatus> {
  const [
    bibleChaptersCount,
    bibleBooksData,
    dbvSpecs,
    avtSpecs,
    dictRow,
    cpbHistoryDataset,
    metaRow
  ] = await Promise.all([
    idbCount(STORE_BIBLE_CHAPTERS),
    getOfflineDataset<any[]>('bible_books'),
    getOfflineDataset<any[]>(`especialidades_${ClubType.PATHFINDER}_full`),
    getOfflineDataset<any[]>(`especialidades_${ClubType.ADVENTURER}_full`),
    idbGet<{ items: BibleDictionaryEntry[] }>(STORE_BIBLE_DICTIONARY, 'all'),
    getOfflineDataset<Devocional[]>('cpb_devotionals_history'),
    getOfflineDataset<{ lastFullSyncAt?: number }>('offline_pack_meta')
  ]);

  let cachedImagesCount = 0;
  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const cache = await window.caches.open(OFFLINE_IMAGES_CACHE_NAME);
      const keys = await cache.keys();
      cachedImagesCount = keys.length;
    }
  } catch {}

  let localCpbCount = 0;
  try {
    const raw = localStorage.getItem('dbv_cpb_devotionals_history_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) localCpbCount = parsed.length;
    }
  } catch {}

  return {
    bibleChaptersCount,
    bibleBooksCount: Array.isArray(bibleBooksData) ? bibleBooksData.length : 0,
    specialtiesDbvCount: Array.isArray(dbvSpecs) ? dbvSpecs.length : 0,
    specialtiesAvtCount: Array.isArray(avtSpecs) ? avtSpecs.length : 0,
    dictionaryCount: Array.isArray(dictRow?.items) ? dictRow.items.length : 0,
    cpbDevotionalsCount: Math.max(
      Array.isArray(cpbHistoryDataset) ? cpbHistoryDataset.length : 0,
      localCpbCount
    ),
    cachedImagesCount,
    lastFullSyncAt: metaRow?.lastFullSyncAt || null,
    isCompleteBibleReady: bibleChaptersCount >= 1100
  };
}

export async function clearOfflinePack(): Promise<void> {
  await Promise.all([
    idbClear(STORE_BIBLE_CHAPTERS),
    idbClear(STORE_BIBLE_DICTIONARY),
    idbClear(STORE_DATASETS)
  ]);

  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      await window.caches.delete(OFFLINE_IMAGES_CACHE_NAME);
    }
  } catch {}

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (k && (k.startsWith('dbv_bible_cache_') || k.startsWith('dbv_cached_'))) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => {
        try { window.localStorage.removeItem(k); } catch {}
      });
    }
  } catch {}

  window.dispatchEvent(new CustomEvent('dbv_offline_pack_updated'));
}

export async function downloadAllOfflinePack(
  onProgress?: (progress: OfflineDownloadProgress) => void,
  signal?: AbortSignal
): Promise<OfflineSyncStatus> {
  if (!isAppOnline()) {
    throw new Error('Você precisa estar conectado à internet para baixar o pacote offline.');
  }

  const checkAbort = () => {
    if (signal?.aborted) {
      throw new Error('Download cancelado.');
    }
  };

  const svc = await import('./supabaseService');
  const imageUrls: string[] = [
    'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/logo%20app.PNG',
    'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Desbravadores.png',
    'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Aventureiros/Av_Emblema_A1.png'
  ];

  // 1. Catálogos e Manuais (0 -> 15%)
  onProgress?.({
    phase: 'catalogs',
    label: 'Baixando manuais, classes e cultura...',
    percent: 4
  });

  const [
    culturaDbv,
    culturaAvt,
    catsDbv,
    catsAvt,
    classesDbv,
    classesAvt,
    livrosClasses,
    livrosAno,
    outrosLivros,
    manuaisDbv,
    campingDbv,
    livrosAvt,
    manuaisAvt,
    formularios,
    conquistas,
    trunfosDbv,
    trunfosAvt,
    appLinks,
    desbravaMais,
    devocionais,
    bibleBooks
  ] = await Promise.all([
    svc.fetchCultura(ClubType.PATHFINDER).catch(() => null),
    svc.fetchCultura(ClubType.ADVENTURER).catch(() => null),
    svc.fetchCategories(ClubType.PATHFINDER).catch(() => []),
    svc.fetchCategories(ClubType.ADVENTURER).catch(() => []),
    svc.fetchClasses(ClubType.PATHFINDER).catch(() => []),
    svc.fetchClasses(ClubType.ADVENTURER).catch(() => []),
    svc.fetchLivrosClasses().catch(() => []),
    svc.fetchLivrosAno().catch(() => []),
    svc.fetchOutrosLivros().catch(() => []),
    svc.fetchManuaisDBV().catch(() => []),
    svc.fetchCampingDBV().catch(() => []),
    svc.fetchLivrosAVT().catch(() => []),
    svc.fetchManuaisAVT().catch(() => []),
    svc.fetchFormularios().catch(() => []),
    svc.fetchConquistas().catch(() => []),
    svc.fetchTrunfos(ClubType.PATHFINDER).catch(() => []),
    svc.fetchTrunfos(ClubType.ADVENTURER).catch(() => []),
    svc.fetchAppLinks().catch(() => []),
    svc.fetchDesbravaMais().catch(() => []),
    svc.fetchDevocionais().catch(() => []),
    svc.fetchBibleBooks().catch(() => svc.CANONICAL_BIBLE_BOOKS)
  ]);

  checkAbort();

  await Promise.all([
    saveOfflineDataset(`cultura_${ClubType.PATHFINDER}`, culturaDbv),
    saveOfflineDataset(`cultura_${ClubType.ADVENTURER}`, culturaAvt),
    saveOfflineDataset(`categories_${ClubType.PATHFINDER}`, catsDbv),
    saveOfflineDataset(`categories_${ClubType.ADVENTURER}`, catsAvt),
    saveOfflineDataset(`classes_${ClubType.PATHFINDER}`, classesDbv),
    saveOfflineDataset(`classes_${ClubType.ADVENTURER}`, classesAvt),
    saveOfflineDataset('livros_classes', livrosClasses),
    saveOfflineDataset('livros_ano', livrosAno),
    saveOfflineDataset('outros_livros', outrosLivros),
    saveOfflineDataset('manuais_dbv', manuaisDbv),
    saveOfflineDataset('camping_dbv', campingDbv),
    saveOfflineDataset('livros_avt', livrosAvt),
    saveOfflineDataset('manuais_avt', manuaisAvt),
    saveOfflineDataset('formularios', formularios),
    saveOfflineDataset('conquistas', conquistas),
    saveOfflineDataset(`trunfos_${ClubType.PATHFINDER}`, trunfosDbv),
    saveOfflineDataset(`trunfos_${ClubType.ADVENTURER}`, trunfosAvt),
    saveOfflineDataset('app_links', appLinks),
    saveOfflineDataset('desbrava_mais', desbravaMais),
    saveOfflineDataset('devocionais', devocionais),
    saveOfflineDataset('bible_books', bibleBooks)
  ]);

  const collectImg = (url?: string | null) => {
    if (url && typeof url === 'string' && url.trim()) imageUrls.push(url.trim());
  };

  catsDbv.forEach((c: any) => collectImg(c.imagem));
  catsAvt.forEach((c: any) => collectImg(c.imagem));
  classesDbv.forEach((c: any) => collectImg(c.imagem));
  classesAvt.forEach((c: any) => collectImg(c.imagem));
  trunfosDbv.forEach((t: any) => collectImg(t.imagem));
  trunfosAvt.forEach((t: any) => collectImg(t.imagem));
  livrosClasses.forEach((l: any) => collectImg(l.Imagem || l.imagem || l.Capa || l.capa));
  livrosAno.forEach((l: any) => collectImg(l.Imagem || l.imagem || l.Capa || l.capa));
  outrosLivros.forEach((l: any) => collectImg(l.Imagem || l.imagem || l.Capa || l.capa));
  manuaisDbv.forEach((l: any) => collectImg(l.Imagem || l.imagem || l.Capa || l.capa));
  livrosAvt.forEach((l: any) => collectImg(l.Imagem || l.imagem || l.Capa || l.capa));
  manuaisAvt.forEach((l: any) => collectImg(l.Imagem || l.imagem || l.Capa || l.capa));
  [culturaDbv, culturaAvt].forEach((cult: any) => {
    if (!cult) return;
    collectImg(cult.historia_mundial_img);
    collectImg(cult.historia_america_sul_img);
    collectImg(cult.historia_brasil_img);
    (cult.emblemas_list || []).forEach((e: any) => collectImg(e?.imagem));
    (cult.uniformes_list || []).forEach((u: any) => collectImg(u?.imagem));
  });

  // 2. Especialidades Completas (15 -> 32%)
  onProgress?.({
    phase: 'specialties',
    label: 'Baixando todas as especialidades e requisitos (DBV & AVT)...',
    percent: 16
  });

  const [specsDbv, specsAvt] = await Promise.all([
    svc.fetchEspecialidades(ClubType.PATHFINDER, undefined, { excludeQuestions: false, forceRefresh: true }),
    svc.fetchEspecialidades(ClubType.ADVENTURER, undefined, { excludeQuestions: false, forceRefresh: true })
  ]);

  checkAbort();

  await Promise.all([
    saveOfflineDataset(`especialidades_${ClubType.PATHFINDER}_full`, specsDbv),
    saveOfflineDataset(`especialidades_${ClubType.ADVENTURER}_full`, specsAvt)
  ]);

  specsDbv.forEach((s) => collectImg(s.logo));
  specsAvt.forEach((s) => collectImg(s.logo));

  // 3. Dicionário Bíblico Completo (32 -> 42%)
  onProgress?.({
    phase: 'dictionary',
    label: 'Baixando Dicionário Bíblico completo...',
    percent: 34
  });

  const allDict: BibleDictionaryEntry[] = [];
  let dictOffset = 0;
  const pageSize = 1000;
  while (true) {
    checkAbort();
    const { data, error } = await svc.supabase
      .from('Biblia_Dicionario')
      .select('*')
      .order('id', { ascending: true })
      .range(dictOffset, dictOffset + pageSize - 1);

    if (error || !data || data.length === 0) break;
    for (const item of data) {
      allDict.push({
        id: Number(item.id),
        nome: item.nome || '',
        texto: item.texto || '',
        categoria: item.categoria || '',
        referencia: item.referencia || ''
      });
    }
    if (data.length < pageSize) break;
    dictOffset += pageSize;
  }

  if (allDict.length > 0) {
    await saveOfflineBibleDictionary(allDict);
  }

  // 4. Bíblia Sagrada Completa (~31.100 versículos paginados) (42 -> 78%)
  onProgress?.({
    phase: 'bible',
    label: 'Baixando toda a Bíblia Sagrada (66 livros)...',
    percent: 42,
    detail: '0 capítulos salvos'
  });

  const chaptersBuffer = new Map<string, { book_name: string; chapter: string; verses: BibleVerse[] }>();
  let bibleOffset = 0;
  const bibleBatch = 1000;
  const estimatedTotalVerses = 31200;

  while (true) {
    checkAbort();
    let rows: any[] | null = null;
    try {
      const { data, error } = await svc.supabase
        .from('Biblia_Completa')
        .select('id, book_name, chapter, verse_number, text')
        .order('id', { ascending: true })
        .range(bibleOffset, bibleOffset + bibleBatch - 1);
      if (!error && Array.isArray(data)) {
        rows = data;
      }
    } catch {}

    if (!rows) {
      try {
        const res = await fetch(
          `${svc.QFPY_URL}/rest/v1/Biblia_Completa?select=id,book_name,chapter,verse_number,text&order=id.asc&limit=${bibleBatch}&offset=${bibleOffset}`,
          {
            headers: {
              apikey: svc.QFPY_KEY,
              authorization: `Bearer ${svc.QFPY_KEY}`
            },
            signal
          }
        );
        if (res.ok) {
          rows = await res.json();
        }
      } catch {}
    }

    if (!rows || rows.length === 0) break;

    for (const r of rows) {
      const book = String(r.book_name || '').trim();
      const ch = String(r.chapter || '').trim();
      if (!book || !ch) continue;
      const k = normalizeBibleChapterKey(book, ch);
      if (!chaptersBuffer.has(k)) {
        chaptersBuffer.set(k, { book_name: book, chapter: ch, verses: [] });
      }
      chaptersBuffer.get(k)!.verses.push({
        id: Number(r.id),
        book_name: book,
        chapter: ch,
        verse_number: String(r.verse_number || ''),
        text: String(r.text || '')
      });
    }

    bibleOffset += rows.length;
    const bibleRatio = Math.min(1, bibleOffset / estimatedTotalVerses);
    onProgress?.({
      phase: 'bible',
      label: 'Baixando toda a Bíblia Sagrada (66 livros)...',
      percent: Math.round(42 + bibleRatio * 34),
      detail: `${bibleOffset.toLocaleString('pt-BR')} versículos baixados`
    });

    if (rows.length < bibleBatch) break;
  }

  // Salva todos os capítulos no IndexedDB em blocos
  const chapterEntries = Array.from(chaptersBuffer.entries()).map(([key, val]) => ({
    key,
    book_name: val.book_name,
    chapter: val.chapter,
    verses: val.verses,
    updatedAt: Date.now()
  }));

  for (let i = 0; i < chapterEntries.length; i += 100) {
    checkAbort();
    await idbPutMany(STORE_BIBLE_CHAPTERS, chapterEntries.slice(i, i + 100));
  }

  // 5. Devocionais Meditação Jovem CPB (78 -> 88%)
  onProgress?.({
    phase: 'devotionals',
    label: 'Baixando Meditações Jovem (CPB) recentes...',
    percent: 78
  });

  try {
    const todayCpb = await svc.fetchCpbDailyDevotional(true).catch(() => null);
    if (todayCpb) {
      const todayFormattedText = todayCpb.verse
        ? `"${todayCpb.verse}"\n\n${todayCpb.texto}`
        : todayCpb.texto;
      svc.saveCpbDevotionalToHistory({
        id: `cpb-${todayCpb.dateIso}`,
        created_at: new Date().toISOString(),
        titulo: todayCpb.titulo,
        texto: todayFormattedText,
        link: todayCpb.meditacaoUrl || todayCpb.sourceUrl,
        agendado_para: `${todayCpb.dateIso}T06:00:00`
      });
    }

    const archiveItems = await svc.fetchCpbDevotionalArchive(true).catch(() => []);
    if (archiveItems.length > 0) {
      await saveOfflineDataset('cpb_archive_entries', archiveItems);
      const cachedHistory = svc.getCachedCpbDevotionalsHistory();
      const cachedDates = new Set(cachedHistory.map((d) => (d.agendado_para || '').slice(0, 10)));
      // Baixa todas as meditações faltantes do ano (em ordem da mais recente para a mais antiga)
      const missingItems = archiveItems.filter((item) => !cachedDates.has(item.dateIso));
      let devDone = 0;
      let devCursor = 0;

      const devWorker = async () => {
        while (devCursor < missingItems.length) {
          if (signal?.aborted) return;
          const idx = devCursor++;
          const entry = missingItems[idx];
          try {
            const fetched = await svc.fetchCpbDevotionalByUrl(entry.url, entry.dateIso);
            if (fetched) {
              const formattedText = fetched.verse
                ? `"${fetched.verse}"\n\n${fetched.texto}`
                : fetched.texto;
              svc.saveCpbDevotionalToHistory({
                id: `cpb-${fetched.dateIso || entry.dateIso}`,
                created_at: new Date().toISOString(),
                titulo: fetched.titulo,
                texto: formattedText,
                link: fetched.meditacaoUrl || entry.url,
                agendado_para: `${fetched.dateIso || entry.dateIso}T06:00:00`
              });
            }
          } catch {}
          devDone++;
          if (devDone % 5 === 0 || devDone === missingItems.length) {
            const devRatio = devDone / missingItems.length;
            onProgress?.({
              phase: 'devotionals',
              label: 'Salvando Meditações Jovem (CPB)...',
              percent: Math.round(78 + devRatio * 10),
              detail: `${devDone} de ${missingItems.length} meditações`
            });
          }
        }
      };

      if (missingItems.length > 0) {
        const workers = Math.min(6, missingItems.length);
        await Promise.all(Array.from({ length: workers }, () => devWorker()));
      }
      await saveOfflineDataset('cpb_devotionals_history', svc.getCachedCpbDevotionalsHistory());
    }
  } catch {}

  checkAbort();

  // 6. Imagens Oficiais (Insígnias, Classes, Trunfos, Livros) (88 -> 100%)
  onProgress?.({
    phase: 'images',
    label: 'Armazenando imagens e insígnias para uso offline...',
    percent: 88,
    detail: `0 de ${imageUrls.length} imagens`
  });

  await precacheImages(
    imageUrls,
    (done, total) => {
      if (done % 15 === 0 || done === total) {
        const imgRatio = total > 0 ? done / total : 1;
        onProgress?.({
          phase: 'images',
          label: 'Armazenando imagens e insígnias para uso offline...',
          percent: Math.round(88 + imgRatio * 12),
          detail: `${done} de ${total} imagens`
        });
      }
    },
    signal
  );

  checkAbort();

  // Garante cópia de backup da página inicial do App Shell para abertura offline imediata
  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const shellCache = await window.caches.open('dbv-app-shell-v1');
      const indexRes = await fetch('/index.html', { cache: 'reload', signal });
      if (indexRes && indexRes.ok) {
        await shellCache.put('/index.html', indexRes.clone());
      }
    }
  } catch {}

  await saveOfflineDataset('offline_pack_meta', {
    lastFullSyncAt: Date.now()
  });

  const finalStatus = await getOfflineSyncStatus();
  onProgress?.({
    phase: 'done',
    label: 'Pacote offline completo instalado!',
    percent: 100
  });

  window.dispatchEvent(new CustomEvent('dbv_offline_pack_updated', { detail: finalStatus }));
  return finalStatus;
}
