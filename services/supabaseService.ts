import {
  ClubType,
  Category,
  ClubClass,
  Especialidade,
  Member,
  DesbravaMais,
  BibleBook,
  BibleVerse,
  BibleDictionaryEntry,
  BibleNote,
  Devocional,
  Cultura,
  CulturaItem,
  UserProfile,
  FuncaoCargo,
  LivroClasse,
  LivroAno,
  OutroLivro,
  ManualDBV,
  CampingDBV,
  Formulario,
  Video,
  VideoCategory,
  LivroAVT,
  ManualAVT,
  AppLink,
  Conquista,
  Trunfo
} from "../types";

export const CANONICAL_BIBLE_BOOKS: BibleBook[] = [
  // Antigo Testamento (39 livros)
  { id: 1, book_name: "Gênesis", book_abbrev: "gn", total_chapters: 50, testament: "Antigo" },
  { id: 2, book_name: "Êxodo", book_abbrev: "ex", total_chapters: 40, testament: "Antigo" },
  { id: 3, book_name: "Levítico", book_abbrev: "lv", total_chapters: 27, testament: "Antigo" },
  { id: 4, book_name: "Números", book_abbrev: "nm", total_chapters: 36, testament: "Antigo" },
  { id: 5, book_name: "Deuteronômio", book_abbrev: "dt", total_chapters: 34, testament: "Antigo" },
  { id: 6, book_name: "Josué", book_abbrev: "js", total_chapters: 24, testament: "Antigo" },
  { id: 7, book_name: "Juízes", book_abbrev: "jz", total_chapters: 21, testament: "Antigo" },
  { id: 8, book_name: "Rute", book_abbrev: "rt", total_chapters: 4, testament: "Antigo" },
  { id: 9, book_name: "1 Samuel", book_abbrev: "1sm", total_chapters: 31, testament: "Antigo" },
  { id: 10, book_name: "2 Samuel", book_abbrev: "2sm", total_chapters: 24, testament: "Antigo" },
  { id: 11, book_name: "1 Reis", book_abbrev: "1rs", total_chapters: 22, testament: "Antigo" },
  { id: 12, book_name: "2 Reis", book_abbrev: "2rs", total_chapters: 25, testament: "Antigo" },
  { id: 13, book_name: "1 Crônicas", book_abbrev: "1cr", total_chapters: 29, testament: "Antigo" },
  { id: 14, book_name: "2 Crônicas", book_abbrev: "2cr", total_chapters: 36, testament: "Antigo" },
  { id: 15, book_name: "Esdras", book_abbrev: "ed", total_chapters: 10, testament: "Antigo" },
  { id: 16, book_name: "Neemias", book_abbrev: "ne", total_chapters: 13, testament: "Antigo" },
  { id: 17, book_name: "Ester", book_abbrev: "et", total_chapters: 10, testament: "Antigo" },
  { id: 18, book_name: "Jó", book_abbrev: "jb", total_chapters: 42, testament: "Antigo" },
  { id: 19, book_name: "Salmos", book_abbrev: "sl", total_chapters: 150, testament: "Antigo" },
  { id: 20, book_name: "Provérbios", book_abbrev: "pv", total_chapters: 31, testament: "Antigo" },
  { id: 21, book_name: "Eclesiastes", book_abbrev: "ec", total_chapters: 12, testament: "Antigo" },
  { id: 22, book_name: "Cânticos", book_abbrev: "ct", total_chapters: 8, testament: "Antigo" },
  { id: 23, book_name: "Isaías", book_abbrev: "is", total_chapters: 66, testament: "Antigo" },
  { id: 24, book_name: "Jeremias", book_abbrev: "jr", total_chapters: 52, testament: "Antigo" },
  { id: 25, book_name: "Lamentações", book_abbrev: "lm", total_chapters: 5, testament: "Antigo" },
  { id: 26, book_name: "Ezequiel", book_abbrev: "ez", total_chapters: 48, testament: "Antigo" },
  { id: 27, book_name: "Daniel", book_abbrev: "dn", total_chapters: 12, testament: "Antigo" },
  { id: 28, book_name: "Oseias", book_abbrev: "os", total_chapters: 14, testament: "Antigo" },
  { id: 29, book_name: "Joel", book_abbrev: "jl", total_chapters: 3, testament: "Antigo" },
  { id: 30, book_name: "Amós", book_abbrev: "am", total_chapters: 9, testament: "Antigo" },
  { id: 31, book_name: "Obadias", book_abbrev: "ob", total_chapters: 1, testament: "Antigo" },
  { id: 32, book_name: "Jonas", book_abbrev: "jn", total_chapters: 4, testament: "Antigo" },
  { id: 33, book_name: "Miqueias", book_abbrev: "mq", total_chapters: 7, testament: "Antigo" },
  { id: 34, book_name: "Naum", book_abbrev: "na", total_chapters: 3, testament: "Antigo" },
  { id: 35, book_name: "Habacuque", book_abbrev: "hc", total_chapters: 3, testament: "Antigo" },
  { id: 36, book_name: "Sofonias", book_abbrev: "sf", total_chapters: 3, testament: "Antigo" },
  { id: 37, book_name: "Ageu", book_abbrev: "ag", total_chapters: 2, testament: "Antigo" },
  { id: 38, book_name: "Zacarias", book_abbrev: "zc", total_chapters: 14, testament: "Antigo" },
  { id: 39, book_name: "Malaquias", book_abbrev: "ml", total_chapters: 4, testament: "Antigo" },
  // Novo Testamento (27 livros)
  { id: 40, book_name: "Mateus", book_abbrev: "mt", total_chapters: 28, testament: "Novo" },
  { id: 41, book_name: "Marcos", book_abbrev: "mc", total_chapters: 16, testament: "Novo" },
  { id: 42, book_name: "Lucas", book_abbrev: "lc", total_chapters: 24, testament: "Novo" },
  { id: 43, book_name: "João", book_abbrev: "jo", total_chapters: 21, testament: "Novo" },
  { id: 44, book_name: "Atos", book_abbrev: "at", total_chapters: 28, testament: "Novo" },
  { id: 45, book_name: "Romanos", book_abbrev: "rm", total_chapters: 16, testament: "Novo" },
  { id: 46, book_name: "1 Coríntios", book_abbrev: "1co", total_chapters: 16, testament: "Novo" },
  { id: 47, book_name: "2 Coríntios", book_abbrev: "2co", total_chapters: 13, testament: "Novo" },
  { id: 48, book_name: "Gálatas", book_abbrev: "gl", total_chapters: 6, testament: "Novo" },
  { id: 49, book_name: "Efésios", book_abbrev: "ef", total_chapters: 6, testament: "Novo" },
  { id: 50, book_name: "Filipenses", book_abbrev: "fp", total_chapters: 4, testament: "Novo" },
  { id: 51, book_name: "Colossenses", book_abbrev: "cl", total_chapters: 4, testament: "Novo" },
  { id: 52, book_name: "1 Tessalonicenses", book_abbrev: "1ts", total_chapters: 5, testament: "Novo" },
  { id: 53, book_name: "2 Tessalonicenses", book_abbrev: "2ts", total_chapters: 3, testament: "Novo" },
  { id: 54, book_name: "1 Timóteo", book_abbrev: "1tm", total_chapters: 6, testament: "Novo" },
  { id: 55, book_name: "2 Timóteo", book_abbrev: "2tm", total_chapters: 4, testament: "Novo" },
  { id: 56, book_name: "Tito", book_abbrev: "tt", total_chapters: 3, testament: "Novo" },
  { id: 57, book_name: "Filemom", book_abbrev: "fm", total_chapters: 1, testament: "Novo" },
  { id: 58, book_name: "Hebreus", book_abbrev: "hb", total_chapters: 13, testament: "Novo" },
  { id: 59, book_name: "Tiago", book_abbrev: "tg", total_chapters: 5, testament: "Novo" },
  { id: 60, book_name: "1 Pedro", book_abbrev: "1pe", total_chapters: 5, testament: "Novo" },
  { id: 61, book_name: "2 Pedro", book_abbrev: "2pe", total_chapters: 3, testament: "Novo" },
  { id: 62, book_name: "1 João", book_abbrev: "1jo", total_chapters: 5, testament: "Novo" },
  { id: 63, book_name: "2 João", book_abbrev: "2jo", total_chapters: 1, testament: "Novo" },
  { id: 64, book_name: "3 João", book_abbrev: "3jo", total_chapters: 1, testament: "Novo" },
  { id: 65, book_name: "Judas", book_abbrev: "jd", total_chapters: 1, testament: "Novo" },
  { id: 66, book_name: "Apocalipse", book_abbrev: "ap", total_chapters: 22, testament: "Novo" }
];

import { createClient } from '@supabase/supabase-js';
import { RUD_UNIFORMES_DBV, RUD_UNIFORMES_AVT, RUD_EMBLEMAS_DBV, RUD_EMBLEMAS_AVT, RUD_CREDITS, getOfficialRudUniforms, getOfficialRudEmblems } from './rudService';
import { DISCONTINUED_SPECIALTIES, RETIRED_CATEGORY_NAME, isDiscontinuedSpecialty } from './discontinuedSpecialties';
import {
  isAppOnline,
  getOfflineDataset,
  saveOfflineDataset,
  getOfflineBibleChapter,
  saveOfflineBibleChapter,
  getOfflineBibleDictionary,
  saveOfflineBibleDictionary
} from './offlineService';
export { RUD_UNIFORMES_DBV, RUD_UNIFORMES_AVT, RUD_EMBLEMAS_DBV, RUD_EMBLEMAS_AVT, RUD_CREDITS, getOfficialRudUniforms, getOfficialRudEmblems };
export { DISCONTINUED_SPECIALTIES, RETIRED_CATEGORY_NAME, isDiscontinuedSpecialty };

export const QFPY_URL = 'https://qfpyjavbncijowjvznkg.supabase.co';
export const QFPY_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmcHlqYXZibmNpam93anZ6bmtnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4NDcxMDUsImV4cCI6MjA3NDQyMzEwNX0.adxRCkobV-m_XUHp1KBXmg67VXkR-HL4QKFVtgQOmYc';

export const DEMB_URL = QFPY_URL;
export const DEMB_KEY = QFPY_KEY;

const DEFAULT_URL = QFPY_URL;
const DEFAULT_KEY = QFPY_KEY;

// Fetch resiliente para todos os clientes Supabase:
// Impede que falhas de rede transitórias ou de sessão disparem TypeError: Failed to fetch e console.error no GoTrue
export const safeSupabaseFetch: typeof fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
  let targetUrl = typeof input === 'string'
    ? input
    : input instanceof URL
    ? input.toString()
    : (input as Request)?.url || '';

  if (targetUrl.includes('dembhtmryutggifbpuka.supabase.co')) {
    targetUrl = targetUrl.replace('https://dembhtmryutggifbpuka.supabase.co', QFPY_URL);
  }

  try {
    return await fetch(targetUrl || input, init);
  } catch {
    // Tenta fallback via proxy local caso seja requisição para o projeto principal
    if (typeof window !== 'undefined' && targetUrl.startsWith(QFPY_URL)) {
      try {
        const proxyPath = targetUrl.replace(QFPY_URL, '/supabase-proxy');
        return await fetch(proxyPath, init);
      } catch {}
    }

    return new Response(
      JSON.stringify({
        message: 'Network request unavailable',
        error: 'network_unavailable',
        user: null,
        session: null
      }),
      {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};

const envMeta = (typeof import.meta !== 'undefined' && (import.meta as any).env) ? (import.meta as any).env : {};
const supabaseKey = envMeta.VITE_SUPABASE_ANON_KEY || DEFAULT_KEY;

function resolveAlignedSupabaseUrl(rawUrl: string | undefined, key: string): string {
  try {
    if (key && key.split('.').length === 3) {
      const payloadB64 = key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const jsonStr = typeof atob === 'function' ? atob(payloadB64) : Buffer.from(payloadB64, 'base64').toString('utf8');
      const payload = JSON.parse(jsonStr);
      if (payload && payload.ref && typeof payload.ref === 'string') {
        return `https://${payload.ref}.supabase.co`;
      }
    }
  } catch {}
  if (rawUrl && rawUrl.startsWith('http')) return rawUrl;
  if (rawUrl && /^[a-z0-9]{15,30}$/i.test(rawUrl.trim())) {
    return `https://${rawUrl.trim()}.supabase.co`;
  }
  return DEFAULT_URL;
}

const supabaseUrl = resolveAlignedSupabaseUrl(envMeta.VITE_SUPABASE_URL, supabaseKey);

const safeSupabaseStorage = {
  getItem: (key: string): string | null => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return null;
      const val = window.localStorage.getItem(key);
      if (val && key.includes('auth-token')) {
        try {
          const parsed = JSON.parse(val);
          // Se o token for malformado (não tiver 3 partes JWT), limpa para não bloquear as consultas anônimas
          if (parsed && parsed.access_token && typeof parsed.access_token === 'string') {
            if (parsed.access_token.split('.').length !== 3) {
              window.localStorage.removeItem(key);
              return null;
            }
          }
        } catch {
          window.localStorage.removeItem(key);
          return null;
        }
      }
      return val;
    } catch {
      return null;
    }
  },
  setItem: (key: string, value: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch {}
  },
  removeItem: (key: string): void => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {}
  }
};

export const supabaseQfpy = createClient(QFPY_URL, QFPY_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
    storage: safeSupabaseStorage
  },
  global: {
    fetch: safeSupabaseFetch
  }
});

export const supabaseDemb = supabaseQfpy;

let _activeAuthProject: 'qfpy' | 'demb' = ((): 'qfpy' | 'demb' => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem('sb-dembhtmryutggifbpuka-auth-token');
      window.localStorage.setItem('dbv_active_supabase_project', 'qfpy');
    }
  } catch {}
  return 'qfpy';
})();

export function setActiveSupabaseProject(_proj: 'qfpy' | 'demb') {
  _activeAuthProject = 'qfpy';
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('dbv_active_supabase_project', 'qfpy');
    }
  } catch {}
}

export function getActiveSupabaseClient() {
  return supabaseQfpy;
}

export const supabase = supabaseQfpy;

export async function getSafeAuthUser(): Promise<any | null> {
  try {
    const { data: sessionData } = await supabaseQfpy.auth.getSession();
    if (sessionData?.session?.user) {
      return sessionData.session.user;
    }
  } catch {}

  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const tokenRaw = window.localStorage.getItem('sb-qfpyjavbncijowjvznkg-auth-token');
      if (!tokenRaw) return null;
      const parsed = JSON.parse(tokenRaw);
      if (parsed?.user?.id) return parsed.user;
    }
  } catch {}

  try {
    const { data, error } = await supabaseQfpy.auth.getUser();
    if (!error && data?.user) return data.user;
  } catch {}

  return null;
}

export async function authenticateUserMultiProject(email: string, rawPassword: string): Promise<{
  user: any | null;
  profile: any | null;
  error: any | null;
}> {
  const cleanEmail = email.trim().toLowerCase();
  const trimmedPassword = rawPassword.trim();
  const candidates = Array.from(new Set([
    rawPassword,
    trimmedPassword,
    trimmedPassword.length > 1 && /^[A-Z]/.test(trimmedPassword)
      ? trimmedPassword.charAt(0).toLowerCase() + trimmedPassword.slice(1)
      : rawPassword,
    trimmedPassword.length > 1 && /^[a-z]/.test(trimmedPassword)
      ? trimmedPassword.charAt(0).toUpperCase() + trimmedPassword.slice(1)
      : rawPassword,
  ])).filter(Boolean);

  let lastError: any = null;
  let emailUnconfirmedPassword: string | null = null;

  for (const pwd of candidates) {
    // 1. Tenta no banco principal (qfpyjavbncijowjvznkg) e no banco secundário (dembhtmryutggifbpuka) simultaneamente
    const [resQfpy, resDemb] = await Promise.all([
      supabaseQfpy.auth.signInWithPassword({ email: cleanEmail, password: pwd }).catch(e => ({ data: { user: null, session: null }, error: e })),
      supabaseDemb.auth.signInWithPassword({ email: cleanEmail, password: pwd }).catch(e => ({ data: { user: null, session: null }, error: e }))
    ]);

    if (!resQfpy.error && resQfpy.data?.user) {
      setActiveSupabaseProject('qfpy');
      let profile: any = null;
      try {
        const { data: p1 } = await supabaseQfpy.from('Usuarios').select('*').eq('user_id', resQfpy.data.user.id).maybeSingle();
        profile = p1;
        if (!profile && !resDemb.error && resDemb.data?.user) {
          const { data: p2 } = await supabaseDemb.from('Usuarios').select('*').eq('user_id', resDemb.data.user.id).maybeSingle();
          if (p2) profile = p2;
        }
      } catch {}
      return { user: resQfpy.data.user, profile, error: null };
    }

    if (!resDemb.error && resDemb.data?.user) {
      setActiveSupabaseProject('demb');
      let profile: any = null;
      try {
        const { data: p2 } = await supabaseDemb.from('Usuarios').select('*').eq('user_id', resDemb.data.user.id).maybeSingle();
        profile = p2;
      } catch {}
      return { user: resDemb.data.user, profile, error: null };
    }

    const dembMsg = (resDemb.error?.message || '').toLowerCase();
    const qfpyMsg = (resQfpy.error?.message || '').toLowerCase();
    if (dembMsg.includes('email not confirmed') || qfpyMsg.includes('email not confirmed')) {
      emailUnconfirmedPassword = pwd;
    }

    lastError = resQfpy.error || resDemb.error;
  }

  // Se a conta foi criada na instância demb (onde mailer_autoconfirm era false) com esta senha exata,
  // ativa automaticamente no banco principal qfpy (onde mailer_autoconfirm é true)
  if (emailUnconfirmedPassword) {
    try {
      const signUpQfpy = await supabaseQfpy.auth.signUp({
        email: cleanEmail,
        password: emailUnconfirmedPassword
      });
      if (!signUpQfpy.error && signUpQfpy.data?.user) {
        setActiveSupabaseProject('qfpy');
        const { data: profile } = await supabaseQfpy.from('Usuarios').select('*').eq('user_id', signUpQfpy.data.user.id).maybeSingle();
        return { user: signUpQfpy.data.user, profile: profile || null, error: null };
      }
    } catch {}
  }

  return { user: null, profile: null, error: lastError };
}

export async function resetPasswordMultiProject(email: string, redirectTo: string): Promise<{ error: any | null }> {
  const cleanEmail = email.trim().toLowerCase();
  const [r1, r2] = await Promise.all([
    supabaseQfpy.auth.resetPasswordForEmail(cleanEmail, { redirectTo }).catch(e => ({ error: e })),
    supabaseDemb.auth.resetPasswordForEmail(cleanEmail, { redirectTo }).catch(e => ({ error: e }))
  ]);
  if (!r1.error || !r2.error) {
    return { error: null };
  }
  return { error: r1.error || r2.error };
}

let _isSupabaseRestricted = false;
let _restrictionMessage = '';

export function notifySupabaseError(error: any) {
  if (!error) return;
  const msg = typeof error === 'string' ? error : (error.message || '');
  const code = error.code || (error.status ? String(error.status) : '');
  
  if (
    code === '402' ||
    msg.includes('exceed_cached_egress_quota') ||
    msg.includes('restricted') ||
    msg.includes('remove spend caps')
  ) {
    _isSupabaseRestricted = true;
    _restrictionMessage = msg || 'O projeto do Supabase atingiu o limite de tráfego de dados (egress quota) e está temporariamente restrito.';
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('supabase_restricted', { 
        detail: { 
          message: _restrictionMessage,
          code: code || '402',
          isRestricted: true 
        } 
      }));
    }
  }
}

export function getSupabaseStatus() {
  return {
    isRestricted: _isSupabaseRestricted,
    message: _restrictionMessage
  };
}

export async function checkSupabaseHealth(): Promise<{ ok: boolean; message?: string }> {
  try {
    const { error } = await supabase.from('Cultura').select('id').limit(1);
    if (error) {
      notifySupabaseError(error);
      return { ok: false, message: error.message };
    }
    _isSupabaseRestricted = false;
    return { ok: true };
  } catch (err: any) {
    notifySupabaseError(err);
    return { ok: false, message: err?.message || 'Erro de conexão' };
  }
}

export async function fetchVideos(club: ClubType): Promise<Video[]> {
  const cacheKey = `dbv_cached_videos_${club}`;
  if (!isAppOnline()) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return [];
  }
  try {
    const { data, error } = await supabase
      .from('Videos')
      .select('*')
      .eq('club', club)
      .order('id', { ascending: true });
    if (error || !data) {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch {}
      return [];
    }
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    return data || [];
  } catch {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return [];
  }
}

const DEFAULT_ATIVIDADES_JOGOS_DBV: Video[] = [
  {
    id: 1,
    created_at: '2026-01-01T15:30:43.732932+00:00',
    titulo: '7 GINCANAS PARA SEU CLUBE!',
    canal: 'DBV Mania',
    duracao: '6:24',
    visualizacoes: '62 mil visualizações',
    link: 'https://www.youtube.com/watch?v=MmrJwyUIuOg',
    categoria_id: -1,
    club: ClubType.PATHFINDER
  },
  {
    id: 2,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'GINCANAS PARA O CLUBE DE DESBRAVADORES | PARTE 2',
    canal: 'DBV Mania',
    duracao: '5:43',
    visualizacoes: '133 mil visualizações',
    link: 'https://www.youtube.com/watch?v=76FfCSYRrDU',
    categoria_id: -1,
    club: ClubType.PATHFINDER
  },
  {
    id: 3,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'GINCANAS PARA DESBRAVADORES | PARTE 3',
    canal: 'DBV Mania',
    duracao: '8:45',
    visualizacoes: '13 mil visualizações',
    link: 'https://www.youtube.com/watch?v=-eT0QFidJU0',
    categoria_id: -1,
    club: ClubType.PATHFINDER
  },
  {
    id: 4,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: '3 GINCANAS SUPER DIVERTIDAS PARA DESBRAVADORES!',
    canal: 'DBV Mania',
    duracao: '6:01',
    visualizacoes: '12,8 mil visualizações',
    link: 'https://www.youtube.com/watch?v=H0Y4ZtWKCBo',
    categoria_id: -1,
    club: ClubType.PATHFINDER
  },
  {
    id: 5,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'GINCANAS FÁCEIS PARA DESBRAVADORES | PARTE 4',
    canal: 'DBV Mania',
    duracao: '5:18',
    visualizacoes: '9,8 mil visualizações',
    link: 'https://www.youtube.com/watch?v=SD8lXlZScpM',
    categoria_id: -1,
    club: ClubType.PATHFINDER
  },
  {
    id: 6,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: '3 Melhores Brincadeiras para Fazer com a sua Unidade',
    canal: 'Hey Dbv',
    duracao: '2:50',
    visualizacoes: '6,3 mil visualizações',
    link: 'https://www.youtube.com/watch?v=bYa1HFbt2l4',
    categoria_id: -1,
    club: ClubType.PATHFINDER
  }
];

const DEFAULT_CERIMONIAS_DBV: Video[] = [
  {
    id: 1,
    created_at: '2026-01-01T15:31:31.691104+00:00',
    titulo: 'Cerimônias no clube de Desbravadores',
    canal: 'MDA Tube',
    duracao: '54:18',
    visualizacoes: '76 visualizações',
    link: 'https://www.youtube.com/watch?v=FvKnOqhAMBQ',
    categoria_id: -2,
    club: ClubType.PATHFINDER
  },
  {
    id: 2,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'Cerimônia de Admissão de Lenço - Conquistadores da Alvorada',
    canal: 'Lucas Baliza',
    duracao: '27:08',
    visualizacoes: '43,4 mil visualizações',
    link: 'https://www.youtube.com/watch?v=eu3YXvRJYVk',
    categoria_id: -2,
    club: ClubType.PATHFINDER
  },
  {
    id: 3,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'Cerimônia de Admissão em Lenço - Clube de Desbravadores Plus Ultra (IASD)',
    canal: 'Igreja Adventista Central de Marília',
    duracao: '1:27:31',
    visualizacoes: '569 visualizações',
    link: 'https://www.youtube.com/watch?v=I8iO3LQ_3Dk',
    categoria_id: -2,
    club: ClubType.PATHFINDER
  },
  {
    id: 4,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'Investidura de Lenço Desbravadores - Cerimônia de Admissão em Lenço',
    canal: 'Emily e Sophia Oliveira',
    duracao: '21:38',
    visualizacoes: '609 visualizações',
    link: 'https://www.youtube.com/watch?v=fU1D-NG5nBc',
    categoria_id: -2,
    club: ClubType.PATHFINDER
  }
];

const DEFAULT_VIDEOS_DBV: Video[] = [
  {
    id: 1,
    created_at: '2026-01-01T15:32:25.822405+00:00',
    titulo: 'Especialidade - coração e circulação',
    canal: 'Papo Desbravador',
    duracao: '17:50',
    visualizacoes: '483 visualizações',
    link: 'https://www.youtube.com/watch?v=cDdVR5HG-d0&list=PLn840JJkbqo6zT9wDI5SQFIlLoMnsAi48&index=30',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  },
  {
    id: 2,
    created_at: '2026-01-01T15:32:55.428928+00:00',
    titulo: 'Especialidade - Ornamentação de flores',
    canal: 'Papo Desbravador',
    duracao: '11:20',
    visualizacoes: '243 visualizações',
    link: 'https://www.youtube.com/watch?v=jXn3gcHKUC0&list=PLn840JJkbqo6zT9wDI5SQFIlLoMnsAi48&index=25',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  },
  {
    id: 3,
    created_at: '2026-01-01T15:33:24.839574+00:00',
    titulo: 'Especialidade - Cultura indígena',
    canal: 'Papo Desbravador',
    duracao: '11:50',
    visualizacoes: '280 visualizações',
    link: 'https://www.youtube.com/watch?v=pz3XrB4Xu_k&list=PLn840JJkbqo6zT9wDI5SQFIlLoMnsAi48&index=29',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  },
  {
    id: 4,
    created_at: '2026-01-01T15:33:55.805431+00:00',
    titulo: 'Especialidade - Araras, papagaios e periquitos',
    canal: 'Papo Desbravador',
    duracao: '11:23',
    visualizacoes: '734 visualizações',
    link: 'https://www.youtube.com/watch?v=njgE7vpJ8yQ&list=PLn840JJkbqo6zT9wDI5SQFIlLoMnsAi48&index=14',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  },
  {
    id: 5,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'Especialidade - Temperança',
    canal: 'Papo Desbravador',
    duracao: '20:03',
    visualizacoes: '6 mil visualizações',
    link: 'https://www.youtube.com/watch?v=aSG24CWTfus',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  },
  {
    id: 6,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'Especialidade de Cactos - Desbravadores',
    canal: 'Canal Desbravando',
    duracao: '15:34',
    visualizacoes: '5,3 mil visualizações',
    link: 'https://www.youtube.com/watch?v=Nrv1FG2kIM8',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  },
  {
    id: 7,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'Especialidade de Sábado - Clube de Desbravadores',
    canal: 'Hora do Clube',
    duracao: '16:16',
    visualizacoes: '1,9 mil visualizações',
    link: 'https://www.youtube.com/watch?v=_q574vzhAqc',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  },
  {
    id: 8,
    created_at: '2026-10-05T12:40:00.000Z',
    titulo: 'Dicas e Funções para Instrutor de Especialidades de Desbravadores',
    canal: 'Hora do Clube',
    duracao: '9:46',
    visualizacoes: '1,4 mil visualizações',
    link: 'https://www.youtube.com/watch?v=svtzmYfRDv4',
    categoria_id: -3,
    club: ClubType.PATHFINDER
  }
];

function mergeWithDefaults(dbVideos: Video[], defaultVideos: Video[]): Video[] {
  const extractVidId = (url: string) => {
    const m = (url || '').match(/(?:v=|youtu\.be\/)([^"&?\/\s]{11})/);
    return m ? m[1] : url;
  };
  const seen = new Set(dbVideos.map(v => extractVidId(v.link)));
  const extras = defaultVideos.filter(d => !seen.has(extractVidId(d.link)));
  return [...dbVideos, ...extras];
}

export async function fetchAtividadesJogosDBV(): Promise<Video[]> {
  try {
    const { data, error } = await supabase.from('AtividadesJogosDBV').select('*').order('id', { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_ATIVIDADES_JOGOS_DBV;
    const mapped = data.map(v => ({
      id: v.id,
      created_at: v.created_at,
      titulo: v.Titulo || '',
      canal: v.Canal || '',
      duracao: v.Minutos || '',
      visualizacoes: v.Visualizacao || '0',
      link: v.Link || '',
      categoria_id: -1, // Virtual ID
      club: ClubType.PATHFINDER
    }));
    return mergeWithDefaults(mapped, DEFAULT_ATIVIDADES_JOGOS_DBV);
  } catch {
    return DEFAULT_ATIVIDADES_JOGOS_DBV;
  }
}

export async function fetchCerimoniasDBV(): Promise<Video[]> {
  try {
    const { data, error } = await supabase.from('CerimoniasDBV').select('*').order('id', { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_CERIMONIAS_DBV;
    const mapped = data.map(v => ({
      id: v.id,
      created_at: v.created_at,
      titulo: v.Titulo || '',
      canal: v.Canal || '',
      duracao: v.Minutos || '',
      visualizacoes: v.Visualizacao || '0',
      link: v.Link || '',
      categoria_id: -2, // Virtual ID
      club: ClubType.PATHFINDER
    }));
    return mergeWithDefaults(mapped, DEFAULT_CERIMONIAS_DBV);
  } catch {
    return DEFAULT_CERIMONIAS_DBV;
  }
}

export async function fetchVideosDBV(): Promise<Video[]> {
  try {
    const { data, error } = await supabase.from('VideosDBV').select('*').order('id', { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_VIDEOS_DBV;
    const mapped = data.map(v => ({
      id: v.id,
      created_at: v.created_at,
      titulo: v.Titulo || '',
      canal: v.Canal || '',
      duracao: v.Minutos || '',
      visualizacoes: v.Visualizacao || '0',
      link: v.Link || '',
      categoria_id: -3, // Virtual ID
      club: ClubType.PATHFINDER
    }));
    return mergeWithDefaults(mapped, DEFAULT_VIDEOS_DBV);
  } catch {
    return DEFAULT_VIDEOS_DBV;
  }
}

const DEFAULT_ATIVIDADES_JOGOS_AVT: Video[] = [
  {
    id: 101,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Clube de Aventureiros - O melhor jeito de ser criança (IASD)',
    canal: 'Adventistas Brasil',
    duracao: '2:34',
    visualizacoes: '238 mil visualizações',
    link: 'https://www.youtube.com/watch?v=cGTOP7pCxCw',
    categoria_id: -1,
    club: ClubType.ADVENTURER
  },
  {
    id: 102,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Atividade Recreativa #1 - Clube de Aventureiros',
    canal: 'Sou Aventureiro',
    duracao: '0:12',
    visualizacoes: '28,6 mil visualizações',
    link: 'https://www.youtube.com/watch?v=pNUPcgT_PR0',
    categoria_id: -1,
    club: ClubType.ADVENTURER
  },
  {
    id: 103,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Ensinando a Lei dos Aventureiros de Forma Dinâmica',
    canal: 'Clube de Aventureiros - 5ª Região ABC',
    duracao: '1:48',
    visualizacoes: '955 visualizações',
    link: 'https://www.youtube.com/watch?v=4NNCqoo9pb8',
    categoria_id: -1,
    club: ClubType.ADVENTURER
  },
  {
    id: 104,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Início das Atividades - Clube de Aventureiros (IASD)',
    canal: 'Adventistas Aracruz',
    duracao: '1:48',
    visualizacoes: '775 visualizações',
    link: 'https://www.youtube.com/watch?v=pQBRvn-uLo8',
    categoria_id: -1,
    club: ClubType.ADVENTURER
  }
];

const DEFAULT_CERIMONIAS_AVT: Video[] = [
  {
    id: 201,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Cerimônia de Admissão em Lenço - Aventureiros (ANRA / IASD)',
    canal: 'Coordenação Rondoniense de Aventureiros - ANRA',
    duracao: '4:08',
    visualizacoes: '8 mil visualizações',
    link: 'https://www.youtube.com/watch?v=QTkQe--4okA',
    categoria_id: -2,
    club: ClubType.ADVENTURER
  },
  {
    id: 202,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Entrada de Investidura - Clube de Aventureiros',
    canal: 'Juliana Rodrigues Da Silva',
    duracao: '2:07',
    visualizacoes: '62,5 mil visualizações',
    link: 'https://www.youtube.com/watch?v=3ldHu8oqeno',
    categoria_id: -2,
    club: ClubType.ADVENTURER
  },
  {
    id: 203,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Cerimônia de Admissão em Lenço Aventureiros (IASD)',
    canal: 'Adventistas Londrina',
    duracao: '54:01',
    visualizacoes: '3,6 mil visualizações',
    link: 'https://www.youtube.com/watch?v=pFdJoiV9gHI',
    categoria_id: -2,
    club: ClubType.ADVENTURER
  },
  {
    id: 204,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Entrada da Cerimônia de Admissão em Lenço - Clube de Aventureiros',
    canal: 'Renata Nogueira',
    duracao: '2:46',
    visualizacoes: '3,7 mil visualizações',
    link: 'https://www.youtube.com/watch?v=KaQ_n2psahU',
    categoria_id: -2,
    club: ClubType.ADVENTURER
  }
];

const DEFAULT_VIDEOS_AVT: Video[] = [
  {
    id: 301,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Especialidade Tabernáculo - Clube de Aventureiros',
    canal: 'Hora do Clube',
    duracao: '15:18',
    visualizacoes: '3,4 mil visualizações',
    link: 'https://www.youtube.com/watch?v=IUckbcEJh5c',
    categoria_id: -3,
    club: ClubType.ADVENTURER
  },
  {
    id: 302,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Especialidade de Cortesia - Clube de Aventureiros',
    canal: 'Hora do Clube',
    duracao: '16:41',
    visualizacoes: '6,2 mil visualizações',
    link: 'https://www.youtube.com/watch?v=rS3lhULl8PE',
    categoria_id: -3,
    club: ClubType.ADVENTURER
  },
  {
    id: 303,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Especialidade Arte com Sombras - Clube de Aventureiros',
    canal: 'Hora do Clube',
    duracao: '9:30',
    visualizacoes: '4,1 mil visualizações',
    link: 'https://www.youtube.com/watch?v=GwM2U8NynGY',
    categoria_id: -3,
    club: ClubType.ADVENTURER
  },
  {
    id: 304,
    created_at: '2026-10-05T12:30:00.000Z',
    titulo: 'Especialidade de Flores - Clube de Aventureiros',
    canal: 'Hora do Clube',
    duracao: '18:42',
    visualizacoes: '7,4 mil visualizações',
    link: 'https://www.youtube.com/watch?v=w4AMtAQB5mY',
    categoria_id: -3,
    club: ClubType.ADVENTURER
  }
];

export async function fetchAtividadesJogosAVT(): Promise<Video[]> {
  return DEFAULT_ATIVIDADES_JOGOS_AVT;
}

export async function fetchCerimoniasAVT(): Promise<Video[]> {
  return DEFAULT_CERIMONIAS_AVT;
}

export async function fetchVideosAVT(): Promise<Video[]> {
  return DEFAULT_VIDEOS_AVT;
}

export async function fetchVideoCategories(club: ClubType): Promise<VideoCategory[]> {
  const cacheKey = `dbv_cached_video_cats_${club}`;
  if (!isAppOnline()) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return [];
  }
  try {
    const { data, error } = await supabase
      .from('VideoCategories')
      .select('*')
      .eq('club', club)
      .order('id', { ascending: true });
    if (error || !data) {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch {}
      return [];
    }
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    return data || [];
  } catch {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return [];
  }
}

export async function createVideo(video: Omit<Video, 'id' | 'created_at'>) {
  try {
    const { data, error } = await supabase.from('Videos').insert([video]).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function updateVideo(video: Partial<Video> & { id: number }) {
  try {
    const { data, error } = await supabase.from('Videos').update(video).eq('id', video.id).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function deleteVideo(id: number) {
  try {
    const { error } = await supabase.from('Videos').delete().eq('id', id);
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

export async function createVideoCategory(category: Omit<VideoCategory, 'id'>) {
  try {
    const { data, error } = await supabase.from('VideoCategories').insert([category]).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function updateVideoCategory(category: Partial<VideoCategory> & { id: number }) {
  try {
    const { data, error } = await supabase.from('VideoCategories').update(category).eq('id', category.id).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function deleteVideoCategory(id: number) {
  try {
    const { error } = await supabase.from('VideoCategories').delete().eq('id', id);
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

export async function fetchTableWithFallback(
  tableName: string,
  orderField: string = 'id',
  filterParam?: string
): Promise<any[]> {
  if (!isAppOnline()) {
    return [];
  }

  // 1. Supabase SDK
  try {
    let query = supabase.from(tableName).select('*');
    if (filterParam) {
      const [key, val] = filterParam.split('=');
      if (key && val) query = query.eq(key, decodeURIComponent(val));
    }
    const { data, error } = await query.order(orderField, { ascending: true });
    if (!error && data && Array.isArray(data) && data.length > 0) {
      return data;
    }
    if (error) {
      console.warn(`[Supabase SDK] Erro ao consultar ${tableName}:`, error);
      if (error.code === 'PGRST301' || (error as any).status === 401 || error.message?.includes('JWT')) {
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            Object.keys(window.localStorage).forEach(k => {
              if (k.startsWith('sb-') && k.endsWith('-auth-token')) window.localStorage.removeItem(k);
            });
          }
        } catch {}
      }
    }
  } catch (err) {
    console.warn(`[Supabase SDK] Exceção em ${tableName}:`, err);
  }

  // 2. Direct REST to Supabase API
  try {
    let restUrl = `${DEFAULT_URL}/rest/v1/${tableName}?select=*&order=${orderField}.asc`;
    if (filterParam) {
      restUrl += `&${filterParam}`;
    }
    const res = await fetch(restUrl, {
      headers: {
        'apikey': DEFAULT_KEY,
        'authorization': `Bearer ${DEFAULT_KEY}`
      }
    });
    if (res.ok) {
      const restData = await res.json();
      if (Array.isArray(restData) && restData.length > 0) {
        return restData;
      }
    }
  } catch (errRest) {
    console.warn(`[REST Direct] Erro em ${tableName}:`, errRest);
  }

  // 3. Same-origin proxy (fallback para dev)
  try {
    let proxyUrl = `/supabase-proxy/rest/v1/${tableName}?select=*&order=${orderField}.asc`;
    if (filterParam) {
      proxyUrl += `&${filterParam}`;
    }
    const res = await fetch(proxyUrl, {
      headers: {
        'apikey': DEFAULT_KEY,
        'authorization': `Bearer ${DEFAULT_KEY}`
      }
    });
    if (res.ok) {
      const pData = await res.json();
      if (Array.isArray(pData) && pData.length > 0) {
        return pData;
      }
    }
  } catch {}

  return [];
}

export async function fetchLivrosClasses(): Promise<LivroClasse[]> {
  const cacheKey = 'dbv_cached_livros_classes';
  const data = await fetchTableWithFallback('LivroDasClasses', 'id');
  if (data.length > 0) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('livros_classes', data).catch(() => {});
    return data;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<LivroClasse[]>('livros_classes')) || [];
}

export async function fetchLivrosAno(): Promise<LivroAno[]> {
  const cacheKey = 'dbv_cached_livros_ano';
  const data = await fetchTableWithFallback('LivrosDoAno', 'id');
  if (data.length > 0) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('livros_ano', data).catch(() => {});
    return data;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<LivroAno[]>('livros_ano')) || [];
}

export async function fetchOutrosLivros(): Promise<OutroLivro[]> {
  const cacheKey = 'dbv_cached_outros_livros';
  const data = await fetchTableWithFallback('OutrosLivros', 'id');
  if (data.length > 0) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('outros_livros', data).catch(() => {});
    return data;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<OutroLivro[]>('outros_livros')) || [];
}

export async function fetchManuaisDBV(): Promise<ManualDBV[]> {
  const cacheKey = 'dbv_cached_manuais_dbv';
  const data = await fetchTableWithFallback('ManuaisDBV', 'id');
  if (data.length > 0) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('manuais_dbv', data).catch(() => {});
    return data;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<ManualDBV[]>('manuais_dbv')) || [];
}

export async function fetchCampingDBV(): Promise<CampingDBV[]> {
  const cacheKey = 'dbv_cached_camping_dbv';
  const data = await fetchTableWithFallback('CampingDBV', 'id');
  if (data.length > 0) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('camping_dbv', data).catch(() => {});
    return data;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<CampingDBV[]>('camping_dbv')) || [];
}

export const DEFAULT_FORMULARIOS: Formulario[] = [
  // =========================================================================
  // 1. FICHAS DE ATIVIDADES (CADERNOS DE ATIVIDADES, CONTROLE E PLANEJAMENTO - DSA)
  // =========================================================================
  {
    id: 1,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Classe de Amigo (10 Anos • DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1-kWseNE44aLiWUjHrxhdYAbf3Q-wzYeh/view',
    descricao: 'Caderno Oficial de Atividades • Amigo e Amigo da Natureza (Ministério de Desbravadores DSA)',
    icone: 'DBV'
  },
  {
    id: 2,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Classe de Companheiro (11 Anos • DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/189OaiN30s1lSLX94KEUlc-k76x_SGMjh/view',
    descricao: 'Caderno Oficial de Atividades • Companheiro e Companheiro de Excursionismo (DSA)',
    icone: 'DBV'
  },
  {
    id: 3,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Classe de Pesquisador (12 Anos • DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1RkaEBL0BN1K0PABLg_4cC3N3sVLKwYvg/view',
    descricao: 'Caderno Oficial de Atividades • Pesquisador e Pesquisador de Campo e Bosque (DSA)',
    icone: 'DBV'
  },
  {
    id: 4,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Classe de Pioneiro (13 Anos • DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1eE8hfSfm6A1upwt5e8AMz9f7lubMcrdt/view',
    descricao: 'Caderno Oficial de Atividades • Pioneiro e Pioneiro de Novas Fronteiras (DSA)',
    icone: 'DBV'
  },
  {
    id: 5,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Classe de Excursionista (14 Anos • DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1OthPBySf5C_xNmiB9U8g94fl1EGjxFfa/view',
    descricao: 'Caderno Oficial de Atividades • Excursionista e Excursionista na Mata (DSA)',
    icone: 'DBV'
  },
  {
    id: 6,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Classe de Guia (15 Anos • DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1pEBX-uB3WflwqstFYufDfm-b7MFf2-Dz/view',
    descricao: 'Caderno Oficial de Atividades • Guia e Guia de Exploração (DSA)',
    icone: 'DBV'
  },
  {
    id: 7,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Classes Agrupadas Completo (DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1QEceSyWA9SKFaQ6uXebUPH3z7deMM4bU/view',
    descricao: 'Caderno Oficial Integrado das Classes Regulares e Avançadas • 314 Páginas (DSA)',
    icone: 'DBV'
  },
  {
    id: 8,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Guia do Aspirante — Caderno de Atividades para Líder (DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1IpfUtmDqBtnCT4BaPr5xfzVjMR7mGIJ8/view',
    descricao: 'Caderno Oficial de Requisitos e Registro da Classe de Líder de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 9,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Fichas de Controle do Instrutor — Classes Amigo a Guia (DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1-qYUV6GM_kNjnKtjUJb6V3XB_MqvnMSO/view',
    descricao: 'Guia Oficial "Como Trabalhar com as Classes Regulares e Avançadas" e Controle de Requisitos (DSA)',
    icone: 'DBV'
  },
  {
    id: 10,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Abelhinhas Laboriosas (6 Anos • Aventureiros DSA)',
    categoria: 'fichas',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2021/05/caderno-de-atividades-abelhinhas-laboriosas.pdf',
    descricao: 'Caderno Oficial de Atividades • Classe de Abelhinhas Laboriosas (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 11,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Luminares (7 Anos • Aventureiros DSA)',
    categoria: 'fichas',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2021/05/caderno-de-atividades-luminares.pdf',
    descricao: 'Caderno Oficial de Atividades • Classe de Luminares (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 12,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Edificadores (8 Anos • Aventureiros DSA)',
    categoria: 'fichas',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2021/05/caderno-de-atvididades-edificadores.pdf',
    descricao: 'Caderno Oficial de Atividades • Classe de Edificadores (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 13,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno de Atividades — Mãos Ajudadoras (9 Anos • Aventureiros DSA)',
    categoria: 'fichas',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2021/05/caderno-de-atividades-maos-ajudadoras.pdf',
    descricao: 'Caderno Oficial de Atividades • Classe de Mãos Ajudadoras (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },

  // =========================================================================
  // 2. FORMULÁRIOS (SECRETARIA, INSCRIÇÃO, SAÚDE, AUTORIZAÇÕES E UNIDADE - DSA)
  // =========================================================================
  {
    id: 14,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Inscrição / Cadastro de Desbravador (DSA)',
    categoria: 'forms',
    link: 'https://arquivosadventistas.org/arquivos/DESBRAVADORES/fichas/Ficha%20de%20Cadastro%20de%20Desbravador%20OFICIAL%20EM%20BRANCO-1.pdf',
    descricao: 'Formulário Oficial de Matrícula Individual para Secretaria do Clube de Desbravadores (DSA / SGC)',
    icone: 'DBV'
  },
  {
    id: 15,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Médica e de Saúde Oficial — Clube de Aventureiros (DSA)',
    categoria: 'forms',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2025/06/ficha-medica.pdf',
    descricao: 'Histórico Médico, Alergias, Vacinas, Restrições, Tipo Sanguíneo e Contato de Emergência — Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 16,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Inscrição da Diretoria — Clube de Aventureiros (+16 Anos • DSA)',
    categoria: 'forms',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2025/06/ficha-de-inscricao-diretoria.pdf',
    descricao: 'Formulário Oficial de Cadastro de Membros da Diretoria, Conselheiros e Instrutores de Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 17,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderno Completo de Formulários da Secretaria do Clube — Desbravadores (DSA)',
    categoria: 'forms',
    link: 'https://arquivosadventistas.org/arquivos/DESBRAVADORES/Secretaria_Modelo%20documentos%20diversos.pdf',
    descricao: 'Pacote Oficial: Registro Individual, Ficha Financeira, Livro Caixa, Atas, Ofícios e Relatórios de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 18,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Autorização dos Pais para Acampamento e Passeio — Desbravadores (ECA / DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1lmVGgPf6rahZP69yZjuw01dRzrVjnmD0/view',
    descricao: 'Termo Oficial de Autorização de Saída para Desbravadores em Acampamentos e Atividades Externas (DSA)',
    icone: 'DBV'
  },
  {
    id: 19,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Autorização para Viagens Interestaduais de Menores — Desbravadores (Camporis • DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1OvcnV7iu3ZxmEmXfoqmV1zcWCR44Ue4m/view',
    descricao: 'Modelo Oficial conforme o Estatuto da Criança e do Adolescente (ECA) para Viagens e Camporis de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 20,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Termo Oficial de Consentimento dos Pais e Uso de Imagem/Dados — Desbravadores (LGPD • IASD)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1r3W6NUcZI5VOfp5m3edw1-24pmiNgshD/view',
    descricao: 'Termo de Concessão de Consentimento e Proteção de Dados do Clube de Desbravadores (SGC / ACMS)',
    icone: 'DBV'
  },
  {
    id: 21,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Autorização e Avaliação para Cerimônia de Admissão em Lenço — Desbravadores (DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1zj90ikCL5k3yVYpvl9_nBP1c9wJGH3a_/view',
    descricao: 'Ficha Oficial de Verificação dos Requisitos do Cartão de Admissão em Lenço (Desbravadores DSA)',
    icone: 'DBV'
  },
  {
    id: 22,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderneta Oficial de Controle da Unidade — Cantinho da Unidade (Desbravadores DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/11Nm6yFbtqOndQEfovhAUnUJ8g5usH6_K/view',
    descricao: 'Ficha de Chamada, Pontuação Semanal, Patrimônio e Relatório do Capitão e Secretário (Desbravadores DSA)',
    icone: 'DBV'
  },
  {
    id: 23,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Inspeção de Uniforme — Clube de Desbravadores (RUD / DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1dk7Kh-Y57v8yPz9_oKM5c6zSHiM0ZrWy/view',
    descricao: 'Checklist Oficial de Avaliação do Uniforme de Gala e Uniforme de Atividades dos Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 24,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Regulamento Interno e Código de Disciplina — Clube de Desbravadores (DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1ZZc4OVCpC_PhTGgJc7YJ-uxOBxZ6quCK/view',
    descricao: 'Normas Oficiais de Conduta, Direitos, Deveres e Sistema de Mérito do Clube de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 25,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha de Inscrição e Autorização de Saída — Clube de Aventureiros (DSA)',
    categoria: 'forms',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2025/06/ficha-de-inscricao.pdf',
    descricao: 'Formulário Oficial de Matrícula Infantil e Rede Familiar (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },

  // =========================================================================
  // 3. CERTIFICADOS (INVESTIDURA DE CLASSES, ESPECIALIDADES, MESTRADOS E ANO BÍBLICO - DSA)
  // =========================================================================
  {
    id: 26,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado de Investidura de Classes (Desbravadores DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1A72o2_Z_Pzdk8cyhEOZV-Ys4Q8KtT3T1/view',
    descricao: 'Certificado para Cerimônia de Investidura das Classes Regulares e Avançadas (DSA)',
    icone: 'DBV'
  },
  {
    id: 27,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado de Especialidades (Desbravadores DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1iv2F0ToWCEWTYWAJse3JRf_LOXQAARR4/view',
    descricao: 'Certificado de Conclusão e Outorga de Especialidades (Ministério de Desbravadores DSA)',
    icone: 'DBV'
  },
  {
    id: 28,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado de Mestrado em Especialidades (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/109Ihh35_azZJSd1-GC41ygJ9CQaH8fPx/view',
    descricao: 'Certificado de Outorga de Insígnia de Mestrado (Ministério de Desbravadores DSA)',
    icone: 'DBV'
  },
  {
    id: 29,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado de Conclusão do Ano Bíblico Juvenil — Desbravadores (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1zbAFN0gmAaRak6paZe7mHrR9mheP2KBR/view',
    descricao: 'Certificado de Leitura Completa do Ano Bíblico Juvenil/Jovem para Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 30,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado — Classes Agrupadas Formato A4 (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1XJJrgHtA_VcTYPvGT0i-OMhtHCgRTfG7/view',
    descricao: 'Certificado para Investidura Integrada de Classes Agrupadas (DSA)',
    icone: 'DBV'
  },
  {
    id: 31,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe Amigo / Amigo da Natureza (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1aOQfT1GfVBvUUAOW9lNUQILSRUlHxNbW/view',
    descricao: 'Certificado Oficial de Investidura para a Classe de 10 Anos (DSA)',
    icone: 'DBV'
  },
  {
    id: 32,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe Companheiro (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1uZxwadTPYmf3bcr6zdMlyIBs_Ng4t5Qf/view',
    descricao: 'Certificado Oficial de Investidura para a Classe de 11 Anos (DSA)',
    icone: 'DBV'
  },
  {
    id: 33,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe Pesquisador (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1IR_d35Pzxgj60HhJeE_gYadQr_Q46l-P/view',
    descricao: 'Certificado Oficial de Investidura para a Classe de 12 Anos (DSA)',
    icone: 'DBV'
  },
  {
    id: 34,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe Pioneiro / Novas Fronteiras (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/160bQV6C9Z6ntbIPNTCYJag7bfIoZgHYQ/view',
    descricao: 'Certificado Oficial de Investidura para a Classe de 13 Anos (DSA)',
    icone: 'DBV'
  },
  {
    id: 35,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe Excursionista (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1OqpC8acxGMNuVqlvCHni-UIgfCn3_X_Y/view',
    descricao: 'Certificado Oficial de Investidura para a Classe de 14 Anos (DSA)',
    icone: 'DBV'
  },
  {
    id: 36,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe Guia (DSA)',
    categoria: 'certificados',
    link: 'https://drive.google.com/file/d/1RSfW_9232pkX5RI0WUp8fS_rUUYvGA1K/view',
    descricao: 'Certificado Oficial de Investidura para a Classe de 15 Anos (DSA)',
    icone: 'DBV'
  },
  {
    id: 37,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Pacote de Certificados Oficiais — Classes de Aventureiros (DSA)',
    categoria: 'certificados',
    link: 'https://arquivosadventistas.org/arquivos/Aventureiros/certificados%20aventureiros.pdf',
    descricao: 'Abelhinhas Laboriosas, Luminares, Edificadores e Mãos Ajudadoras (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 38,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado de Especialidades — Clube de Aventureiros (DSA)',
    categoria: 'certificados',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2023/03/certificado-especialidades-av.pdf',
    descricao: 'Certificado de Conclusão de Especialidades Infantis (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 53,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Guia do Aspirante — Caderno de Atividades para Líder de Aventureiros (DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1CE3P4AcDUUK2DIGVan7R3QWSkXI_m2gY/view',
    descricao: 'Caderno Oficial de Requisitos e Registro da Classe de Líder do Ministério de Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 54,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Fichas e Guia da Rede Familiar dos Aventureiros (RFA • Pais e Conselheiros DSA)',
    categoria: 'fichas',
    link: 'https://drive.google.com/file/d/1CE3P4AcDUUK2DIGVan7R3QWSkXI_m2gY/view',
    descricao: 'Atividades Práticas e Acompanhamento dos Pais e Responsáveis junto às Classes dos Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 55,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Avaliação e Requisitos para Cerimônia de Admissão em Lenço — Aventureiros (DSA)',
    categoria: 'forms',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2025/06/ficha-de-inscricao.pdf',
    descricao: 'Ficha Oficial de Verificação do Voto, Lei e História para Admissão em Lenço no Clube de Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 56,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Caderneta de Controle da Unidade e Rede Familiar — Cantinho dos Aventureiros (DSA)',
    categoria: 'forms',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2025/06/ficha-de-inscricao-diretoria.pdf',
    descricao: 'Ficha de Chamada, Presença dos Pais (RFA), Pontuação e Relatório do Conselheiro de Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 57,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe de Abelhinhas Laboriosas (6 Anos • Aventureiros DSA)',
    categoria: 'certificados',
    link: 'https://arquivosadventistas.org/arquivos/Aventureiros/certificados%20aventureiros.pdf',
    descricao: 'Certificado Oficial de Investidura para a Classe de Abelhinhas Laboriosas (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 58,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe de Luminares (7 Anos • Aventureiros DSA)',
    categoria: 'certificados',
    link: 'https://arquivosadventistas.org/arquivos/Aventureiros/certificados%20aventureiros.pdf',
    descricao: 'Certificado Oficial de Investidura para a Classe de Luminares (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 59,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe de Edificadores (8 Anos • Aventureiros DSA)',
    categoria: 'certificados',
    link: 'https://arquivosadventistas.org/arquivos/Aventureiros/certificados%20aventureiros.pdf',
    descricao: 'Certificado Oficial de Investidura para a Classe de Edificadores (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 60,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado Individual — Classe de Mãos Ajudadoras (9 Anos • Aventureiros DSA)',
    categoria: 'certificados',
    link: 'https://arquivosadventistas.org/arquivos/Aventureiros/certificados%20aventureiros.pdf',
    descricao: 'Certificado Oficial de Investidura para a Classe de Mãos Ajudadoras (Ministério de Aventureiros DSA)',
    icone: 'AVT'
  },
  {
    id: 61,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Médica e de Saúde Oficial — Clube de Desbravadores (DSA)',
    categoria: 'forms',
    link: 'https://arquivosadventistas.org/arquivos/DESBRAVADORES/fichas/Ficha%20M%C3%A9dica%20OFICIAL%20EM%20BRANCO.pdf',
    descricao: 'Histórico Médico, Alergias, Vacinas, Restrições, Tipo Sanguíneo e Contato de Emergência — Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 62,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Inscrição da Diretoria — Clube de Desbravadores (+16 Anos • DSA)',
    categoria: 'forms',
    link: 'https://arquivosadventistas.org/arquivos/DESBRAVADORES/Secretaria_Modelo%20documentos%20diversos.pdf',
    descricao: 'Formulário Oficial de Cadastro de Membros da Diretoria, Conselheiros e Instrutores de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 63,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Avaliação para Investidura em Líder — Desbravadores (DSA)',
    categoria: 'fichas',
    link: 'https://arquivosadventistas.org/arquivos/DESBRAVADORES/fichas/Ficha%20de%20Avalia%C3%A7%C3%A3o%20para%20Investidura%20em%20L%C3%ADder.pdf',
    descricao: 'Checklist Oficial de Requisitos para Investidura no Cartão de Líder de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 64,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Avaliação — Líder Master de Desbravadores (DSA)',
    categoria: 'fichas',
    link: 'https://arquivosadventistas.org/arquivos/DESBRAVADORES/fichas/Avaliacao_Lider_Master.pdf',
    descricao: 'Checklist Oficial de Requisitos para Investidura em Líder Master de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 65,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Avaliação — Líder Master Avançado de Desbravadores (DSA)',
    categoria: 'fichas',
    link: 'https://arquivosadventistas.org/arquivos/DESBRAVADORES/fichas/Avaliacao_Lider_Master_Avancado.pdf',
    descricao: 'Checklist Oficial de Requisitos para Investidura em Líder Master Avançado de Desbravadores (DSA)',
    icone: 'DBV'
  },
  {
    id: 66,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Autorização dos Pais para Passeio, Acantonamento e Aventuri — Aventureiros (ECA / DSA)',
    categoria: 'forms',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2025/06/ficha-de-inscricao.pdf',
    descricao: 'Termo Oficial de Autorização de Saída para Crianças de 6 a 9 Anos em Atividades do Clube de Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 67,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Termo Oficial de Consentimento dos Pais e Uso de Imagem/Dados — Aventureiros (LGPD • IASD)',
    categoria: 'forms',
    link: 'https://ministerioaventureirosases.org/wp-content/uploads/2025/06/ficha-de-inscricao.pdf',
    descricao: 'Termo de Concessão de Consentimento e Proteção de Dados dos Pais/Responsáveis no Clube de Aventureiros (SGC / ACMS)',
    icone: 'AVT'
  },
  {
    id: 68,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Ficha Oficial de Inspeção de Uniforme — Clube de Aventureiros (RUD / DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1byGcvvqO_rNbMNPV7em19p2wZRbyeSbY/view',
    descricao: 'Checklist Oficial de Avaliação do Uniforme de Gala (Branco / Azul-Marinho e Lenço Vinho) e Atividades dos Aventureiros (DSA)',
    icone: 'AVT'
  },
  {
    id: 69,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Regulamento Administrativo e Compromisso da Rede Familiar — Clube de Aventureiros (DSA)',
    categoria: 'forms',
    link: 'https://drive.google.com/file/d/1CE3P4AcDUUK2DIGVan7R3QWSkXI_m2gY/view',
    descricao: 'Normas Oficiais de Participação das Crianças (6 a 9 anos), Rede Familiar dos Aventureiros (RFA) e Deveres dos Pais (DSA)',
    icone: 'AVT'
  },
  {
    id: 70,
    created_at: '2026-10-04T00:00:00Z',
    titulo: 'Certificado de Conclusão do Ano Bíblico Infantil — Aventureiros (DSA)',
    categoria: 'certificados',
    link: 'https://arquivosadventistas.org/arquivos/Aventureiros/certificados%20aventureiros.pdf',
    descricao: 'Certificado de Leitura do Ano Bíblico Infantil e Histórias Bíblicas do Clube de Aventureiros (DSA)',
    icone: 'AVT'
  }
];

export async function fetchFormularios(): Promise<Formulario[]> {
  if (!isAppOnline()) {
    const idbForms = await getOfflineDataset<Formulario[]>('formularios');
    return idbForms && idbForms.length > 0 ? idbForms : DEFAULT_FORMULARIOS;
  }

  try {
    const { data, error } = await supabase.from('Formularios').select('*').order('id', { ascending: true });
    if (error || !data || data.length === 0) {
      const idbForms = await getOfflineDataset<Formulario[]>('formularios');
      return idbForms && idbForms.length > 0 ? idbForms : DEFAULT_FORMULARIOS;
    }

    // Usa o catálogo oficial DEFAULT_FORMULARIOS (100% separado entre DBV e AVT) como base autoritativa
    // e adiciona apenas formulários customizados novos criados pelo admin (id > 53) que ainda não estejam na base
    const defaultTitles = new Set(DEFAULT_FORMULARIOS.map((d) => d.titulo.trim().toLowerCase()));
    const defaultLinksByClub = new Set(
      DEFAULT_FORMULARIOS.map((d) => `${(d.icone || '').toUpperCase()}::${(d.link || '').trim().toLowerCase()}`)
    );

    const customItems: Formulario[] = [];
    for (const rawItem of data as Formulario[]) {
      if (!rawItem || Number(rawItem.id) <= 53) continue;
      const titleLower = (rawItem.titulo || '').trim().toLowerCase();
      const linkLower = (rawItem.link || '').trim().toLowerCase();
      const textCombined = `${titleLower} ${(rawItem.descricao || '').toLowerCase()} ${linkLower}`;

      let resolvedMinistry: 'DBV' | 'AVT' =
        (rawItem.icone || '').toUpperCase().trim() === 'AVT' ? 'AVT' : 'DBV';

      if (
        linkLower.includes('ministerioaventureiros') ||
        linkLower.includes('/aventureiros/') ||
        textCombined.includes('aventureir') ||
        textCombined.includes('abelhinha') ||
        textCombined.includes('luminar') ||
        textCombined.includes('edificador') ||
        textCombined.includes('mãos ajudadoras') ||
        textCombined.includes('maos ajudadoras')
      ) {
        resolvedMinistry = 'AVT';
      } else if (
        linkLower.includes('/desbravadores/') ||
        textCombined.includes('desbravador')
      ) {
        resolvedMinistry = 'DBV';
      }

      const clubLinkKey = `${resolvedMinistry}::${linkLower}`;
      if (defaultTitles.has(titleLower) || defaultLinksByClub.has(clubLinkKey)) continue;

      customItems.push({
        ...rawItem,
        icone: resolvedMinistry
      });
    }

    const finalList = [...DEFAULT_FORMULARIOS, ...customItems];
    saveOfflineDataset('formularios', finalList).catch(() => {});
    return finalList;
  } catch {
    const idbForms = await getOfflineDataset<Formulario[]>('formularios');
    return idbForms && idbForms.length > 0 ? idbForms : DEFAULT_FORMULARIOS;
  }
}

export async function createFormulario(formulario: Omit<Formulario, 'id' | 'created_at'>) {
  try {
    const { data, error } = await supabase.from('Formularios').insert([formulario]).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function updateFormulario(formulario: Partial<Formulario> & { id: number }) {
  try {
    const { data, error } = await supabase.from('Formularios').update(formulario).eq('id', formulario.id).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function deleteFormulario(id: number) {
  try {
    const { error } = await supabase.from('Formularios').delete().eq('id', id);
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

export async function fetchCategories(club: ClubType): Promise<Category[]> {
  const cacheKey = `dbv_cached_categories_${club}`;
  const table = club === ClubType.PATHFINDER ? 'CategoriaEspecialidadeDBV' : 'CategoriaEspecialidadeAVT';
  const data = await fetchTableWithFallback(table, 'id');
  if (data.length > 0) {
    const mapped: Category[] = data.map(item => ({
      id: item.id,
      nome: item.Mestrado || item.Nome || item.nome || item.Titulo || 'Sem Nome',
      imagem: item.Imagem || item.imagem || item.Icone,
      cor: item.CorCorpo || item.Cor || item.cor,
      sigla: item.Sigla || item.sigla
    }));
    try { localStorage.setItem(cacheKey, JSON.stringify(mapped)); } catch {}
    saveOfflineDataset(`categories_${club}`, mapped).catch(() => {});
    return mapped;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<Category[]>(`categories_${club}`)) || [];
}

export async function fetchClasses(club: ClubType): Promise<ClubClass[]> {
  const cacheKey = `dbv_cached_classes_${club}`;
  const table = club === ClubType.PATHFINDER ? 'Classes' : 'ClassesAVT';
  const data = await fetchTableWithFallback(table, 'id');
  if (data.length > 0) {
    const mapped: ClubClass[] = data.map(item => ({
      id: item.id,
      titulo: item.titulo || item.Titulo || item.nome || item.Nome || item.classe || item.Classe || '',
      sigla: item.Sigla || item.sigla,
      imagem: item.Imagem || item.imagem || item.logo || item.Logo || item.Icone || item.icone,
      subtitulo: item.SubTitulo || item.Subtitulo || item.subtitulo || item.descricao || item.Descricao || '',
      cor: item.Cor || item.cor,
      corpo: item.Corpo || item.corpo
    }));
    try { localStorage.setItem(cacheKey, JSON.stringify(mapped)); } catch {}
    saveOfflineDataset(`classes_${club}`, mapped).catch(() => {});
    return mapped;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<ClubClass[]>(`classes_${club}`)) || [];
}

const ESPECIALIDADES_CACHE_KEY_PREFIX = 'dbv_tudo_cached_specialties_';
const ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX = 'dbv_tudo_cached_specialties_light_';
const ESPECIALIDADES_CACHE_TS_PREFIX = 'dbv_tudo_cached_specialties_ts_';
const ESPECIALIDADES_ALL_CACHE_KEY = 'dbv_tudo_cached_specialties_all';
const ESPECIALIDADES_CACHE_TTL_MS = 1000 * 60 * 10; // 10 minutos (ao invés de 12 horas)

// Tabela canônica de segurança contra corrupções acidentais de cache/overrides em códigos repetidos como '001'
export const CANONICAL_SPECIALTY_FIXES: Record<number, { nome: string; area: string; codigo: string }> = {
  1: { nome: 'Alívio da fome', area: 'Adra', codigo: '001' },
  19: { nome: 'Automodelismo', area: 'Artes e Habilidades Manuais', codigo: '001' },
  923: { nome: 'Avicultura', area: 'Atividades Agricolas', codigo: '001' },
  941: { nome: 'Arte de contar histórias cristãs', area: 'Atividades Missionárias e Comunitárias', codigo: '001' },
  994: { nome: 'Escrituras sagradas', area: 'Ensinos Bíblicos', codigo: '001' },
  1036: { nome: 'Conserto de sapatos', area: 'Atividades Profissionais', codigo: '001' },
  2061: { nome: 'Arte de acampar', area: 'Atividades Recreativas', codigo: '001' },
  2187: { nome: 'Saúde e cura', area: 'Ciência e Saúde', codigo: '001' },
  2205: { nome: 'Aranhas', area: 'Estudo da Natureza', codigo: '001' },
  2301: { nome: 'Arte culinária', area: 'Habilidades Domésticas', codigo: '001' },
  2302: { nome: 'Arte culinária - avançado', area: 'Habilidades Domésticas', codigo: '008' },
  2314: { nome: 'Mestrado em ADRA', area: 'Mestrados', codigo: '001' },
  2330: { nome: 'Cuidado e Manutenção de Violões', area: 'Atividades Profissionais', codigo: '048' },
  2331: { nome: 'Operação e manutenção de impressoras', area: 'Atividades Profissionais', codigo: '059' },
  2332: { nome: 'Telecartofilia', area: 'Atividades Recreativas', codigo: '077' },
  2333: { nome: 'Telecartofilia - Avançado', area: 'Atividades Recreativas', codigo: '078' },
  2334: { nome: 'Mordomia', area: 'Atividades Missionárias e Comunitárias', codigo: '015' },
  // Especialidades com código 023 que compartilham número mas são de áreas totalmente distintas
  908: { nome: 'Trabalhos em acrílico', area: 'Artes e Habilidades Manuais', codigo: '023' },
  988: { nome: 'Santuário', area: 'Atividades Missionárias e Comunitárias', codigo: '023' },
  1016: { nome: 'Matrimônio e família', area: 'Ensinos Bíblicos', codigo: '023' },
  2137: { nome: 'Remo', area: 'Atividades Recreativas', codigo: '023' },
  2168: { nome: 'Higiene oral', area: 'Ciência e Saúde', codigo: '023' },
  2197: { nome: 'Anfíbios', area: 'Estudo da Natureza', codigo: '023' }
};

export function sanitizeEspecialidadesCatalog(items: Especialidade[]): Especialidade[] {
  if (!items || !Array.isArray(items)) return [];
  let hadCorruption = false;

  const sanitized = items.map(item => {
    if (!item) return item;
    const fix = CANONICAL_SPECIALTY_FIXES[Number(item.id)];
    if (fix) {
      if (item.id === 2334) {
        return {
          ...item,
          nome: fix.nome,
          area: fix.area,
          codigo: fix.codigo,
          logo: '/assets/especialidades_descontinuadas/mordomia.png'
        };
      }
      if (item.nome !== fix.nome || (item.area !== fix.area && typeof item.area === 'string' && !item.area.startsWith('http'))) {
        hadCorruption = true;
        return {
          ...item,
          nome: fix.nome,
          area: fix.area,
          codigo: item.codigo || fix.codigo
        };
      }
    }
    // Proteção extra: se não for o ID 2301 ou 2302, mas o nome for 'Arte culinária' em outra área
    if (item.nome === 'Arte culinária' && item.id !== 2301 && item.id !== 2302) {
      hadCorruption = true;
      if (item.area === 'Atividades Recreativas' || Number(item.id) === 2061) {
        return { ...item, nome: 'Arte de acampar', area: 'Atividades Recreativas', codigo: '001' };
      }
      if (item.area === 'Ciência e Saúde' || Number(item.id) === 2187) {
        return { ...item, nome: 'Saúde e cura', area: 'Ciência e Saúde', codigo: '001' };
      }
      if (item.area === 'Atividades Missionárias e Comunitárias' || Number(item.id) === 941) {
        return { ...item, nome: 'Arte de contar histórias cristãs', area: 'Atividades Missionárias e Comunitárias', codigo: '001' };
      }
    }
    // Proteção extra: se o nome for 'Anfibios' ou 'Anfíbios', mas não for o ID 2197 nem 2198
    if ((item.nome === 'Anfibios' || item.nome === 'Anfíbios') && item.id !== 2197 && item.id !== 2198) {
      hadCorruption = true;
      const canonical = CANONICAL_SPECIALTY_FIXES[Number(item.id)];
      if (canonical) {
        return { ...item, nome: canonical.nome, area: canonical.area, codigo: canonical.codigo };
      }
      if (item.area === 'Atividades Recreativas' || Number(item.id) === 2137) {
        return { ...item, nome: 'Remo', area: 'Atividades Recreativas', codigo: '023' };
      }
      if (item.area === 'Ciência e Saúde' || Number(item.id) === 2168) {
        return { ...item, nome: 'Higiene oral', area: 'Ciência e Saúde', codigo: '023' };
      }
      if (item.area === 'Artes e Habilidades Manuais' || Number(item.id) === 908) {
        return { ...item, nome: 'Trabalhos em acrílico', area: 'Artes e Habilidades Manuais', codigo: '023' };
      }
      if (item.area === 'Ensinos Bíblicos' || Number(item.id) === 1016) {
        return { ...item, nome: 'Matrimônio e família', area: 'Ensinos Bíblicos', codigo: '023' };
      }
      if (item.area === 'Atividades Missionárias e Comunitárias' || Number(item.id) === 988) {
        return { ...item, nome: 'Santuário', area: 'Atividades Missionárias e Comunitárias', codigo: '023' };
      }
    }
    return item;
  });

  // Se detectou corrupção no cache vindo do storage, limpa caches antigos para forçar atualização limpa
  if (hadCorruption && typeof window !== 'undefined' && window.localStorage) {
    try {
      localStorage.removeItem(ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX + ClubType.PATHFINDER);
      localStorage.removeItem(ESPECIALIDADES_CACHE_KEY_PREFIX + ClubType.PATHFINDER);
      localStorage.removeItem(ESPECIALIDADES_ALL_CACHE_KEY);
    } catch {}
  }

  return sanitized;
}

const _memoryEspecialidadesCache: Partial<Record<ClubType, { full?: Especialidade[]; light?: Especialidade[]; ts: number }>> = {};

export function getCachedEspecialidades(club?: ClubType | null, allowLight: boolean = false): Especialidade[] {
  if (club && _memoryEspecialidadesCache[club]) {
    const mem = _memoryEspecialidadesCache[club]!;
    if (mem.full && mem.full.length > 0) return sanitizeEspecialidadesCatalog(mem.full);
    if (allowLight && mem.light && mem.light.length > 0) return sanitizeEspecialidadesCatalog(mem.light);
  }
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    if (club) {
      const specific = localStorage.getItem(ESPECIALIDADES_CACHE_KEY_PREFIX + club);
      if (specific) {
        const parsed = JSON.parse(specific);
        if (Array.isArray(parsed) && parsed.length > 0) return sanitizeEspecialidadesCatalog(parsed);
      }
      if (allowLight) {
        const specificLight = localStorage.getItem(ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX + club);
        if (specificLight) {
          const parsedLight = JSON.parse(specificLight);
          if (Array.isArray(parsedLight) && parsedLight.length > 0) return sanitizeEspecialidadesCatalog(parsedLight);
        }
      }
    }
    const all = localStorage.getItem(ESPECIALIDADES_ALL_CACHE_KEY);
    if (all) {
      const parsed = JSON.parse(all);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const filtered = club ? parsed.filter((item: Especialidade) => item.club === club) : parsed;
        return sanitizeEspecialidadesCatalog(filtered);
      }
    }
  } catch {}
  return [];
}

function normalizeCachedSpecialtyItem(item: Especialidade): Especialidade {
  let normalized = item;
  if (typeof item.area === 'string' && item.area.startsWith('http')) {
    normalized = {
      ...item,
      logo: item.logo || item.area,
      area: item.sigla === 'AR' ? 'Atividades Recreativas' : item.sigla === 'EN' ? 'Estudos da Natureza' : 'Atividades Recreativas'
    };
  }
  return applySpecialtyOverrides(normalized);
}

function isEspecialidadesCacheFresh(club: ClubType, requireFull: boolean): Especialidade[] | null {
  const now = Date.now();
  const minCount = club === ClubType.PATHFINDER ? 400 : 100;
  const mem = _memoryEspecialidadesCache[club];
  if (mem && (now - mem.ts < ESPECIALIDADES_CACHE_TTL_MS)) {
    if (mem.full && mem.full.length >= minCount) return sanitizeEspecialidadesCatalog(mem.full.map(normalizeCachedSpecialtyItem));
    if (!requireFull && mem.light && mem.light.length >= minCount) return sanitizeEspecialidadesCatalog(mem.light.map(normalizeCachedSpecialtyItem));
  }
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const tsStr = localStorage.getItem(ESPECIALIDADES_CACHE_TS_PREFIX + club);
      const ts = tsStr ? Number(tsStr) : 0;
      if (ts > 0 && (now - ts < ESPECIALIDADES_CACHE_TTL_MS)) {
        const fullRaw = localStorage.getItem(ESPECIALIDADES_CACHE_KEY_PREFIX + club);
        if (fullRaw) {
          const parsed = JSON.parse(fullRaw);
          if (Array.isArray(parsed) && parsed.length >= minCount) {
            const normalized = sanitizeEspecialidadesCatalog(parsed.map(normalizeCachedSpecialtyItem));
            _memoryEspecialidadesCache[club] = { ...(mem || {}), full: normalized, ts };
            return normalized;
          }
        }
        if (!requireFull) {
          const lightRaw = localStorage.getItem(ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX + club);
          if (lightRaw) {
            const parsedLight = JSON.parse(lightRaw);
            if (Array.isArray(parsedLight) && parsedLight.length >= minCount) {
              const normalizedLight = sanitizeEspecialidadesCatalog(parsedLight.map(normalizeCachedSpecialtyItem));
              _memoryEspecialidadesCache[club] = { ...(mem || {}), light: normalizedLight, ts };
              return normalizedLight;
            }
          }
        }
      }
    } catch {}
  }
  return null;
}

export async function fetchAllEspecialidades(options?: { excludeQuestions?: boolean }): Promise<Especialidade[]> {
  try {
    const [dbv, avt] = await Promise.all([
      fetchEspecialidades(ClubType.PATHFINDER, undefined, options),
      fetchEspecialidades(ClubType.ADVENTURER, undefined, options)
    ]);
    const combined = [...dbv, ...avt];
    if (combined.length > 0) {
      if (!options?.excludeQuestions) {
        try {
          localStorage.setItem(ESPECIALIDADES_ALL_CACHE_KEY, JSON.stringify(combined));
        } catch {}
      }
      return combined;
    }
    return getCachedEspecialidades(null, !!options?.excludeQuestions);
  } catch {
    return getCachedEspecialidades(null, !!options?.excludeQuestions);
  }
}

export function cleanAndMergeRequirements(rawReqs: string[]): string[] {
  if (!rawReqs || rawReqs.length === 0) return [];
  const result: string[] = [];

  for (let i = 0; i < rawReqs.length; i++) {
    const current = (rawReqs[i] || '').trim();
    if (!current) continue;

    // Detecta se a linha atual é apenas um marcador isolado (ex: "a)", "b.", "(c)", "1.", "-") sem o texto do requisito
    const isBareSubItemMarker = /^(?:\([a-z0-9]\)|[a-z0-9][\.\-\)\:]|[\-\•\*\–\—])$/i.test(current);

    if (isBareSubItemMarker && i + 1 < rawReqs.length) {
      const next = (rawReqs[i + 1] || '').trim();
      if (next) {
        // Concatena o marcador com a linha textual seguinte (ex: "a) 1 prato principal;")
        result.push(`${current} ${next}`);
        i++; // Pula o item seguinte já consumido
        continue;
      }
    }

    // Se for uma letra isolada no final sem texto seguinte, não renderiza marcador vazio
    const bareMatch = current.match(/^(?:\(([a-z0-9])\)|([a-z0-9])[\.\-\)\:])\s*$/i);
    if (bareMatch) {
      continue;
    }

    result.push(current);
  }

  return result;
}

// Cache em memória e localStorage para correções e edições de especialidades
let _memorySpecialtyOverrides: Record<string, Partial<Especialidade>> | null = null;
const SPECIALTY_OVERRIDES_STORAGE_KEY = 'dbv_tudo_especialidades_overrides';

export function getLocalSpecialtyOverrides(): Record<string, Partial<Especialidade>> {
  if (_memorySpecialtyOverrides) return _memorySpecialtyOverrides;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = localStorage.getItem(SPECIALTY_OVERRIDES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Higieniza chaves inválidas (códigos de 3 dígitos como 001 que não são o ID único da linha no banco)
        const sanitized: Record<string, Partial<Especialidade>> = {};
        for (const [k, v] of Object.entries(parsed)) {
          const val = v as Partial<Especialidade>;
          // Se tentar sobrepor o nome como 'Arte culinária' em qualquer ID que não seja 2301 ou 2302, descarta
          if (val?.nome === 'Arte culinária' && !k.endsWith('_2301') && !k.endsWith('_2302')) {
            continue;
          }
          // Se tentar sobrepor o nome como 'Anfibios' ou 'Anfíbios' em qualquer ID que não seja 2197 ou 2198, descarta
          if ((val?.nome === 'Anfibios' || val?.nome === 'Anfíbios') && !k.endsWith('_2197') && !k.endsWith('_2198')) {
            continue;
          }
          if (!k.endsWith('_001') && !k.endsWith('_002') && !k.endsWith('_003') && !k.endsWith('_049') && !k.endsWith('_023') && k !== '001' && k !== '002' && k !== '003' && k !== '049' && k !== '023') {
            sanitized[k] = val;
          }
        }
        _memorySpecialtyOverrides = sanitized;
        localStorage.setItem(SPECIALTY_OVERRIDES_STORAGE_KEY, JSON.stringify(sanitized));
        return _memorySpecialtyOverrides || {};
      }
    }
  } catch {}
  return {};
}

export async function fetchRemoteSpecialtyOverrides(): Promise<Record<string, Partial<Especialidade>>> {
  try {
    const { data } = await supabase
      .from('Cultura')
      .select('insignias_tiras')
      .eq('club_type', 'PATHFINDER')
      .single();
    if (data?.insignias_tiras) {
      const parsed = typeof data.insignias_tiras === 'string'
        ? JSON.parse(data.insignias_tiras)
        : data.insignias_tiras;
      if (parsed?.especialidades_overrides && typeof parsed.especialidades_overrides === 'object') {
        const sanitized: Record<string, Partial<Especialidade>> = {};
        for (const [k, v] of Object.entries(parsed.especialidades_overrides)) {
          const val = v as Partial<Especialidade>;
          if (val?.nome === 'Arte culinária' && !k.endsWith('_2301') && !k.endsWith('_2302')) {
            continue;
          }
          if ((val?.nome === 'Anfibios' || val?.nome === 'Anfíbios') && !k.endsWith('_2197') && !k.endsWith('_2198')) {
            continue;
          }
          if (!k.endsWith('_001') && !k.endsWith('_002') && !k.endsWith('_003') && !k.endsWith('_049') && !k.endsWith('_023') && k !== '001' && k !== '002' && k !== '003' && k !== '049' && k !== '023') {
            sanitized[k] = val;
          }
        }
        _memorySpecialtyOverrides = { ...getLocalSpecialtyOverrides(), ...sanitized };
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            localStorage.setItem(SPECIALTY_OVERRIDES_STORAGE_KEY, JSON.stringify(_memorySpecialtyOverrides));
          }
        } catch {}
        return _memorySpecialtyOverrides;
      }
    }
  } catch (err) {
    console.warn("Erro ao buscar overrides remotos de especialidades:", err);
  }
  return getLocalSpecialtyOverrides();
}

export function applySpecialtyOverrides(item: Especialidade): Especialidade {
  if (!item) return item;
  const overrides = getLocalSpecialtyOverrides();
  const clubKey = item.club || ClubType.PATHFINDER;
  // O ID numérico da linha no banco é o único identificador universal e exclusivo (o 'codigo' como 001 ou 023 se repete em várias áreas)
  const keyById = `${clubKey}_${item.id}`;
  const override = overrides[keyById];
  if (!override) return item;

  // Proteção contra sobrescrita incorreta de nome de outras especialidades com 'Arte culinária' ou 'Anfibios'
  const isCulinariaConflict = override.nome === 'Arte culinária' && item.id !== 2301 && item.id !== 2302;
  const isAnfibiosConflict = (override.nome === 'Anfibios' || override.nome === 'Anfíbios') && item.id !== 2197 && item.id !== 2198;
  const resolvedNome = (isCulinariaConflict || isAnfibiosConflict) ? item.nome : (override.nome || item.nome);

  return {
    ...item,
    ...(resolvedNome ? { nome: resolvedNome } : {}),
    ...(override.area ? { area: override.area } : {}),
    ...(override.codigo ? { codigo: override.codigo } : {}),
    ...(override.nivel ? { nivel: override.nivel } : {}),
    ...(override.ano ? { ano: override.ano } : {}),
    ...(override.origem ? { origem: override.origem } : {}),
    ...(override.logo ? { logo: override.logo } : {}),
    ...(override.requisitos && override.requisitos.length > 0 ? { requisitos: override.requisitos } : {})
  };
}

export async function fetchEspecialidadeRequisitos(club: ClubType, id: number): Promise<string[]> {
  const overrides = getLocalSpecialtyOverrides();
  const key = `${club}_${id}`;
  if (overrides[key]?.requisitos && overrides[key].requisitos!.length > 0) {
    return cleanAndMergeRequirements(overrides[key].requisitos!);
  }

  // Verifica cache local e IndexedDB imediatamente se estiver offline
  const localSpec = getCachedEspecialidades(club, false).find(s => Number(s.id) === Number(id));
  if (!isAppOnline()) {
    if (localSpec?.requisitos && localSpec.requisitos.length > 0) {
      return cleanAndMergeRequirements(localSpec.requisitos);
    }
    const idbSpecs = await getOfflineDataset<Especialidade[]>(`especialidades_${club}_full`);
    const foundIdb = idbSpecs?.find(s => Number(s.id) === Number(id));
    if (foundIdb?.requisitos && foundIdb.requisitos.length > 0) {
      return cleanAndMergeRequirements(foundIdb.requisitos);
    }
    return [];
  }

  const table = club === ClubType.PATHFINDER ? 'EspecialidadesDBV' : 'EspecialidadesAVT';
  try {
    const { data, error } = await supabase.from(table).select('Questoes, ID').eq('id', id).maybeSingle();
    if (!error && data) {
      if (data.ID && overrides[`${club}_${data.ID}`]?.requisitos) {
        return cleanAndMergeRequirements(overrides[`${club}_${data.ID}`].requisitos!);
      }
      if (data.Questoes) {
        return cleanAndMergeRequirements(data.Questoes.split(/\r?\n/).map((r: string) => r.trim()).filter((r: string) => r.length > 0));
      }
    }
  } catch {}
  try {
    const res = await fetch(`${DEFAULT_URL}/rest/v1/${table}?select=Questoes,ID&id=eq.${id}&limit=1`, {
      headers: {
        'apikey': DEFAULT_KEY,
        'authorization': `Bearer ${DEFAULT_KEY}`
      }
    });
    if (res.ok) {
      const rows = await res.json();
      if (rows?.[0]) {
        if (rows[0].ID && overrides[`${club}_${rows[0].ID}`]?.requisitos) {
          return cleanAndMergeRequirements(overrides[`${club}_${rows[0].ID}`].requisitos!);
        }
        const q = rows[0].Questoes;
        if (q) {
          return cleanAndMergeRequirements(q.split(/\r?\n/).map((r: string) => r.trim()).filter((r: string) => r.length > 0));
        }
      }
    }
  } catch {}
  if (localSpec?.requisitos && localSpec.requisitos.length > 0) {
    return cleanAndMergeRequirements(localSpec.requisitos);
  }
  const idbSpecs = await getOfflineDataset<Especialidade[]>(`especialidades_${club}_full`);
  const foundIdb = idbSpecs?.find(s => Number(s.id) === Number(id));
  if (foundIdb?.requisitos && foundIdb.requisitos.length > 0) {
    return cleanAndMergeRequirements(foundIdb.requisitos);
  }
  return [];
}

export function invalidateEspecialidadesCache(club?: ClubType) {
  const clubsToClear = club ? [club] : [ClubType.PATHFINDER, ClubType.ADVENTURER];
  clubsToClear.forEach(c => {
    delete _memoryEspecialidadesCache[c];
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(ESPECIALIDADES_CACHE_KEY_PREFIX + c);
        localStorage.removeItem(ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX + c);
        localStorage.removeItem(ESPECIALIDADES_CACHE_TS_PREFIX + c);
        localStorage.removeItem(ESPECIALIDADES_ALL_CACHE_KEY);
      }
    } catch {}
  });
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('dbv_especialidades_cache_invalidated', { detail: { club } }));
    }
  } catch {}
}

export async function updateEspecialidade(
  club: ClubType,
  id: number | string,
  updates: {
    nome?: string;
    Nome?: string;
    area?: string;
    Categoria?: string;
    questoes?: string | string[];
    Questoes?: string | string[];
    codigo?: string;
    ID?: string;
    nivel?: string;
    Nivel?: string;
    ano?: string;
    Ano?: string;
    origem?: string;
    Origem?: string;
    logo?: string;
    Imagem?: string;
  }
): Promise<{ data: any; error: any }> {
  const resolvedNome = (updates.Nome !== undefined ? updates.Nome : updates.nome)?.trim();
  const resolvedArea = (updates.Categoria !== undefined ? updates.Categoria : updates.area)?.trim();
  const resolvedCodigo = (updates.ID !== undefined ? updates.ID : updates.codigo)?.trim();
  const resolvedNivel = (updates.Nivel !== undefined ? updates.Nivel : updates.nivel)?.trim();
  const resolvedAno = (updates.Ano !== undefined ? updates.Ano : updates.ano)?.trim();
  const resolvedOrigem = (updates.Origem !== undefined ? updates.Origem : updates.origem)?.trim();
  const resolvedImagem = (updates.Imagem !== undefined ? updates.Imagem : updates.logo)?.trim();

  const rawQuestoes = updates.Questoes !== undefined ? updates.Questoes : updates.questoes;
  const rawList = Array.isArray(rawQuestoes)
    ? rawQuestoes
    : typeof rawQuestoes === 'string'
      ? rawQuestoes.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
      : [];
  const normalizedReqs = cleanAndMergeRequirements(rawList);
  const questoesString = normalizedReqs.join('\n');

  const overridePayload: Partial<Especialidade> = {
    ...(resolvedNome ? { nome: resolvedNome } : {}),
    ...(resolvedArea ? { area: resolvedArea } : {}),
    ...(resolvedCodigo ? { codigo: resolvedCodigo } : {}),
    ...(resolvedNivel ? { nivel: resolvedNivel } : {}),
    ...(resolvedAno ? { ano: resolvedAno } : {}),
    ...(resolvedOrigem ? { origem: resolvedOrigem } : {}),
    ...(resolvedImagem ? { logo: resolvedImagem } : {}),
    ...(normalizedReqs.length > 0 ? { requisitos: normalizedReqs } : {})
  };

  // 1. Grava no cache local e em memória exclusivamente pelo ID único da linha no banco
  const key = `${club}_${id}`;
  const localOverrides = { ...getLocalSpecialtyOverrides(), [key]: overridePayload };
  _memorySpecialtyOverrides = localOverrides;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(SPECIALTY_OVERRIDES_STORAGE_KEY, JSON.stringify(localOverrides));
    }
  } catch {}

  // 2. Persistir no banco de dados Supabase via tabela Cultura (coluna insignias_tiras)
  try {
    let existingObj: any = {};
    const { data: culturaData } = await supabase
      .from('Cultura')
      .select('insignias_tiras')
      .eq('club_type', 'PATHFINDER')
      .single();
    if (culturaData?.insignias_tiras) {
      existingObj = typeof culturaData.insignias_tiras === 'string'
        ? JSON.parse(culturaData.insignias_tiras)
        : culturaData.insignias_tiras;
    }
    const currentRemoteOverrides = existingObj?.especialidades_overrides || {};
    currentRemoteOverrides[key] = overridePayload;
    existingObj.especialidades_overrides = currentRemoteOverrides;

    await supabase
      .from('Cultura')
      .update({ insignias_tiras: JSON.stringify(existingObj) })
      .eq('club_type', 'PATHFINDER');
  } catch (culturaErr) {
    console.warn("Aviso ao persistir edição na tabela Cultura:", culturaErr);
  }

  // 3. Tenta também atualizar a tabela direta EspecialidadesDBV / EspecialidadesAVT (caso permissões venham a ser liberadas)
  const table = club === ClubType.PATHFINDER ? 'EspecialidadesDBV' : 'EspecialidadesAVT';
  const tablePayload: Record<string, any> = {};
  if (resolvedNome) tablePayload.Nome = resolvedNome;
  if (resolvedArea) tablePayload.Categoria = resolvedArea;
  if (resolvedCodigo) tablePayload.ID = resolvedCodigo;
  if (resolvedNivel) tablePayload.Nivel = resolvedNivel;
  if (resolvedAno) tablePayload.Ano = resolvedAno;
  if (resolvedOrigem) tablePayload.Origem = resolvedOrigem;
  if (resolvedImagem) tablePayload.Imagem = resolvedImagem;
  if (questoesString) tablePayload.Questoes = questoesString;

  try {
    await supabase.from(table).update(tablePayload).eq('id', id);
  } catch {}

  // 4. Invalida cache de especialidades para recarregar
  invalidateEspecialidadesCache(club);

  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('dbv_especialidades_updated', {
        detail: { club, id, updates: overridePayload }
      }));
    }
  } catch {}

  return { data: overridePayload, error: null };
}

const _isRevalidatingEsp: Record<string, boolean> = {};

/**
 * Revalida o catálogo de especialidades em segundo plano sem travar a UI
 */
export async function revalidateEspecialidadesInBackground(club: ClubType, excludeQuestions: boolean = true) {
  const revalKey = `${club}_${excludeQuestions}`;
  if (_isRevalidatingEsp[revalKey]) return;
  _isRevalidatingEsp[revalKey] = true;

  try {
    const table = club === ClubType.PATHFINDER ? 'EspecialidadesDBV' : 'EspecialidadesAVT';
    const selectCols = excludeQuestions
      ? (club === ClubType.PATHFINDER
          ? 'id,ID,Nome,Categoria,Imagem,Sigla,Nivel,Ano,Origem'
          : 'id,ID,Nome,Categoria,Imagem,Sigla,Origem')
      : '*';

    let directUrl = `${DEFAULT_URL}/rest/v1/${table}?select=${encodeURIComponent(selectCols)}&order=id.asc`;
    const res = await fetch(directUrl, {
      headers: {
        'apikey': DEFAULT_KEY,
        'authorization': `Bearer ${DEFAULT_KEY}`
      }
    });

    if (res.ok) {
      const pData = await res.json();
      if (Array.isArray(pData) && pData.length > 0) {
        const mapSpecialtyRow = (item: any): Especialidade => {
          const isUrlInCategory = typeof item.Categoria === 'string' && item.Categoria.startsWith('http');
          const rawLogo = item.Imagem || (isUrlInCategory ? item.Categoria : '');
          const rawArea = isUrlInCategory
            ? (item.Sigla === 'AR' ? 'Atividades Recreativas' : item.Sigla === 'EN' ? 'Estudos da Natureza' : 'Atividades Recreativas')
            : item.Categoria;
          const rawReqs = item.Questoes ? item.Questoes.split(/\r?\n/).map((r: string) => r.trim()).filter((r: string) => r.length > 0) : [];
          const specObj: Especialidade = {
            id: item.id,
            nome: item.Nome,
            area: rawArea,
            logo: rawLogo,
            requisitos: cleanAndMergeRequirements(rawReqs),
            club,
            sigla: item.Sigla,
            nivel: item.Nivel,
            ano: item.Ano,
            origem: item.Origem,
            codigo: item.ID
          };
          return applySpecialtyOverrides(specObj);
        };

        const mapped: Especialidade[] = sanitizeEspecialidadesCatalog(pData.map(mapSpecialtyRow));
        const cached = getCachedEspecialidades(club, excludeQuestions);
        const isDifferent = !cached || cached.length !== mapped.length || (mapped[mapped.length - 1]?.id !== cached[cached.length - 1]?.id);

        const now = Date.now();
        const prevMem = _memoryEspecialidadesCache[club] || { ts: now };
        _memoryEspecialidadesCache[club] = excludeQuestions
          ? { ...prevMem, light: mapped, ts: now }
          : { ...prevMem, full: mapped, light: mapped, ts: now };

        try {
          const storageKey = (excludeQuestions ? ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX : ESPECIALIDADES_CACHE_KEY_PREFIX) + club;
          localStorage.setItem(storageKey, JSON.stringify(mapped));
          localStorage.setItem(ESPECIALIDADES_CACHE_TS_PREFIX + club, String(now));
        } catch {}

        if (isDifferent && typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('dbv_especialidades_updated', {
            detail: { club, specialties: mapped }
          }));
        }
      }
    }
  } catch (err) {
    console.warn("Aviso ao revalidar especialidades em segundo plano:", err);
  } finally {
    _isRevalidatingEsp[revalKey] = false;
  }
}

export function mergeDiscontinuedSpecialties(catalog: Especialidade[], club: ClubType): Especialidade[] {
  if (club !== ClubType.PATHFINDER || !Array.isArray(catalog)) return catalog;
  const existingIds = new Set(catalog.map(s => Number(s.id)));
  const additions: Especialidade[] = [];
  for (const item of DISCONTINUED_SPECIALTIES) {
    if (!existingIds.has(Number(item.id))) {
      const existsSameNameAndArea = catalog.some(s => {
        const sNorm = (s.nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        const itemNorm = (item.nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        return sNorm === itemNorm && s.area === item.area;
      });
      if (!existsSameNameAndArea) {
        additions.push(item);
      }
    }
  }
  return [...catalog, ...additions];
}

export async function fetchEspecialidades(
  club: ClubType,
  categoryFilter?: string,
  options?: { excludeQuestions?: boolean; forceRefresh?: boolean }
): Promise<Especialidade[]> {
  const excludeQuestions = !!options?.excludeQuestions;
  const forceRefresh = !!options?.forceRefresh;

  // Categoria virtual de especialidades descontinuadas / retiradas do manual
  if (categoryFilter === RETIRED_CATEGORY_NAME || categoryFilter === 'Especialidades excluídas/descontinuadas') {
    return DISCONTINUED_SPECIALTIES;
  }

  try {
    // 0. Modo Offline imediato: retorna memória, localStorage ou IndexedDB sem travar na rede
    if (!isAppOnline()) {
      const cachedOffline = getCachedEspecialidades(club, excludeQuestions);
      if (cachedOffline && cachedOffline.length > 0) {
        const normalizedOffline = cachedOffline.map(normalizeCachedSpecialtyItem);
        return categoryFilter
          ? normalizedOffline.filter(item => item.area === categoryFilter)
          : mergeDiscontinuedSpecialties(normalizedOffline, club);
      }
      const idbData = await getOfflineDataset<Especialidade[]>(`especialidades_${club}_full`);
      if (idbData && idbData.length > 0) {
        const sanitizedIdb = sanitizeEspecialidadesCatalog(idbData.map(normalizeCachedSpecialtyItem));
        _memoryEspecialidadesCache[club] = { full: sanitizedIdb, light: sanitizedIdb, ts: Date.now() };
        return categoryFilter
          ? sanitizedIdb.filter(item => item.area === categoryFilter)
          : mergeDiscontinuedSpecialties(sanitizedIdb, club);
      }
      return [];
    }

    // 1. Reutiliza cache em memória/localStorage para render instantâneo
    if (!forceRefresh) {
      const cached = isEspecialidadesCacheFresh(club, !excludeQuestions);
      if (cached && cached.length > 0) {
        // Dispara revalidação em segundo plano para captar qualquer alteração ou nova especialidade no banco
        if (!categoryFilter) {
          revalidateEspecialidadesInBackground(club, excludeQuestions);
        }
        if (categoryFilter) {
          return cached.filter(item => item.area === categoryFilter);
        }
        return mergeDiscontinuedSpecialties(cached, club);
      }
    }

    const table = club === ClubType.PATHFINDER ? 'EspecialidadesDBV' : 'EspecialidadesAVT';
    const selectCols = excludeQuestions
      ? (club === ClubType.PATHFINDER
          ? 'id,ID,Nome,Categoria,Imagem,Sigla,Nivel,Ano,Origem'
          : 'id,ID,Nome,Categoria,Imagem,Sigla,Origem')
      : '*';

    const mapSpecialtyRow = (item: any): Especialidade => {
      const isUrlInCategory = typeof item.Categoria === 'string' && item.Categoria.startsWith('http');
      const rawLogo = item.Imagem || (isUrlInCategory ? item.Categoria : '');
      const rawArea = isUrlInCategory
        ? (item.Sigla === 'AR' ? 'Atividades Recreativas' : item.Sigla === 'EN' ? 'Estudos da Natureza' : 'Atividades Recreativas')
        : item.Categoria;
      const rawReqs = item.Questoes ? item.Questoes.split(/\r?\n/).map((r: string) => r.trim()).filter((r: string) => r.length > 0) : [];
      const specObj: Especialidade = {
        id: item.id,
        nome: item.Nome,
        area: rawArea,
        logo: rawLogo,
        requisitos: cleanAndMergeRequirements(rawReqs),
        club,
        sigla: item.Sigla,
        nivel: item.Nivel,
        ano: item.Ano,
        origem: item.Origem,
        codigo: item.ID
      };
      return applySpecialtyOverrides(specObj);
    };

    let query = supabase.from(table).select(selectCols);
    if (categoryFilter) query = query.eq('Categoria', categoryFilter);
    
    const { data, error } = await query.order('id', { ascending: true });
    if (error || !data || data.length === 0) {
      if (error) {
        console.warn(`Erro ao consultar ${table} no Supabase:`, error);
        if (error.code === 'PGRST301' || (error as any).status === 401 || error.message?.includes('JWT')) {
          try {
            if (typeof window !== 'undefined' && window.localStorage) {
              Object.keys(window.localStorage).forEach(k => {
                if (k.startsWith('sb-') && k.endsWith('-auth-token')) window.localStorage.removeItem(k);
              });
            }
          } catch {}
        }
      }

      // 1. Tenta fallback direto via REST API oficial do Supabase
      try {
        let directUrl = `${DEFAULT_URL}/rest/v1/${table}?select=${encodeURIComponent(selectCols)}&order=id.asc`;
        if (categoryFilter) directUrl += `&Categoria=eq.${encodeURIComponent(categoryFilter)}`;
        const res = await fetch(directUrl, {
          headers: {
            'apikey': DEFAULT_KEY,
            'authorization': `Bearer ${DEFAULT_KEY}`
          }
        });
        if (res.ok) {
          const pData = await res.json();
          if (Array.isArray(pData) && pData.length > 0) {
            const mappedProxy: Especialidade[] = sanitizeEspecialidadesCatalog(pData.map(mapSpecialtyRow));
            if (!categoryFilter && mappedProxy.length > 0) {
              const now = Date.now();
              const prevMem = _memoryEspecialidadesCache[club] || { ts: now };
              _memoryEspecialidadesCache[club] = excludeQuestions
                ? { ...prevMem, light: mappedProxy, ts: now }
                : { ...prevMem, full: mappedProxy, light: mappedProxy, ts: now };
              try {
                const key = (excludeQuestions ? ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX : ESPECIALIDADES_CACHE_KEY_PREFIX) + club;
                localStorage.setItem(key, JSON.stringify(mappedProxy));
                localStorage.setItem(ESPECIALIDADES_CACHE_TS_PREFIX + club, String(now));
              } catch {}
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('dbv_especialidades_updated', {
                  detail: { club, specialties: mappedProxy }
                }));
              }
            }
            return mappedProxy;
          }
        }
      } catch (errDirect) {
        console.warn(`Fallback REST direto para ${table} falhou:`, errDirect);
      }

      // 2. Tenta fallback via same-origin proxy (dev)
      try {
        let proxyUrl = `/supabase-proxy/rest/v1/${table}?select=${encodeURIComponent(selectCols)}&order=id.asc`;
        if (categoryFilter) proxyUrl += `&Categoria=eq.${encodeURIComponent(categoryFilter)}`;
        const res = await fetch(proxyUrl, {
          headers: {
            'apikey': DEFAULT_KEY,
            'authorization': `Bearer ${DEFAULT_KEY}`
          }
        });
        if (res.ok) {
          const pData = await res.json();
          if (Array.isArray(pData) && pData.length > 0) {
            const mappedProxy: Especialidade[] = sanitizeEspecialidadesCatalog(pData.map(mapSpecialtyRow));
            if (!categoryFilter && mappedProxy.length > 0) {
              const now = Date.now();
              const prevMem = _memoryEspecialidadesCache[club] || { ts: now };
              _memoryEspecialidadesCache[club] = excludeQuestions
                ? { ...prevMem, light: mappedProxy, ts: now }
                : { ...prevMem, full: mappedProxy, light: mappedProxy, ts: now };
              try {
                const key = (excludeQuestions ? ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX : ESPECIALIDADES_CACHE_KEY_PREFIX) + club;
                localStorage.setItem(key, JSON.stringify(mappedProxy));
                localStorage.setItem(ESPECIALIDADES_CACHE_TS_PREFIX + club, String(now));
              } catch {}
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('dbv_especialidades_updated', {
                  detail: { club, specialties: mappedProxy }
                }));
              }
            }
            return mappedProxy;
          }
        }
      } catch {}

      return getCachedEspecialidades(club, excludeQuestions);
    }
    const mapped: Especialidade[] = sanitizeEspecialidadesCatalog((data || []).map(mapSpecialtyRow));

    if (!categoryFilter && mapped.length > 0) {
      const now = Date.now();
      const prevMem = _memoryEspecialidadesCache[club] || { ts: now };
      _memoryEspecialidadesCache[club] = excludeQuestions
        ? { ...prevMem, light: mapped, ts: now }
        : { ...prevMem, full: mapped, light: mapped, ts: now };
      try {
        const key = (excludeQuestions ? ESPECIALIDADES_LIGHT_CACHE_KEY_PREFIX : ESPECIALIDADES_CACHE_KEY_PREFIX) + club;
        localStorage.setItem(key, JSON.stringify(mapped));
        localStorage.setItem(ESPECIALIDADES_CACHE_TS_PREFIX + club, String(now));
      } catch {}
      if (!excludeQuestions) {
        saveOfflineDataset(`especialidades_${club}_full`, mapped).catch(() => {});
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('dbv_especialidades_updated', {
          detail: { club, specialties: mapped }
        }));
      }
    }

    return categoryFilter ? mapped : mergeDiscontinuedSpecialties(mapped, club);
  } catch {
    let fallback = getCachedEspecialidades(club, excludeQuestions);
    if (fallback.length === 0) {
      const idbData = await getOfflineDataset<Especialidade[]>(`especialidades_${club}_full`);
      if (idbData && idbData.length > 0) {
        fallback = sanitizeEspecialidadesCatalog(idbData.map(normalizeCachedSpecialtyItem));
      }
    }
    return categoryFilter ? fallback : mergeDiscontinuedSpecialties(fallback, club);
  }
}

export async function fetchDesbravaMais(): Promise<DesbravaMais[]> {
  const cacheKey = 'dbv_cached_desbrava_mais';
  if (!isAppOnline()) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<DesbravaMais[]>('desbrava_mais')) || [];
  }
  try {
    const { data, error } = await supabase
      .from('DesbravaMais')
      .select('*')
      .order('id', { ascending: true });
    
    if (error || !data) {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch {}
      return (await getOfflineDataset<DesbravaMais[]>('desbrava_mais')) || [];
    }
    const mapped = (data || []).map(item => ({
      ...item,
      PDF: item.PDF || item.pdf || item.Pdf || item.Link || item.link
    }));
    try { localStorage.setItem(cacheKey, JSON.stringify(mapped)); } catch {}
    saveOfflineDataset('desbrava_mais', mapped).catch(() => {});
    return mapped;
  } catch {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<DesbravaMais[]>('desbrava_mais')) || [];
  }
}

// ==========================================
// 1. Minha Faixa (Especialidades Conquistadas pelo Membro - Isoladas por Clube)
// ==========================================
export function getLocalFaixaSpecialties(email?: string | null, clubType?: string | null): string[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  const club = clubType === 'ADVENTURER' ? 'ADVENTURER' : 'PATHFINDER';
  const cleanEmail = (email && email !== 'email@exemplo.com') ? email.toLowerCase().trim() : null;
  const foundIds = new Set<string>();

  const parseAndAdd = (raw: string | null) => {
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach(item => {
          if (item !== null && item !== undefined) {
            const str = item.toString().trim();
            if (str.length > 0) foundIds.add(str);
          }
        });
      }
    } catch {}
  };

  if (cleanEmail) {
    parseAndAdd(localStorage.getItem(`dbv_tudo_faixa_${club}_${cleanEmail}`));
  }
  parseAndAdd(localStorage.getItem(`dbv_tudo_faixa_${club}`));

  // Fallback legível apenas da chave isolada daquele clube
  if (foundIds.size === 0) {
    parseAndAdd(localStorage.getItem(`dbv_tudo_liked_specialties_${club}`));
  }

  return Array.from(foundIds);
}

export function saveLocalFaixaSpecialties(specialties: string[], email?: string | null, clubType?: string | null): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  const club = clubType === 'ADVENTURER' ? 'ADVENTURER' : 'PATHFINDER';
  const cleanEmail = (email && email !== 'email@exemplo.com') ? email.toLowerCase().trim() : null;

  const validIds = Array.from(new Set(
    (specialties || [])
      .map(id => (id !== null && id !== undefined ? id.toString().trim() : ''))
      .filter(id => id.length > 0)
  ));
  const serialized = JSON.stringify(validIds);

  try {
    localStorage.setItem(`dbv_tudo_faixa_${club}`, serialized);
    if (cleanEmail) {
      localStorage.setItem(`dbv_tudo_faixa_${club}_${cleanEmail}`, serialized);
    }
    // Manter chave de compatibilidade por clube para persistência resiliente da faixa
    localStorage.setItem(`dbv_tudo_liked_specialties_${club}`, serialized);

    // Salva no perfil global
    try {
      const profileRaw = localStorage.getItem('dbv_tudo_global_user_profile');
      if (profileRaw) {
        const profile = JSON.parse(profileRaw);
        profile.faixa = validIds;
        profile.Especialidades = validIds.join(',');
        localStorage.setItem('dbv_tudo_global_user_profile', JSON.stringify(profile));
      }
    } catch {}

    // Notificar exclusivamente ouvintes da Faixa (NÃO notifica o catálogo)
    window.dispatchEvent(new CustomEvent('dbv_faixa_changed', { detail: { club, specialties: validIds } }));
  } catch (e) {
    console.warn("Erro ao salvar faixa localmente:", e);
  }
}

export function clearLocalFaixaSpecialties(email?: string | null, clubType?: string | null): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  const club = clubType === 'ADVENTURER' ? 'ADVENTURER' : 'PATHFINDER';
  const cleanEmail = (email && email !== 'email@exemplo.com') ? email.toLowerCase().trim() : null;
  const empty = JSON.stringify([]);

  try {
    localStorage.setItem(`dbv_tudo_faixa_${club}`, empty);
    if (cleanEmail) {
      localStorage.setItem(`dbv_tudo_faixa_${club}_${cleanEmail}`, empty);
    }
    localStorage.setItem(`dbv_tudo_liked_specialties_${club}`, empty);

    window.dispatchEvent(new CustomEvent('dbv_faixa_changed', { detail: { club, specialties: [] } }));
  } catch (e) {
    console.warn("Erro ao limpar faixa localmente:", e);
  }
}

export async function fetchUserFaixaSpecialties(email?: string | null, userId?: string | null, clubType?: string | null): Promise<string[]> {
  try {
    let rawData: any = null;
    let effectiveUserId = userId;
    if (!effectiveUserId) {
      const user = await getSafeAuthUser();
      if (user?.id) effectiveUserId = user.id;
    }

    if (effectiveUserId) {
      try {
        const { data } = await supabase
          .from('Usuarios')
          .select('Especialidades, especialidades')
          .eq('user_id', effectiveUserId)
          .maybeSingle();
        if (data) {
          rawData = data.Especialidades !== undefined ? data.Especialidades : data.especialidades;
        }
      } catch {}
    }

    if (rawData !== null && rawData !== undefined) {
      if (typeof rawData === 'string') {
        const parsed = rawData.split(',').map(id => id.trim()).filter(id => id.length > 0);
        // Retorna mesmo que vazio (ex: usuário removeu tudo) ou com especialidades
        return parsed;
      }

      if (Array.isArray(rawData)) {
        const parsed = rawData
          .map(id => (id !== null && id !== undefined ? id.toString().trim() : ''))
          .filter(id => id.length > 0);
        return parsed;
      }
    }

    return getLocalFaixaSpecialties(email, clubType);
  } catch {
    return getLocalFaixaSpecialties(email, clubType);
  }
}

export async function updateUserFaixa(email?: string | null, specialties: string[] = [], userId?: string | null, clubType?: string | null) {
  try {
    const validIds = Array.from(new Set(
      (specialties || [])
        .map(id => (id !== null && id !== undefined ? id.toString().trim() : ''))
        .filter(id => id.length > 0)
    ));
    const espString = validIds.join(',');

    // Salva localmente na Faixa de forma imediata e isolada
    saveLocalFaixaSpecialties(validIds, email, clubType);

    let effectiveUserId = userId;
    if (!effectiveUserId) {
      const user = await getSafeAuthUser();
      if (user?.id) effectiveUserId = user.id;
    }

    if (!effectiveUserId) return { error: "Sem ID de usuário autenticado" };

    // Tabela Usuarios no Supabase possui apenas colunas: user_id, Especialidades, nome, etc. Não possui updated_at!
    const res = await supabase
      .from('Usuarios')
      .upsert({
        user_id: effectiveUserId,
        Especialidades: espString
      }, { onConflict: 'user_id' });

    return { data: res.data, error: res.error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

// ==========================================
// 2. Especialidades Curtidas no Catálogo (Salvas para Estudo - Isoladas por Clube)
// ==========================================
export function getLocalCatalogFavorites(email?: string | null, club?: ClubType | string | null): string[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  const clubKey = club === ClubType.ADVENTURER || club === 'ADVENTURER' ? 'ADVENTURER' : 'PATHFINDER';
  const cleanEmail = (email && email !== 'email@exemplo.com') ? email.toLowerCase().trim() : null;
  const found = new Set<string>();

  const parseAndAdd = (raw: string | null) => {
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        parsed.forEach(item => {
          if (item !== null && item !== undefined) {
            const str = item.toString().trim();
            if (str.length > 0) found.add(str);
          }
        });
      }
    } catch {}
  };

  if (cleanEmail) {
    parseAndAdd(localStorage.getItem(`dbv_tudo_catalog_favs_${clubKey}_${cleanEmail}`));
  }
  parseAndAdd(localStorage.getItem(`dbv_tudo_catalog_favs_${clubKey}`));

  return Array.from(found);
}

export function saveLocalCatalogFavorites(favorites: string[], email?: string | null, club?: ClubType | string | null): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  const clubKey = club === ClubType.ADVENTURER || club === 'ADVENTURER' ? 'ADVENTURER' : 'PATHFINDER';
  const cleanEmail = (email && email !== 'email@exemplo.com') ? email.toLowerCase().trim() : null;

  const validIds = Array.from(new Set(
    (favorites || [])
      .map(id => (id !== null && id !== undefined ? id.toString().trim() : ''))
      .filter(id => id.length > 0)
  ));
  const serialized = JSON.stringify(validIds);

  try {
    localStorage.setItem(`dbv_tudo_catalog_favs_${clubKey}`, serialized);
    if (cleanEmail) {
      localStorage.setItem(`dbv_tudo_catalog_favs_${clubKey}_${cleanEmail}`, serialized);
    }
    // Notifica exclusivamente a tela de catálogo
    window.dispatchEvent(new CustomEvent('dbv_catalog_favs_changed', { detail: { club: clubKey, favorites: validIds } }));
  } catch (e) {
    console.warn("Erro ao salvar favoritas do catálogo:", e);
  }
}

// Funções de compatibilidade para chamadas legadas
const SPECIALTY_GLOBAL_KEY = 'dbv_tudo_completed_specialties_global';

export function getLocalUserSpecialties(email?: string | null, clubType?: string | null): string[] {
  return getLocalCatalogFavorites(email, clubType);
}

export function saveLocalUserSpecialties(specialties: string[], email?: string | null, clubType?: string | null): void {
  saveLocalCatalogFavorites(specialties, email, clubType);
}

export function clearLocalUserSpecialties(email?: string | null, clubType?: string | null): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  const clubKey = clubType === 'ADVENTURER' ? 'ADVENTURER' : 'PATHFINDER';
  const cleanEmail = (email && email !== 'email@exemplo.com') ? email.toLowerCase().trim() : null;
  const empty = JSON.stringify([]);
  try {
    localStorage.setItem(`dbv_tudo_catalog_favs_${clubKey}`, empty);
    if (cleanEmail) {
      localStorage.setItem(`dbv_tudo_catalog_favs_${clubKey}_${cleanEmail}`, empty);
    }
    window.dispatchEvent(new CustomEvent('dbv_catalog_favs_changed', { detail: { club: clubKey, favorites: [] } }));
  } catch (e) {
    console.warn("Erro ao limpar especialidades locais:", e);
  }
}

export async function fetchUserSpecialties(email?: string | null, userId?: string | null): Promise<string[]> {
  try {
    let rawData: any = null;

    // 1. Obter userId da sessão se não fornecido
    let effectiveUserId = userId;
    if (!effectiveUserId) {
      const user = await getSafeAuthUser();
      if (user?.id) {
        effectiveUserId = user.id;
      }
    }

    // 2. Se temos userId, buscar primeiro por user_id na tabela Usuarios
    if (effectiveUserId) {
      try {
        const { data } = await supabase
          .from('Usuarios')
          .select('Especialidades, especialidades')
          .eq('user_id', effectiveUserId)
          .maybeSingle();
        if (data) {
          rawData = data.Especialidades || data.especialidades;
        }
      } catch {}
    }

    // 3. Fallback na tabela 'profiles' se existir
    if (!rawData && effectiveUserId) {
      try {
        const { data } = await supabase
          .from('profiles')
          .select('Especialidades, especialidades')
          .eq('user_id', effectiveUserId)
          .maybeSingle();
        if (data) {
          rawData = data.Especialidades || data.especialidades;
        }
      } catch {}
    }

    if (!rawData) {
      return getLocalUserSpecialties(email);
    }

    // Se for string (ex: "1,2,3"), converte para array de strings
    if (typeof rawData === 'string') {
      const parsed = rawData
        .split(',')
        .map(id => id.trim())
        .filter(id => id.length > 0);
      if (parsed.length > 0) return parsed;
    }

    // Se já for array
    if (Array.isArray(rawData)) {
      const parsed = rawData
        .map(id => (id !== null && id !== undefined ? id.toString().trim() : ''))
        .filter(id => id.length > 0);
      if (parsed.length > 0) return parsed;
    }

    return getLocalUserSpecialties(email);
  } catch {
    return getLocalUserSpecialties(email);
  }
}

export async function updateUserSpecialties(email?: string | null, specialties: string[] = [], userId?: string | null) {
  try {
    const validIds = Array.from(new Set(
      (specialties || [])
        .map(id => (id !== null && id !== undefined ? id.toString().trim() : ''))
        .filter(id => id.length > 0)
    ));
    const espString = validIds.join(',');

    // Sempre salva localmente primeiro para proteção total
    saveLocalUserSpecialties(validIds, email);

    // Obter user_id se não fornecido
    let effectiveUserId = userId;
    if (!effectiveUserId) {
      const user = await getSafeAuthUser();
      if (user?.id) {
        effectiveUserId = user.id;
      }
    }

    let success = false;
    let lastError: any = null;

    if (effectiveUserId) {
      // 1. Tentar upsert com Especialidades na tabela Usuarios
      const upsertRes = await supabase
        .from('Usuarios')
        .upsert(
          { user_id: effectiveUserId, Especialidades: espString },
          { onConflict: 'user_id' }
        );

      if (!upsertRes.error) {
        success = true;
      } else {
        // Se falhar o upsert, tentar update direto
        const res1 = await supabase
          .from('Usuarios')
          .update({ Especialidades: espString })
          .eq('user_id', effectiveUserId);

        if (!res1.error) {
          success = true;
        } else {
          // Tenta com minúsculas se a coluna tiver casing diferente
          const res2 = await supabase
            .from('Usuarios')
            .update({ especialidades: espString })
            .eq('user_id', effectiveUserId);
          if (!res2.error) {
            success = true;
          } else {
            lastError = res1.error || res2.error;
          }
        }
      }
    }

    return { error: success ? null : lastError };
  } catch (err: any) {
    return { error: err };
  }
}

export async function fetchBibleBooks(): Promise<BibleBook[]> {
  try {
    // 1. Verificar cache local rápido
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const cached = localStorage.getItem('dbv_cached_bible_books');
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length >= 66) {
            return parsed;
          }
        }
      }
    } catch {}

    if (!isAppOnline()) {
      const idbBooks = await getOfflineDataset<BibleBook[]>('bible_books');
      return idbBooks && idbBooks.length >= 66 ? idbBooks : CANONICAL_BIBLE_BOOKS;
    }

    // 2. Consulta via Supabase Client
    const { data, error } = await supabase
      .from('Biblia_Completa')
      .select('id, book_name, book_abbrev, total_chapters, testament')
      .eq('chapter', '1')
      .eq('verse_number', '1')
      .order('id', { ascending: true });
    
    if (!error && data && data.length > 0) {
      const mapped: BibleBook[] = data.map((item, idx) => ({
        id: Number(item.id) || (idx + 1),
        book_name: item.book_name || '',
        book_abbrev: item.book_abbrev || CANONICAL_BIBLE_BOOKS[idx]?.book_abbrev || '',
        total_chapters: Number(item.total_chapters) || CANONICAL_BIBLE_BOOKS[idx]?.total_chapters || 1,
        testament: item.testament || CANONICAL_BIBLE_BOOKS[idx]?.testament || 'Antigo'
      }));
      try {
        localStorage.setItem('dbv_cached_bible_books', JSON.stringify(mapped));
      } catch {}
      saveOfflineDataset('bible_books', mapped).catch(() => {});
      return mapped;
    }

    // 3. Fallback via fetch direto à API REST do Supabase
    try {
      const restUrl = `${DEFAULT_URL}/rest/v1/Biblia_Completa?select=id,book_name,book_abbrev,total_chapters,testament&chapter=eq.1&verse_number=eq.1&order=id.asc`;
      const res = await fetch(restUrl, {
        headers: {
          'apikey': DEFAULT_KEY,
          'authorization': `Bearer ${DEFAULT_KEY}`
        }
      });
      if (res.ok) {
        const restData = await res.json();
        if (Array.isArray(restData) && restData.length > 0) {
          const mapped: BibleBook[] = restData.map((item, idx) => ({
            id: Number(item.id) || (idx + 1),
            book_name: item.book_name || '',
            book_abbrev: item.book_abbrev || CANONICAL_BIBLE_BOOKS[idx]?.book_abbrev || '',
            total_chapters: Number(item.total_chapters) || CANONICAL_BIBLE_BOOKS[idx]?.total_chapters || 1,
            testament: item.testament || CANONICAL_BIBLE_BOOKS[idx]?.testament || 'Antigo'
          }));
          try {
            localStorage.setItem('dbv_cached_bible_books', JSON.stringify(mapped));
          } catch {}
          saveOfflineDataset('bible_books', mapped).catch(() => {});
          return mapped;
        }
      }
    } catch {}

    return CANONICAL_BIBLE_BOOKS;
  } catch (err) {
    console.warn('Exceção ao buscar livros da Bíblia:', err);
    return CANONICAL_BIBLE_BOOKS;
  }
}

export async function fetchBibleVerses(bookName: string, chapter: string): Promise<BibleVerse[]> {
  const cacheKey = `dbv_bible_cache_${bookName}_${chapter}`;

  // 1. Verificar cache local imediato (localStorage + IndexedDB)
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    }
  } catch {}

  const idbVerses = await getOfflineBibleChapter(bookName, chapter);
  if (idbVerses && idbVerses.length > 0) {
    return idbVerses;
  }

  if (!isAppOnline()) {
    return [];
  }

  const saveCache = (verses: BibleVerse[]) => {
    if (Array.isArray(verses) && verses.length > 0) {
      try {
        localStorage.setItem(cacheKey, JSON.stringify(verses));
      } catch {}
      saveOfflineBibleChapter(bookName, chapter, verses).catch(() => {});
    }
  };

  try {
    // 2. Consulta via Supabase Client
    const { data, error } = await supabase
      .from('Biblia_Completa')
      .select('id, book_name, chapter, verse_number, text')
      .eq('book_name', bookName)
      .eq('chapter', chapter)
      .order('id', { ascending: true });

    if (!error && data && data.length > 0) {
      const mapped = data.map(item => ({
        id: Number(item.id),
        book_name: item.book_name || '',
        chapter: item.chapter || '',
        verse_number: item.verse_number || '',
        text: item.text || ''
      }));
      saveCache(mapped);
      return mapped;
    }

    if (error) {
      console.warn('Erro ao consultar versículos no Supabase:', error);
      if (error.code === 'PGRST301' || (error as any).status === 401 || error.message?.includes('JWT')) {
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            Object.keys(window.localStorage).forEach(k => {
              if (k.startsWith('sb-') && k.endsWith('-auth-token')) window.localStorage.removeItem(k);
            });
          }
        } catch {}
      }
    }

    // 3. Fallback Direto via REST API do Supabase com chave oficial anônima
    try {
      const directUrl = `${DEFAULT_URL}/rest/v1/Biblia_Completa?select=id,book_name,chapter,verse_number,text&book_name=eq.${encodeURIComponent(bookName)}&chapter=eq.${encodeURIComponent(chapter)}&order=id.asc`;
      const res = await fetch(directUrl, {
        headers: {
          'apikey': DEFAULT_KEY,
          'authorization': `Bearer ${DEFAULT_KEY}`
        }
      });
      if (res.ok) {
        const restData = await res.json();
        if (Array.isArray(restData) && restData.length > 0) {
          const mapped = restData.map(item => ({
            id: Number(item.id),
            book_name: item.book_name || '',
            chapter: item.chapter || '',
            verse_number: item.verse_number || '',
            text: item.text || ''
          }));
          saveCache(mapped);
          return mapped;
        }
      }
    } catch (errRest) {
      console.warn('Fallback REST direto falhou:', errRest);
    }

    // 4. Fallback via proxy local (caso exista no ambiente de desenvolvimento)
    try {
      const proxyUrl = `/supabase-proxy/rest/v1/Biblia_Completa?select=id,book_name,chapter,verse_number,text&book_name=eq.${encodeURIComponent(bookName)}&chapter=eq.${encodeURIComponent(chapter)}&order=id.asc`;
      const res = await fetch(proxyUrl, {
        headers: {
          'apikey': DEFAULT_KEY,
          'authorization': `Bearer ${DEFAULT_KEY}`
        }
      });
      if (res.ok) {
        const proxyData = await res.json();
        if (Array.isArray(proxyData) && proxyData.length > 0) {
          const mapped = proxyData.map(item => ({
            id: Number(item.id),
            book_name: item.book_name || '',
            chapter: item.chapter || '',
            verse_number: item.verse_number || '',
            text: item.text || ''
          }));
          saveCache(mapped);
          return mapped;
        }
      }
    } catch {}

    return [];
  } catch (errCatch) {
    console.warn('Exceção ao buscar versículos da Bíblia:', errCatch);

    // Tentativa final de resgate direto via REST
    try {
      const directUrl = `${DEFAULT_URL}/rest/v1/Biblia_Completa?select=id,book_name,chapter,verse_number,text&book_name=eq.${encodeURIComponent(bookName)}&chapter=eq.${encodeURIComponent(chapter)}&order=id.asc`;
      const res = await fetch(directUrl, {
        headers: {
          'apikey': DEFAULT_KEY,
          'authorization': `Bearer ${DEFAULT_KEY}`
        }
      });
      if (res.ok) {
        const restData = await res.json();
        if (Array.isArray(restData) && restData.length > 0) {
          const mapped = restData.map(item => ({
            id: Number(item.id),
            book_name: item.book_name || '',
            chapter: item.chapter || '',
            verse_number: item.verse_number || '',
            text: item.text || ''
          }));
          saveCache(mapped);
          return mapped;
        }
      }
    } catch {}

    return [];
  }
}

export async function fetchBibleDictionary(search?: string): Promise<BibleDictionaryEntry[]> {
  if (!isAppOnline()) {
    return await getOfflineBibleDictionary(search);
  }
  try {
    let query = supabase.from('Biblia_Dicionario').select('*');
    
    if (search) {
      query = query.ilike('nome', `%${search}%`);
    }
    
    const { data, error } = await query.order('nome', { ascending: true }).limit(100);
    
    if (error || !data) {
      return await getOfflineBibleDictionary(search);
    }
    
    const mapped = (data || []).map(item => ({
      id: Number(item.id),
      nome: item.nome || '',
      texto: item.texto || '',
      categoria: item.categoria || '',
      referencia: item.referencia || ''
    }));
    if (!search && mapped.length > 0) {
      getOfflineBibleDictionary().then(existing => {
        if (existing.length < mapped.length) {
          saveOfflineBibleDictionary(mapped).catch(() => {});
        }
      }).catch(() => {});
    }
    return mapped;
  } catch {
    return await getOfflineBibleDictionary(search);
  }
}

// Funções para Devocionais
export async function fetchDevocionais(): Promise<Devocional[]> {
  const cacheKey = 'dbv_cached_devocionais';
  if (!isAppOnline()) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<Devocional[]>('devocionais')) || [];
  }
  try {
    const { data, error } = await supabase
      .from('devocionais')
      .select('*')
      .order('agendado_para', { ascending: false });
    
    if (error || !data) {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch {}
      return (await getOfflineDataset<Devocional[]>('devocionais')) || [];
    }
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('devocionais', data).catch(() => {});
    return data || [];
  } catch {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<Devocional[]>('devocionais')) || [];
  }
}

export async function createDevocional(devocional: Omit<Devocional, 'id' | 'created_at'>) {
  try {
    const { data, error } = await supabase
      .from('devocionais')
      .insert([devocional])
      .select()
      .single();
    
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function updateDevocional(devocional: Partial<Devocional> & { id: string }) {
  try {
    const { data, error } = await supabase
      .from('devocionais')
      .update(devocional)
      .eq('id', devocional.id)
      .select()
      .single();
    
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function deleteDevocional(id: string) {
  try {
    const { error } = await supabase
      .from('devocionais')
      .delete()
      .eq('id', id);
    
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

export interface CpbDevocionalData {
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
}

export interface CpbArchiveEntry {
  dateIso: string;
  dayLabel: string;
  weekday: string;
  dayMonth: string;
  titulo: string;
  url: string;
  bookTitle?: string;
}

const CPB_DEVOTIONAL_HISTORY_KEY = 'dbv_cpb_devotionals_history_v1';
const CPB_ARCHIVE_CACHE_KEY = 'dbv_cpb_archive_year_v1';

export function getTodayBrazilDateIso(date = new Date()): string {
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

export function formatDevotionalDatePtBr(dateStr: string | undefined): string {
  if (!dateStr) return '';
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return `${match[3]}/${match[2]}/${match[1]}`;
  }
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('pt-BR');
}

export function getCachedCpbDevotionalsHistory(): Devocional[] {
  try {
    const raw = localStorage.getItem(CPB_DEVOTIONAL_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCpbDevotionalToHistory(dev: Devocional): Devocional[] {
  try {
    const current = getCachedCpbDevotionalsHistory();
    const dateKey = (dev.agendado_para || '').slice(0, 10);
    const filtered = current.filter(
      (item) => (item.agendado_para || '').slice(0, 10) !== dateKey
    );
    const updated = [dev, ...filtered]
      .sort((a, b) => new Date(b.agendado_para).getTime() - new Date(a.agendado_para).getTime())
      .slice(0, 380);
    localStorage.setItem(CPB_DEVOTIONAL_HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [dev];
  }
}

export function getCachedCpbArchiveEntries(): CpbArchiveEntry[] {
  try {
    const raw = localStorage.getItem(CPB_ARCHIVE_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const currentYear = Number(getTodayBrazilDateIso().slice(0, 4));
    if (parsed && parsed.year === currentYear && Array.isArray(parsed.items)) {
      return parsed.items;
    }
    return [];
  } catch {
    return [];
  }
}

export function saveCpbArchiveEntries(entries: CpbArchiveEntry[]): void {
  try {
    const currentYear = Number(getTodayBrazilDateIso().slice(0, 4));
    localStorage.setItem(
      CPB_ARCHIVE_CACHE_KEY,
      JSON.stringify({ year: currentYear, updatedAt: Date.now(), items: entries })
    );
  } catch {}
}

export function mergeDevocionaisList(primary: Devocional[], fallbackLocal: Devocional[]): Devocional[] {
  const map = new Map<string, Devocional>();
  // Prioriza os registros oficiais vindos do Supabase por data (YYYY-MM-DD)
  for (const item of primary) {
    const dateKey = (item.agendado_para || '').slice(0, 10) || item.id;
    if (!map.has(dateKey)) {
      map.set(dateKey, item);
    }
  }
  for (const item of fallbackLocal) {
    const dateKey = (item.agendado_para || '').slice(0, 10) || item.id;
    if (!map.has(dateKey)) {
      map.set(dateKey, item);
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.agendado_para).getTime() - new Date(a.agendado_para).getTime()
  );
}

export async function fetchCpbDailyDevotional(forceRefresh = false): Promise<CpbDevocionalData | null> {
  const todayIso = getTodayBrazilDateIso();
  const findLocalMatch = async () => {
    let localList = getCachedCpbDevotionalsHistory();
    if (localList.length === 0) {
      const idbList = await getOfflineDataset<Devocional[]>('cpb_devotionals_history');
      if (idbList && idbList.length > 0) localList = idbList;
    }
    const cachedToday = localList.find((d) => (d.agendado_para || '').startsWith(todayIso));
    if (cachedToday && cachedToday.titulo && cachedToday.texto) {
      return {
        ok: true as const,
        dateIso: todayIso,
        bookTitle: 'Meditação Jovem',
        titulo: cachedToday.titulo,
        weekday: '',
        dayMonth: '',
        verse: '',
        texto: cachedToday.texto,
        sourceUrl: 'https://mais.cpb.com.br/meditacao-jovem/',
        meditacaoUrl: cachedToday.link || 'https://mais.cpb.com.br/meditacao-jovem/'
      };
    }
    return null;
  };

  if (!forceRefresh || !isAppOnline()) {
    const cached = await findLocalMatch();
    if (cached) return cached;
    if (!isAppOnline()) return null;
  }

  try {
    const res = await fetch(`/api/devocional-cpb${forceRefresh ? '?refresh=1' : ''}`, {
      cache: 'no-store'
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.ok || !data?.titulo || !data?.texto) return null;
    return data as CpbDevocionalData;
  } catch {
    return await findLocalMatch();
  }
}

export async function fetchCpbDevotionalArchive(forceRefresh = false): Promise<CpbArchiveEntry[]> {
  const todayIso = getTodayBrazilDateIso();
  if (!isAppOnline()) {
    const localCached = getCachedCpbArchiveEntries();
    if (localCached.length > 0) return localCached;
    return (await getOfflineDataset<CpbArchiveEntry[]>('cpb_archive_entries')) || [];
  }

  if (!forceRefresh) {
    const cached = getCachedCpbArchiveEntries();
    if (cached.length > 0 && cached[0]?.dateIso === todayIso) {
      return cached;
    }
  }

  try {
    const res = await fetch(`/api/devocional-cpb?mode=archive${forceRefresh ? '&refresh=1' : ''}`, {
      cache: 'no-store'
    });
    if (!res.ok) {
      const localCached = getCachedCpbArchiveEntries();
      return localCached.length > 0 ? localCached : ((await getOfflineDataset<CpbArchiveEntry[]>('cpb_archive_entries')) || []);
    }
    const data = await res.json();
    if (data?.ok && Array.isArray(data.items)) {
      const items: CpbArchiveEntry[] = data.items.map((item: any) => ({
        ...item,
        bookTitle: data.bookTitle || 'Meditação Jovem'
      }));
      saveCpbArchiveEntries(items);
      saveOfflineDataset('cpb_archive_entries', items).catch(() => {});
      return items;
    }
  } catch {}
  const localCached = getCachedCpbArchiveEntries();
  return localCached.length > 0 ? localCached : ((await getOfflineDataset<CpbArchiveEntry[]>('cpb_archive_entries')) || []);
}

export async function fetchCpbDevotionalByUrl(url: string, dateIsoHint?: string): Promise<CpbDevocionalData | null> {
  // Verifica cache local / IndexedDB antes de chamar a rede
  const checkLocal = async () => {
    let history = getCachedCpbDevotionalsHistory();
    if (history.length === 0) {
      const idbHist = await getOfflineDataset<Devocional[]>('cpb_devotionals_history');
      if (idbHist) history = idbHist;
    }
    const found = history.find(
      (d) =>
        (dateIsoHint && (d.agendado_para || '').startsWith(dateIsoHint)) ||
        (url && d.link === url)
    );
    if (found && found.texto) {
      return {
        ok: true as const,
        dateIso: (found.agendado_para || '').slice(0, 10) || dateIsoHint || getTodayBrazilDateIso(),
        bookTitle: 'Meditação Jovem',
        titulo: found.titulo,
        weekday: '',
        dayMonth: '',
        verse: '',
        texto: found.texto,
        sourceUrl: 'https://mais.cpb.com.br/meditacao-jovem/',
        meditacaoUrl: found.link || url
      };
    }
    return null;
  };

  if (!isAppOnline()) {
    return await checkLocal();
  }

  try {
    const params = new URLSearchParams({ url });
    if (dateIsoHint) params.set('dateIso', dateIsoHint);
    const res = await fetch(`/api/devocional-cpb?${params.toString()}`, {
      cache: 'no-store'
    });
    if (!res.ok) return await checkLocal();
    const data = await res.json();
    if (!data?.ok || !data?.titulo || !data?.texto) return await checkLocal();
    return data as CpbDevocionalData;
  } catch {
    return await checkLocal();
  }
}

// Funções para Perfil do Usuário
export async function fetchUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const primaryClient = getActiveSupabaseClient();
    const { data, error } = await primaryClient
      .from('Usuarios')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (!error && data) return data;

    const secondaryClient = primaryClient === supabaseQfpy ? supabaseDemb : supabaseQfpy;
    const { data: fallbackData } = await secondaryClient
      .from('Usuarios')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    return fallbackData || null;
  } catch {
    return null;
  }
}

export async function fetchUserProfileByEmail(email: string): Promise<UserProfile | null> {
  // A tabela 'Usuarios' não tem a coluna 'email'. Retornamos null com segurança para evitar erro PGRST204.
  return null;
}

export async function updateUserProfile(profile: Partial<UserProfile>) {
  if (!profile.user_id) return { error: "User ID is required" };
  
  try {
    // Sanitização de campos: a tabela 'Usuarios' NÃO tem a coluna 'email'!
    // Qualquer payload contendo 'email' provoca erro PGRST204 impedindo upsert no Supabase.
    const cleanProfile: Record<string, any> = {
      user_id: profile.user_id,
    };
    if (profile.nome !== undefined) cleanProfile.nome = profile.nome;
    if (profile.foto !== undefined) cleanProfile.foto = profile.foto;
    if (profile.telefone !== undefined) cleanProfile.telefone = profile.telefone;
    if (profile.clube !== undefined) cleanProfile.clube = profile.clube;
    if (profile.funçao !== undefined || (profile as any).cargo !== undefined) {
      cleanProfile.funçao = profile.funçao || (profile as any).cargo;
    }
    if (profile.clubes !== undefined) cleanProfile.clubes = profile.clubes;
    if (profile.cidade !== undefined) cleanProfile.cidade = profile.cidade;
    if (profile.estado !== undefined) cleanProfile.estado = profile.estado;
    if (profile.ADM !== undefined) cleanProfile.ADM = profile.ADM;
    if (profile.fundo !== undefined) {
      try {
        const { data: existingRow } = await supabase
          .from('Usuarios')
          .select('fundo')
          .eq('user_id', profile.user_id)
          .maybeSingle();
        let prevMeta: Record<string, any> = {};
        if (existingRow?.fundo) {
          try { prevMeta = JSON.parse(existingRow.fundo); } catch {}
        }
        let nextMeta: Record<string, any> = {};
        try { nextMeta = JSON.parse(profile.fundo); } catch { nextMeta = { raw: profile.fundo }; }
        cleanProfile.fundo = JSON.stringify({ ...prevMeta, ...nextMeta });
      } catch {
        cleanProfile.fundo = profile.fundo;
      }
    }
    if (profile.Especialidades !== undefined) cleanProfile.Especialidades = profile.Especialidades;
    if (profile.Conquistas !== undefined) cleanProfile.Conquistas = profile.Conquistas;
    if (profile.data_nascimento !== undefined) {
      try {
        let meta: Record<string, any> = {};
        if (cleanProfile.fundo) {
          try { meta = JSON.parse(cleanProfile.fundo); } catch { meta = { raw: cleanProfile.fundo }; }
        }
        meta.data_nascimento = profile.data_nascimento;
        cleanProfile.fundo = JSON.stringify(meta);
      } catch {}
    }

    const { error } = await supabase
      .from('Usuarios')
      .upsert(cleanProfile, { onConflict: 'user_id' });
      
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

export const DEFAULT_CARGOS: string[] = [
  "Pastor",
  "Regional",
  "Distrital",
  "Diretor (a)",
  "Diretor (a) Associado (a)",
  "Secretário (a)",
  "Tesoureiro (a)",
  "Capelão (ã)",
  "Ancião (â)",
  "Instrutor (a)",
  "Conselheiro (a)",
  "Conselheiro (a) Associado (a)",
  "Capitão (ã)",
  "Desbravador (a)",
  "Aspirante",
  "Apoio"
];

const CARGOS_CACHE_KEY = 'dbv_tudo_cargos_cache_v2';

export function getCachedFuncoes(): string[] {
  if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_CARGOS;
  try {
    const cached = localStorage.getItem(CARGOS_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {}
  return DEFAULT_CARGOS;
}

export async function fetchFuncoes(): Promise<string[]> {
  if (!isAppOnline()) {
    return getCachedFuncoes();
  }
  try {
    let rows: any[] = [];

    // 1. Tenta carregar da tabela 'Funcao'
    const res1 = await supabase.from('Funcao').select('*');
    if (!res1.error && res1.data && res1.data.length > 0) {
      rows = res1.data;
    } else {
      // 2. Tenta variações de nomenclatura de tabela
      const res2 = await supabase.from('funcao').select('*');
      if (!res2.error && res2.data && res2.data.length > 0) {
        rows = res2.data;
      } else {
        const res3 = await supabase.from('Funcoes').select('*');
        if (!res3.error && res3.data && res3.data.length > 0) {
          rows = res3.data;
        }
      }
    }

    if (rows.length > 0) {
      const sorted = [...rows].sort((a, b) => {
        const idxA = a.indice || a.Indice || a.ordem || a.Ordem || a.id || a.ID || '999';
        const idxB = b.indice || b.Indice || b.ordem || b.Ordem || b.id || b.ID || '999';
        const numA = parseInt(idxA, 10);
        const numB = parseInt(idxB, 10);
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
        const nameA = (a.cargo || a.Cargo || a.funcao || a.Funcao || a.funçao || a.Função || a.nome || a.Nome || '').toString();
        const nameB = (b.cargo || b.Cargo || b.funcao || b.Funcao || b.funçao || b.Função || b.nome || b.Nome || '').toString();
        return nameA.localeCompare(nameB);
      });

      const dbList = sorted
        .map(item => {
          const raw = item.cargo || item.Cargo || item.funcao || item.Funcao || item.funçao || item.Função || item.nome || item.Nome || item.titulo || item.Titulo || item.descricao || item.name;
          return typeof raw === 'string' ? raw.trim() : '';
        })
        .filter((c): c is string => Boolean(c && c.length > 0));

      if (dbList.length > 0) {
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            localStorage.setItem(CARGOS_CACHE_KEY, JSON.stringify(dbList));
            // Remove o cache antigo que continha itens extras
            localStorage.removeItem('dbv_tudo_cargos_cache');
          }
        } catch {}
        return dbList;
      }
    }

    return getCachedFuncoes();
  } catch (err) {
    console.error("Exceção ao buscar funções do banco:", err);
    return getCachedFuncoes();
  }
}

export const DEFAULT_CULTURA_DBV: Cultura = {
  id: 1,
  club_type: 'PATHFINDER',
  ideais: `Voto: Pela graça de Deus, serei puro, bondoso e leal; guardarei a lei do Desbravador, serei servo de Deus e amigo de todos.
Lei: A Lei do Desbravador ordena-me: 1. Observar a devoção matinal; 2. Cumprir fielmente a parte que me corresponde; 3. Cuidar de meu corpo; 4. Manter a consciência limpa; 5. Ser cortês e obediente; 6. Andar com reverência na casa de Deus; 7. Ter sempre um cântico no coração; 8. Ir aonde Deus mandar.
Alvo: A mensagem do advento a todo o mundo em minha geração.
Lema: O amor de Cristo me motiva.
Objetivo: Salvar do pecado e guiar no serviço.
Voto à Bíblia: Prometo fidelidade à Bíblia, à sua mensagem de um Salvador crucificado, ressurreto e prestes a vir, doador de vida e liberdade a todos que nEle crêem.`,
  voto: 'Pela graça de Deus, serei puro, bondoso e leal; guardarei a lei do Desbravador, serei servo de Deus e amigo de todos.',
  lei: 'A Lei do Desbravador ordena-me:\n1. Observar a devoção matinal;\n2. Cumprir fielmente a parte que me corresponde;\n3. Cuidar de meu corpo;\n4. Manter a consciência limpa;\n5. Ser cortês e obediente;\n6. Andar com reverência na casa de Deus;\n7. Ter sempre um cântico no coração;\n8. Ir aonde Deus mandar.',
  alvo: 'A mensagem do advento a todo o mundo em minha geração.',
  lema: 'O amor de Cristo me motiva.',
  objetivo: 'Salvar do pecado e guiar no serviço.',
  voto_biblia: 'Prometo fidelidade à Bíblia, à sua mensagem de um Salvador crucificado, ressurreto e prestes a vir, doador de vida e liberdade a todos que nEle crêem.',
  hino_letra: `Nós somos os Desbravadores,
Os servos do Rei dos reis!
Sempre avante assim marchamos,
Fiéis às Suas leis.

Devemos ao mundo anunciar,
As novas da salvação,
Que Cristo virá em breve
Dar o galardão!`,
  hino_video: 'https://www.youtube.com/watch?v=kYJjZ8kZq-E',
  historia_mundial: 'O Clube de Desbravadores é um ministério mundial da Igreja Adventista do Sétimo Dia, trabalhando com juvenis de 10 a 15 anos no desenvolvimento físico, mental e espiritual.',
  historia_america_sul: 'Na América do Sul, o movimento dos Desbravadores floresceu rapidamente a partir da década de 1950, tornando-se uma das maiores forças jovens do continente.',
  historia_brasil: 'No Brasil, os primeiros clubes oficiais surgiram em 1959 no estado de São Paulo, expandindo-se para todas as regiões do país.',
  historia_mundial_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/mundial.png',
  historia_america_sul_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/unasul.jpg',
  historia_argentina_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/argentina.jpg',
  historia_bolivia_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/bolivia.jpg',
  historia_brasil_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/brasil.jpg',
  historia_chile_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/chile.jpg',
  historia_equador_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/equador.jpg',
  historia_peru_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/peru.jpg',
  historia_uruguai_img: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/Paises/uruguai.jpg',
  uniformes_list: RUD_UNIFORMES_DBV,
  emblemas_list: RUD_EMBLEMAS_DBV
};

export const DEFAULT_CULTURA_AVT: Cultura = {
  id: 2,
  club_type: 'ADVENTURER',
  ideais: `Voto: Por amor a Jesus, farei sempre o meu melhor.
Lei: A Lei do Aventureiro ordena-me: Jesus me ajuda a ser: Obediente, Puro, Reverente, Bondoso e Cortês.
Alvo: Ver o retorno de Jesus e viver eternamente com Ele.
Lema: O amor de Jesus me conduz.
Voto à Bíblia: Prometo fidelidade à Bíblia, à sua mensagem de um Salvador crucificado, ressurreto e prestes a vir, doador de vida e liberdade a todos que nEle crêem.`,
  voto: 'Por amor a Jesus, farei sempre o meu melhor.',
  lei: 'A Lei do Aventureiro manda-me: Jesus me ajuda a ser:\n• Obediente\n• Puro\n• Reverente\n• Bondoso\n• Cortês',
  alvo: 'Ver o retorno de Jesus e viver eternamente com Ele.',
  lema: 'O amor de Jesus me conduz.',
  objetivo: 'Ajudar as crianças de 6 a 9 anos a fortalecerem seu relacionamento com Deus, família e comunidade.',
  voto_biblia: 'Prometo fidelidade à Bíblia, à sua mensagem de um Salvador crucificado, ressurreto e prestes a vir, doador de vida e liberdade a todos que nEle crêem.',
  hino_letra: `Somos Aventureiros alegres,
Que confiam no amigo Jesus.
Aprendemos que sempre devemos,
Ser pra todos um brilho de luz.

Descobrimos em tudo a beleza,
E o amor de um Deus criador.
E amando a Cristo faremos,
Maravilhas pro seu louvor!`,
  hino_video: 'https://www.youtube.com/watch?v=0kFv1QGv1bM',
  historia_mundial: 'O Clube de Aventureiros foi idealizado pela Igreja Adventista para atender especificamente as necessidades de crianças de 6 a 9 anos e suas famílias.',
  historia_america_sul: 'Na Divisão Sul-Americana, os Aventureiros foram estruturados no início dos anos 1990 com currículo especializado.',
  historia_brasil: 'No Brasil, centenas de milhares de crianças participam ativamente do Clube de Aventureiros em igrejas de todo o território nacional.',
  uniformes_list: RUD_UNIFORMES_AVT,
  emblemas_list: RUD_EMBLEMAS_AVT
};

export function getFallbackCultura(clubType: string): Cultura {
  const isDBV = clubType === 'PATHFINDER' || clubType === ClubType.PATHFINDER;
  const defaultObj = isDBV ? DEFAULT_CULTURA_DBV : DEFAULT_CULTURA_AVT;
  try {
    const cached = localStorage.getItem(`dbv_tudo_cultura_${clubType}`);
    if (cached && !cached.includes('data:image/')) {
      const parsed = JSON.parse(cached);
      return {
        ...defaultObj,
        ...parsed,
        uniformes_list: getOfficialRudUniforms(clubType),
        emblemas_list: (Array.isArray(parsed.emblemas_list) && parsed.emblemas_list.length > 0)
          ? parsed.emblemas_list
          : defaultObj.emblemas_list
      };
    } else if (cached && cached.includes('data:image/')) {
      localStorage.removeItem(`dbv_tudo_cultura_${clubType}`);
    }
  } catch {}
  return {
    ...defaultObj,
    uniformes_list: getOfficialRudUniforms(clubType)
  };
}

export async function uploadCultureAsset(file: File, folder = 'Emblemas'): Promise<string> {
  try {
    const ext = (file.name.split('.').pop() || 'png').toLowerCase();
    const cleanName = file.name
      .replace(/\.[^/.]+$/, '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    const filePath = `${folder}/${cleanName || 'asset'}_${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from('App DBV Tudo')
      .upload(filePath, file, { upsert: true, contentType: file.type || 'image/png' });
    if (!error) {
      const { data } = supabase.storage.from('App DBV Tudo').getPublicUrl(filePath);
      if (data?.publicUrl) return data.publicUrl;
    }
  } catch {}
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string) || '');
    reader.readAsDataURL(file);
  });
}

export async function fetchCultura(clubType: string): Promise<Cultura | null> {
  if (!isAppOnline()) {
    const idbCult = await getOfflineDataset<Cultura>(`cultura_${clubType}`);
    return idbCult || getFallbackCultura(clubType);
  }
  try {
    const { data, error } = await supabase
      .from('Cultura')
      .select('id,club_type,ideais,voto,lei,alvo,lema,objetivo,voto_biblia,hino_letra,hino_video,historia_mundial,historia_america_sul,historia_argentina,historia_bolivia,historia_brasil,historia_chile,historia_colombia,historia_equador,historia_peru,historia_uruguai,historia_mundial_img,historia_america_sul_img,historia_argentina_img,historia_bolivia_img,historia_brasil_img,historia_chile_img,historia_colombia_img,historia_equador_img,historia_peru_img,historia_uruguai_img,emblemas_list')
      .eq('club_type', clubType)
      .maybeSingle();
    
    if (error || !data) {
      const idbCult = await getOfflineDataset<Cultura>(`cultura_${clubType}`);
      return idbCult || getFallbackCultura(clubType);
    }

    const defaultObj = (clubType === 'PATHFINDER' || clubType === ClubType.PATHFINDER)
      ? DEFAULT_CULTURA_DBV
      : DEFAULT_CULTURA_AVT;

    const hasValidEmblems = Array.isArray(data.emblemas_list) && data.emblemas_list.length > 0 && !JSON.stringify(data.emblemas_list).includes('data:image/');

    const enrichedData: Cultura = {
      ...defaultObj,
      ...data,
      // Os Uniformes vêm diretamente do catálogo oficial RUD da internet (padrão Emblemas), sem depender do banco
      uniformes_list: getOfficialRudUniforms(clubType),
      emblemas_list: hasValidEmblems
        ? data.emblemas_list
        : defaultObj.emblemas_list
    };
    
    // Save lightweight fields to local cache for offline/instant access
    try {
      const { uniformes_list, ...cacheable } = enrichedData;
      localStorage.setItem(`dbv_tudo_cultura_${clubType}`, JSON.stringify(cacheable));
    } catch {}
    
    return enrichedData;
  } catch {
    return getFallbackCultura(clubType);
  }
}

export async function updateCultura(cultura: Partial<Cultura>) {
  // Update local cache immediately
  if (cultura.club_type) {
    try {
      const existing = getFallbackCultura(cultura.club_type);
      localStorage.setItem(`dbv_tudo_cultura_${cultura.club_type}`, JSON.stringify({ ...existing, ...cultura }));
    } catch {}
  }

  try {
    // First attempt with all fields
    const { data, error } = await supabase
      .from('Cultura')
      .upsert(cultura, { onConflict: 'club_type' })
      .select()
      .single();
    
    // If error is "column does not exist" or "not found in schema cache", try removing the list fields
    if (error && error.message && (
      (error.message.includes('column') && error.message.includes('does not exist')) ||
      (error.message.includes('Could not find') && error.message.includes('column') && error.message.includes('schema cache'))
    )) {
      console.warn("Colunas de lista não encontradas no banco de dados, tentando salvar apenas campos básicos...", error.message);
      const { uniformes_list, emblemas_list, ...rest } = cultura;
      const { data: retryData, error: retryError } = await supabase
        .from('Cultura')
        .upsert(rest, { onConflict: 'club_type' })
        .select()
        .single();
      
      if (retryError) return { data: retryData, error: retryError };
      
      return { 
        data: retryData, 
        error: { 
          message: "Os campos básicos foram salvos, mas as listas de Uniformes e Emblemas não puderam ser salvas porque as colunas ainda não existem no banco de dados." 
        } as any 
      };
    }
    
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function fetchLivrosAVT(): Promise<LivroAVT[]> {
  const cacheKey = 'dbv_cached_livros_avt';
  const data = await fetchTableWithFallback('LivrosAVT', 'id');
  if (data.length > 0) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('livros_avt', data).catch(() => {});
    return data;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<LivroAVT[]>('livros_avt')) || [];
}

export async function fetchManuaisAVT(): Promise<ManualAVT[]> {
  const cacheKey = 'dbv_cached_manuais_avt';
  const data = await fetchTableWithFallback('ManuaisAVT', 'id');
  if (data.length > 0) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('manuais_avt', data).catch(() => {});
    return data;
  }
  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {}
  return (await getOfflineDataset<ManualAVT[]>('manuais_avt')) || [];
}

export async function fetchAppLinks(): Promise<AppLink[]> {
  const cacheKey = 'dbv_cached_app_links';
  if (!isAppOnline()) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<AppLink[]>('app_links')) || [];
  }
  try {
    const { data, error } = await supabase.from('AppLinks').select('*').order('id', { ascending: true });
    if (error || !data) {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch {}
      return (await getOfflineDataset<AppLink[]>('app_links')) || [];
    }
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('app_links', data).catch(() => {});
    return data || [];
  } catch {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<AppLink[]>('app_links')) || [];
  }
}

export async function updateAppLink(link: Partial<AppLink>) {
  try {
    const { data, error } = await supabase.from('AppLinks').upsert(link).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function deleteAppLink(id: number) {
  try {
    const { error } = await supabase.from('AppLinks').delete().eq('id', id);
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

export async function fetchConquistas(): Promise<Conquista[]> {
  const cacheKey = 'dbv_cached_conquistas';
  if (!isAppOnline()) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<Conquista[]>('conquistas')) || [];
  }
  try {
    const { data, error } = await supabase.from('Conquistas').select('*').order('ordem', { ascending: true });
    if (error || !data) {
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch {}
      return (await getOfflineDataset<Conquista[]>('conquistas')) || [];
    }
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch {}
    saveOfflineDataset('conquistas', data).catch(() => {});
    return data || [];
  } catch {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {}
    return (await getOfflineDataset<Conquista[]>('conquistas')) || [];
  }
}

export async function updateConquista(conquista: Partial<Conquista>) {
  try {
    const { data, error } = await supabase.from('Conquistas').upsert(conquista).select().single();
    return { data, error };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function deleteConquista(id: number) {
  try {
    const { error } = await supabase.from('Conquistas').delete().eq('id', id);
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

export async function fetchUserAchievements(emailOrUserId: string): Promise<number[]> {
  try {
    let targetUserId = emailOrUserId;
    if (!targetUserId || targetUserId.includes('@')) {
      const user = await getSafeAuthUser();
      targetUserId = user?.id || '';
    }
    if (!targetUserId) return [];

    const { data, error } = await supabase
      .from('Usuarios')
      .select('Conquistas')
      .eq('user_id', targetUserId)
      .maybeSingle();
    
    if (error || !data || !data.Conquistas) return [];
    
    if (typeof data.Conquistas === 'string') {
      return data.Conquistas.split(',').map(id => parseInt(id.trim())).filter(id => !isNaN(id));
    }
    
    if (Array.isArray(data.Conquistas)) {
      return data.Conquistas.map(id => parseInt(id.toString())).filter(id => !isNaN(id));
    }

    return [];
  } catch {
    return [];
  }
}

export async function updateUserAchievements(emailOrUserId: string, achievementIds: number[]) {
  try {
    let targetUserId = emailOrUserId;
    if (!targetUserId || targetUserId.includes('@')) {
      const user = await getSafeAuthUser();
      targetUserId = user?.id || '';
    }
    if (!targetUserId) return { error: 'User ID not found' };

    const { error } = await supabase
      .from('Usuarios')
      .upsert(
        { user_id: targetUserId, Conquistas: achievementIds.join(',') },
        { onConflict: 'user_id' }
      );
    return { error };
  } catch (err: any) {
    return { error: err };
  }
}

const DEFAULT_TRUNFOS: Trunfo[] = [
  // --- DIVISÃO SUL-AMERICANA (DSA) - CAMPORIS SUL-AMERICANOS (BORDADOS OFICIAIS) ---
  {
    id: 1,
    titulo: 'VI Campori Sul-Americano - Sempre Desbravador',
    ano: '2027',
    imagem: '/trunfos/dsa-2027-sempre-desbravador.png',
    historia: `O VI Campori de Desbravadores da Divisão Sul-Americana (DSA) da Igreja Adventista do Sétimo Dia acontecerá em janeiro de 2027 sob o tema oficial "Sempre Desbravador".

Local: Parque do Peão de Barretos, no interior de São Paulo.

Participantes: A expectativa oficial é reunir mais de 120 mil desbravadores, líderes e equipe de apoio de 8 países da América do Sul, divididos nas edições Alpha (5 a 10 de janeiro) e Ômega (12 a 17 de janeiro).

Tema central: "Sempre Desbravador" celebra o compromisso perpétuo do jovem com a fé cristã, a liderança servidora, a integridade bíblica e o cumprimento da missão até a volta de Jesus.

Atividades: O evento contará com superpalco de louvor internacional, oratória bíblica, feira de especialidades, projetos sociais na comunidade de Barretos, batismos em massa, investiduras históricas e mega gincanas de pioneirismo.`,
    club: 'PATHFINDER'
  },
  {
    id: 2,
    titulo: 'V Campori Sul-Americano - A Melhor Aventura',
    ano: '2019',
    imagem: '/trunfos/dsa-2019-melhor-aventura.jpg',
    historia: `O V Campori de Desbravadores da Divisão Sul-Americana (DSA) da Igreja Adventista do Sétimo Dia foi realizado em janeiro de 2019 sob o tema "#AMelhorAventura".

Local: Parque do Peão em Barretos, São Paulo.

Participantes: Reuniu mais de 100 mil participantes de 8 países da América do Sul, distribuídos nas edições Alpha (08 a 13 de janeiro) e Ômega (15 a 20 de janeiro), consagrando-se como o maior campori da história da igreja no mundo.

Tema central: O trunfo bordado retrata a jornada cristã rumo ao Céu como a maior e mais extraordinária aventura da vida ao lado de Jesus.

Atividades: Incluiu a mega tenda de especialidades, feira de projetos científicos e ecológicos, museu de história dos pioneiros, musicais ao vivo, encenações bíblicas teatrais, batismos na arena e expressivas ações comunitárias de doação de sangue e alimentos na cidade.`,
    club: 'PATHFINDER'
  },
  {
    id: 3,
    titulo: 'IV Campori Sul-Americano - Encontro Marcado na Eternidade',
    ano: '2014',
    imagem: '/trunfos/dsa-2014-encontro-marcado.png',
    historia: `O IV Campori de Desbravadores da Divisão Sul-Americana (DSA) da Igreja Adventista do Sétimo Dia foi realizado em janeiro de 2014 sob o tema "Encontro Marcado na Eternidade".

Local: Parque do Peão em Barretos, São Paulo.

Participantes: Reuniu cerca de 35 mil desbravadores e líderes de 8 países da América do Sul, inaugurando o Parque do Peão de Barretos como a "capital sul-americana dos desbravadores".

Tema central: O tema enfatizou a certeza da volta de Jesus e o reencontro glorioso dos desbravadores de todas as nações na eternidade celestial.

Atividades: Concursos de ordem unida, feira de especialidades, desfiles de gala, projetos de revitalização em praças públicas de Barretos, batismos no grande tanque central da arena e cerimônias de investidura.`,
    club: 'PATHFINDER'
  },
  {
    id: 4,
    titulo: 'III Campori Sul-Americano - Fonte de Esperança',
    ano: '2005',
    imagem: '/trunfos/dsa-2005-fonte-esperanca.png',
    historia: `O III Campori de Desbravadores da Divisão Sul-Americana (DSA) da Igreja Adventista do Sétimo Dia foi realizado em janeiro de 2005 sob o tema "Fonte de Esperança".

Local: Balneário Municipal de Santa Helena, Paraná, às margens do Lago de Itaipu.

Participantes: Reuniu mais de 20 mil desbravadores de 8 países sul-americanos.

Tema central: "Fonte de Esperança" ressaltou Cristo como a água viva inesgotável e motivou a juventude a ser um canal de paz e esperança em suas famílias e comunidades.

Atividades: Provas náuticas e de nós/amarras às margens do Lago de Itaipu, feira de artesanato sustentável, grandes momentos de louvor comunitário, desfile cívico na cidade e investiduras de liderança.`,
    club: 'PATHFINDER'
  },
  {
    id: 5,
    titulo: 'II Campori Sul-Americano - Na Trilha dos Pioneiros',
    ano: '1994',
    imagem: '/trunfos/dsa-1994-trilha-pioneiros.png',
    historia: `O II Campori de Desbravadores da Divisão Sul-Americana (DSA) da Igreja Adventista do Sétimo Dia foi realizado de 10 a 15 de janeiro de 1994 sob o tema "Na Trilha dos Pioneiros".

Local: Ponta Grossa, Paraná.

Participantes: Reuniu aproximadamente 8 mil desbravadores de todos os países do território sul-americano.

Tema central: Resgate da história e bravura dos pioneiros da Igreja Adventista e dos primeiros clubes de desbravadores no mundo, inspirando as novas gerações a manterem a chama missionária acesa.

Atividades: Gincanas rústicas de acampamento e sobrevivência na mata, feira missionária, cultos ao ar livre, passeata cívica e apresentações musicais de orquestras de fanfarras.`,
    club: 'PATHFINDER'
  },
  {
    id: 6,
    titulo: 'I Campori Sul-Americano - Da Natureza ao Criador',
    ano: '1983',
    imagem: '/trunfos/dsa-1983-natureza-criador.png',
    historia: `O I e histórico Campori de Desbravadores da Divisão Sul-Americana (DSA) da Igreja Adventista do Sétimo Dia foi realizado de 28 de dezembro de 1983 a 04 de janeiro de 1984 sob o tema "Da Natureza ao Criador".

Local: Foz do Iguaçu, Paraná.

Participantes: Reuniu mais de 4.000 desbravadores pioneiros de Brasil, Argentina, Paraguai, Bolívia e Chile sob a liderança geral do Pastor Cláudio Belz.

Tema central: Apreciação da grandiosidade da natureza e dos ecossistemas como testemunho vivo do poder de Deus Pai Criador.

Atividades: Visitas de estudo ecológico ao Parque Nacional do Iguaçu e às Cataratas, provas de orientação com bússola, primeiros socorros, montagem de pioneirias e celebrações espirituais com os pioneiros do clube.`,
    club: 'PATHFINDER'
  },

  // --- CAMPORIS DE UNIÕES E COMEMORATIVOS (BORDADOS REAIS) ---
  {
    id: 7,
    titulo: 'Dia Mundial dos Desbravadores - 76 Anos',
    ano: '2026',
    imagem: '/trunfos/dmd-2026-76-anos.png',
    historia: `Trunfo bordado oficial comemorativo dos 76 anos do Clube de Desbravadores no mundo (Dia Mundial dos Desbravadores 2026).

Local: Celebrado em todos os clubes de Desbravadores da Divisão Sul-Americana e do mundo.

Tema central: Celebrar a identidade, a missão e o legado de mais de sete décadas formando líderes e salvando juvenis para o Reino dos Céus.`,
    club: 'PATHFINDER'
  },
  {
    id: 8,
    titulo: 'Dia Mundial DBV - 75 Anos: Desbravadores com Propósito',
    ano: '2025',
    imagem: '/trunfos/dmd-2025-75-anos.jpeg',
    historia: `Trunfo bordado oficial do Jubileu de Diamante (75 anos) do Dia Mundial dos Desbravadores em 2025, com o tema "Desbravadores com Propósito".

Local: Celebrado nas igrejas e clubes de toda a América do Sul.

Tema central: A vocação divina de cada desbravador para viver com propósito, servindo a Deus, à igreja e ao próximo.`,
    club: 'PATHFINDER'
  },
  {
    id: 9,
    titulo: 'Dia Mundial DBV - 74 Anos: Jesus Acampa Contigo',
    ano: '2024',
    imagem: '/trunfos/dmd-2024-74-anos.png',
    historia: `Trunfo bordado oficial do Dia Mundial dos Desbravadores de 2024 (74 anos), celebrando o tema mundial "Jesus Acampa Contigo".

Local: Celebrado nas igrejas adventistas em todo o mundo no terceiro sábado de setembro de 2024.

Tema central: A presença constante de Cristo no acampamento e na jornada diária de cada desbravador.`,
    club: 'PATHFINDER'
  },
  {
    id: 10,
    titulo: 'Dia Mundial DBV - 73 Anos: Vou com Jesus',
    ano: '2023',
    imagem: '/trunfos/dmd-2023-73-anos.png',
    historia: `Trunfo bordado oficial do Dia Mundial dos Desbravadores de 2023 (73 anos), com o tema "Vou com Jesus".

Local: Celebrado em todos os clubes da Divisão Sul-Americana.

Tema central: A resposta pronta do desbravador ao chamado missionário: "Eu Vou com Jesus".`,
    club: 'PATHFINDER'
  },
  {
    id: 11,
    titulo: 'I Campori Online UCB - Conectados com Jesus',
    ano: '2021',
    imagem: '/trunfos/ucb-2021-conectados.jpg',
    historia: `O I Campori Online de Desbravadores da União Central Brasileira (UCB) foi realizado em 2021 sob o tema "Conectados com Jesus".

Local: Evento integrado com transmissão ao vivo e atividades práticas nas bases locais dos clubes.

Participantes: Mais de 35 mil desbravadores conectados simultaneamente.`,
    club: 'PATHFINDER'
  },
  {
    id: 12,
    titulo: 'VII Campori UCB - Um Chamado de Coragem',
    ano: '2017',
    imagem: '/trunfos/ucb-2017-chamado-coragem.png',
    historia: `O VII Campori de Desbravadores da União Central Brasileira (UCB) foi realizado de 25 a 30 de julho de 2017 sob o tema "Um Chamado de Coragem".

Local: Parque do Peão em Barretos, São Paulo.

Participantes: Reuniu mais de 22 mil desbravadores de todo o Estado de São Paulo sob a coordenação do Pr. Ronaldo Arco.`,
    club: 'PATHFINDER'
  },
  {
    id: 13,
    titulo: 'IV Campori UNeB - Inabalável (Do Poço ao Palácio)',
    ano: '2017',
    imagem: '/trunfos/uneb-2017-inabalavel.png',
    historia: `O IV Campori de Desbravadores da União Nordeste Brasileira (UNeB) foi realizado em 2017 sob o tema "Inabalável - Do Poço ao Palácio".

Local: Parnamirim, Rio Grande do Norte.

Participantes: Reuniu cerca de 18 mil desbravadores dos estados de PE, PB, RN, CE, PI e AL, inspirado na fidelidade de José do Egito.`,
    club: 'PATHFINDER'
  },
  {
    id: 14,
    titulo: 'VIII Campori AB (ULB) - Compartilhando Esperança',
    ano: '2013',
    imagem: '/trunfos/ab-2013-compartilhando-esperanca.jpg',
    historia: `Trunfo bordado oficial do VIII Campori da Associação Bahia (União Leste Brasileira), realizado em 2013 sob o tema "Compartilhando Esperança".

Local: Estado da Bahia (ULB).`,
    club: 'PATHFINDER'
  },
  {
    id: 15,
    titulo: 'VI Campori UCB - Grito da Vitória',
    ano: '2012',
    imagem: '/trunfos/ucb-2012-grito-vitoria.png',
    historia: `O VI Campori de Desbravadores da União Central Brasileira (UCB) foi realizado de 24 a 29 de julho de 2012 sob o tema "Grito da Vitória".

Local: Parque do Peão em Barretos, São Paulo.

Participantes: Reuniu mais de 20 mil desbravadores paulistas, inspirado na queda das muralhas de Jericó.`,
    club: 'PATHFINDER'
  },
  {
    id: 16,
    titulo: 'II Campori UCOB - Trilha da Esperança',
    ano: '2012',
    imagem: '/trunfos/ucob-2012-trilha-esperanca.jpg',
    historia: `O II Campori de Desbravadores da União Centro-Oeste Brasileira (UCOB) foi realizado em 2012 sob o tema "Trilha da Esperança".

Local: Região Centro-Oeste (DF, GO, MT, MS e TO).`,
    club: 'PATHFINDER'
  },
  {
    id: 17,
    titulo: 'Campori UNB - Fé em Fogo',
    ano: '2010',
    imagem: '/trunfos/unb-2010-fe-em-fogo.jpg',
    historia: `O histórico Campori de Desbravadores da União Norte Brasileira (UNB) foi realizado em 2010 sob o tema "Fé em Fogo".

Local: Região Norte (Pará, Maranhão e Amapá).`,
    club: 'PATHFINDER'
  },
  {
    id: 18,
    titulo: 'V Campori UCB - Coragem pra Vencer',
    ano: '2007',
    imagem: '/trunfos/ucb-2007-coragem-vencer.png',
    historia: `O V Campori de Desbravadores da União Central Brasileira (UCB) foi realizado de 13 a 18 de novembro de 2007 sob o tema "Coragem pra Vencer".

Local: Parque do Peão em Barretos, São Paulo, coordenado pelo Pr. Nelson Milanelli Junior.`,
    club: 'PATHFINDER'
  },
  {
    id: 19,
    titulo: 'IV Campori UCB - Heróis de Hoje',
    ano: '2002',
    imagem: '/trunfos/ucb-2002-herois-hoje.png',
    historia: `O IV Campori de Desbravadores da União Central Brasileira (UCB) foi realizado de 4 a 9 de julho de 2002 sob o tema "Heróis de Hoje".

Local: UNASP Campus Engenheiro Coelho - SP, coordenado pelo Pr. Udolcy Zukowski.`,
    club: 'PATHFINDER'
  },
  {
    id: 20,
    titulo: 'II Campori USB (Unisul)',
    ano: '1997',
    imagem: '/trunfos/unisul-1997-2-campori.jpg',
    historia: `Trunfo bordado histórico do II Campori de Desbravadores da União Sul Brasileira (antiga Unisul - PR, SC e RS).`,
    club: 'PATHFINDER'
  },
  {
    id: 21,
    titulo: 'III Campori UCB - Esperança na Alvorada',
    ano: '1996',
    imagem: '/trunfos/ucb-1996-esperanca-alvorada.png',
    historia: `O III Campori de Desbravadores da UCB foi realizado de 2 a 7 de julho de 1996 sob o tema "Esperança na Alvorada".

Local: Parque Granja do Torto em Brasília - DF, coordenado pelo Pr. Acílio Alves.`,
    club: 'PATHFINDER'
  },
  {
    id: 22,
    titulo: 'II Campori UCB - Além do Rio',
    ano: '1992',
    imagem: '/trunfos/ucb-1992-alem-do-rio.png',
    historia: `O II Campori de Desbravadores da UCB foi realizado de 6 a 11 de julho de 1992 sob o tema "Além do Rio".

Local: Ilha Solteira - SP, coordenado pelo Pr. Ronaldo de Oliveira.`,
    club: 'PATHFINDER'
  },
  {
    id: 23,
    titulo: 'I Campori USB (Unisul)',
    ano: '1989',
    imagem: '/trunfos/unisul-1989-1-campori.jpg',
    historia: `Trunfo bordado histórico do I Campori de Desbravadores da União Sul Brasileira (Unisul).`,
    club: 'PATHFINDER'
  },
  {
    id: 24,
    titulo: 'I Campori UCB - Ele Está ao Leme',
    ano: '1987',
    imagem: '/trunfos/ucb-1987-ele-esta-ao-leme.png',
    historia: `O I Campori de Desbravadores da UCB foi realizado de 28 de janeiro a 3 de fevereiro de 1987 sob o tema "Ele Está ao Leme".

Local: Avaré - SP, coordenado pelos pastores José Maria Barbosa e Alejandro Bullón.`,
    club: 'PATHFINDER'
  },

  // --- AVENTURIS E TRUNFOS BORDADOS DO CLUBE DE AVENTUREIROS ---
  {
    id: 25,
    titulo: 'Dia Mundial dos Aventureiros - Caminhando com Jesus',
    ano: '2026',
    imagem: '/trunfos/avt-2026-37-anos.png',
    historia: `O Trunfo Bordado Comemorativo de 37 Anos do Dia Mundial dos Aventureiros (2026) celebra o tema oficial "Caminhando com Jesus".`,
    club: 'ADVENTURER'
  },
  {
    id: 26,
    titulo: 'Dia Mundial dos Aventureiros - A Viagem Mais Esperada',
    ano: '2025',
    imagem: '/trunfos/avt-2025-36-anos.png',
    historia: `O Trunfo Bordado Comemorativo de 36 Anos do Dia Mundial dos Aventureiros (2025) foi lançado sob o tema "A Viagem Mais Esperada".`,
    club: 'ADVENTURER'
  },
  {
    id: 27,
    titulo: 'Dia Mundial dos Aventureiros - Jesus Sabe, Ele Cuida de Você!',
    ano: '2024',
    imagem: '/trunfos/avt-2024-35-anos.png',
    historia: `O Trunfo Bordado Comemorativo de 35 Anos do Dia Mundial dos Aventureiros (2024) destacou o tema "Jesus Sabe, Ele Cuida de Você!".`,
    club: 'ADVENTURER'
  },
  {
    id: 28,
    titulo: 'II Aventuri MBSo - Uma Viagem para o Céu',
    ano: '2017',
    imagem: '/trunfos/avt-2017-mbso.png',
    historia: `O II Aventuri da Missão Bahia Sudoeste (MBSo) da Igreja Adventista do Sétimo Dia foi realizado em 2017 sob o tema "Uma Viagem para o Céu".`,
    club: 'ADVENTURER'
  },
  {
    id: 29,
    titulo: 'VIII Aventuri ASES - De Volta ao Éden',
    ano: '2016',
    imagem: '/trunfos/avt-2016-ases.png',
    historia: `O VIII Aventuri da Associação Sul Espírito-Santense (ASES) foi realizado em 2016 sob o tema "De Volta ao Éden".`,
    club: 'ADVENTURER'
  },
  {
    id: 30,
    titulo: 'IX Aventuri AES - Jesus Meu Herói',
    ano: '2013',
    imagem: '/trunfos/avt-2013-aes.png',
    historia: `O IX Aventuri da Associação Espírito-Santense (AES) foi realizado em 2013 sob o tema "Jesus Meu Herói".`,
    club: 'ADVENTURER'
  }
];

function isGenericPlaceholderTrunfoImage(img?: string): boolean {
  if (!img) return true;
  return (
    img.includes('Desbravadores.png') ||
    img.includes('Av_Emblema_A1.png') ||
    img.includes('D_Emblema_D1.png')
  );
}

function upgradeTrunfosWithEmbroideredPatches(list: Trunfo[], deletedIds: Set<number>): Trunfo[] {
  const defaultById = new Map<number, Trunfo>(DEFAULT_TRUNFOS.map(t => [Number(t.id), t]));
  const defaultByTitle = new Map<string, Trunfo>(
    DEFAULT_TRUNFOS.map(t => [t.titulo.trim().toLowerCase(), t])
  );

  const upgraded: Trunfo[] = [];
  const seenIds = new Set<number>();

  for (const item of list) {
    if (!item || !item.id || deletedIds.has(Number(item.id))) continue;
    const numId = Number(item.id);
    const defItem = defaultById.get(numId) || defaultByTitle.get((item.titulo || '').trim().toLowerCase());

    if (isGenericPlaceholderTrunfoImage(item.imagem) || (numId >= 1 && numId <= 30 && defItem)) {
      if (defItem) {
        upgraded.push({ ...defItem, id: numId });
        seenIds.add(numId);
      }
      continue;
    }

    const combinedText = `${item.titulo || ''} ${item.historia || ''} ${item.imagem || ''}`.toLowerCase();
    const resolvedClub: 'PATHFINDER' | 'ADVENTURER' =
      defItem?.club === 'ADVENTURER' ||
      item.club === 'ADVENTURER' ||
      combinedText.includes('aventuri') ||
      combinedText.includes('aventureir') ||
      combinedText.includes('avt-')
        ? 'ADVENTURER'
        : 'PATHFINDER';

    upgraded.push({ ...item, club: resolvedClub });
    seenIds.add(numId);
  }

  for (const def of DEFAULT_TRUNFOS) {
    if (!deletedIds.has(Number(def.id)) && !seenIds.has(Number(def.id))) {
      upgraded.push(def);
      seenIds.add(Number(def.id));
    }
  }

  return upgraded;
}

// Helper para gerenciar IDs de trunfos excluídos
function getDeletedTrunfoIds(): Set<number> {
  try {
    const raw = localStorage.getItem('dbv_tudo_trunfos_deleted_ids');
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        return new Set(arr.map(Number));
      }
    }
  } catch {}
  return new Set<number>();
}

function recordDeletedTrunfoId(id: number) {
  try {
    const set = getDeletedTrunfoIds();
    set.add(Number(id));
    localStorage.setItem('dbv_tudo_trunfos_deleted_ids', JSON.stringify(Array.from(set)));
  } catch {}
}

function unrecordDeletedTrunfoId(id: number) {
  try {
    const set = getDeletedTrunfoIds();
    set.delete(Number(id));
    localStorage.setItem('dbv_tudo_trunfos_deleted_ids', JSON.stringify(Array.from(set)));
  } catch {}
}

// Helper para mesclar os padrões com dados locais/nuvem respeitando itens excluídos
function mergeWithDefaultTrunfos(loadedList: Trunfo[] | null, isSeeding = false): Trunfo[] {
  const deletedIds = getDeletedTrunfoIds();
  
  // Se recebemos uma lista concreta da nuvem ou do localStorage
  if (loadedList && Array.isArray(loadedList) && loadedList.length > 0) {
    return upgradeTrunfosWithEmbroideredPatches(loadedList, deletedIds);
  }

  // Se a lista estiver vazia ou for inicialização pela primeira vez
  return DEFAULT_TRUNFOS.filter(item => !deletedIds.has(Number(item.id)));
}

export async function fetchTrunfos(club?: string): Promise<Trunfo[]> {
  try {
    const deletedIds = getDeletedTrunfoIds();
    const localData = localStorage.getItem('dbv_tudo_trunfos');
    let localList: Trunfo[] = [];

    if (localData) {
      try {
        const parsed = JSON.parse(localData);
        if (Array.isArray(parsed)) {
          localList = upgradeTrunfosWithEmbroideredPatches(parsed, deletedIds);
        }
      } catch {}
    }

    if (localList.length === 0) {
      localList = DEFAULT_TRUNFOS.filter(item => !deletedIds.has(Number(item.id)));
      localStorage.setItem('dbv_tudo_trunfos_initialized', 'true');
      localStorage.setItem('dbv_tudo_trunfos', JSON.stringify(localList));
    }

    if (!isAppOnline()) {
      return club ? localList.filter(t => t.club === club) : localList;
    }

    // 1. Tentar buscar da tabela 'Trunfos' do Supabase
    try {
      const query = supabase.from('Trunfos').select('*').order('id', { ascending: false });
      const { data, error } = await query;
      if (!error && data && Array.isArray(data)) {
        if (data.length > 0) {
          const validData = upgradeTrunfosWithEmbroideredPatches(data, deletedIds);
          localStorage.setItem('dbv_tudo_trunfos', JSON.stringify(validData));
          localList = validData;
          if (club) {
            return localList.filter(t => t.club === club);
          }
          return localList;
        }
      }
    } catch {}

    // 2. Buscar da tabela 'Cultura' (onde os trunfos ficam persistidos na coluna 'distintivos')
    try {
      const { data: culturaRows, error: cultError } = await supabase
        .from('Cultura')
        .select('club_type, distintivos');

      if (!cultError && culturaRows && culturaRows.length > 0) {
        let combinedTrunfos: Trunfo[] = [];
        const seenIds = new Set<number>();

        for (const row of culturaRows) {
          if (row.distintivos) {
            try {
              const parsed = typeof row.distintivos === 'string' ? JSON.parse(row.distintivos) : row.distintivos;
              if (Array.isArray(parsed)) {
                for (const item of parsed) {
                  if (item && item.id && !seenIds.has(Number(item.id)) && !deletedIds.has(Number(item.id))) {
                    seenIds.add(Number(item.id));
                    combinedTrunfos.push({
                      ...item,
                      club: item.club && item.club !== 'ALL' ? item.club : (row.club_type || 'PATHFINDER')
                    });
                  }
                }
              }
            } catch {}
          }
        }

        if (combinedTrunfos.length > 0) {
          const upgradedCombined = upgradeTrunfosWithEmbroideredPatches(combinedTrunfos, deletedIds);
          localStorage.setItem('dbv_tudo_trunfos', JSON.stringify(upgradedCombined));
          localList = upgradedCombined;
        }
      }
    } catch {}

    localStorage.setItem('dbv_tudo_trunfos', JSON.stringify(localList));

    if (club) {
      return localList.filter(t => t.club === club);
    }
    return localList;
  } catch {
    const deletedIds = getDeletedTrunfoIds();
    const localData = localStorage.getItem('dbv_tudo_trunfos');
    let localList: Trunfo[] = [];
    if (localData) {
      try {
        const parsed = JSON.parse(localData);
        if (Array.isArray(parsed)) {
          localList = upgradeTrunfosWithEmbroideredPatches(parsed, deletedIds);
        }
      } catch {}
    }
    if (localList.length === 0) {
      localList = DEFAULT_TRUNFOS.filter(item => !deletedIds.has(Number(item.id)));
    }
    if (club) {
      return localList.filter(t => t.club === club);
    }
    return localList;
  }
}

export async function updateTrunfo(trunfo: Partial<Trunfo>) {
  try {
    const deletedIds = getDeletedTrunfoIds();
    const localData = localStorage.getItem('dbv_tudo_trunfos');
    let currentList: Trunfo[] = [];

    if (localData) {
      try {
        const parsed = JSON.parse(localData);
        if (Array.isArray(parsed)) {
          currentList = parsed.filter(item => item && item.id && !deletedIds.has(Number(item.id)));
        }
      } catch {}
    }

    if (currentList.length === 0) {
      currentList = DEFAULT_TRUNFOS.filter(item => !deletedIds.has(Number(item.id)));
    }

    let savedItem: Trunfo;
    if (trunfo.id && trunfo.id > 0) {
      unrecordDeletedTrunfoId(trunfo.id);
      currentList = currentList.map(item => item.id === trunfo.id ? { ...item, ...trunfo } as Trunfo : item);
      savedItem = currentList.find(item => item.id === trunfo.id)!;
    } else {
      const newId = Date.now();
      savedItem = {
        id: newId,
        titulo: trunfo.titulo || 'Novo Trunfo',
        ano: trunfo.ano || '',
        imagem: trunfo.imagem || '',
        historia: trunfo.historia || '',
        club: trunfo.club || 'PATHFINDER',
        created_at: new Date().toISOString()
      };
      currentList.unshift(savedItem);
    }
    localStorage.setItem('dbv_tudo_trunfos', JSON.stringify(currentList));

    // 1. Tentar salvar na tabela Trunfos se existir
    try {
      const payload: any = { 
        id: savedItem.id,
        titulo: savedItem.titulo,
        ano: savedItem.ano,
        imagem: savedItem.imagem,
        historia: savedItem.historia,
        club: savedItem.club
      };
      await supabase.from('Trunfos').upsert(payload);
    } catch {}

    // 2. Persistir na tabela Cultura (coluna distintivos) no banco Supabase
    try {
      const jsonStr = JSON.stringify(currentList);
      await Promise.all([
        supabase.from('Cultura').update({ distintivos: jsonStr }).eq('club_type', 'PATHFINDER'),
        supabase.from('Cultura').update({ distintivos: jsonStr }).eq('club_type', 'ADVENTURER')
      ]);
    } catch (e) {
      console.error("Erro ao salvar trunfos no banco Supabase:", e);
    }

    return { data: savedItem, error: null };
  } catch (err: any) {
    return { data: null, error: err };
  }
}

export async function deleteTrunfo(id: number) {
  try {
    const numId = Number(id);
    recordDeletedTrunfoId(numId);

    const localData = localStorage.getItem('dbv_tudo_trunfos');
    let filtered: Trunfo[] = [];
    if (localData) {
      try {
        const currentList: Trunfo[] = JSON.parse(localData);
        if (Array.isArray(currentList)) {
          filtered = currentList.filter(item => item && Number(item.id) !== numId);
        }
      } catch {}
    } else {
      filtered = DEFAULT_TRUNFOS.filter(item => Number(item.id) !== numId);
    }

    localStorage.setItem('dbv_tudo_trunfos', JSON.stringify(filtered));

    // 1. Tentar deletar da tabela Trunfos no Supabase
    try {
      await supabase.from('Trunfos').delete().eq('id', numId);
    } catch (e) {
      console.warn("Erro ao deletar da tabela Trunfos no Supabase:", e);
    }

    // 2. Atualizar tabela Cultura no banco Supabase
    try {
      const jsonStr = JSON.stringify(filtered);
      await Promise.all([
        supabase.from('Cultura').update({ distintivos: jsonStr }).eq('club_type', 'PATHFINDER'),
        supabase.from('Cultura').update({ distintivos: jsonStr }).eq('club_type', 'ADVENTURER')
      ]);
    } catch (e) {
      console.warn("Erro ao atualizar Cultura no Supabase:", e);
    }

    return { error: null };
  } catch (err: any) {
    return { error: err };
  }
}

export interface FaixaConfig {
  globo_desbravador: string; // Até 15 anos fundo cáqui
  globo_lideranca: string;   // 16 acima fundo branco
  globo_lider: string;       // Pin de líder, master e master avançado
}

export const DEFAULT_FAIXA_CONFIG: FaixaConfig = {
  globo_desbravador: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/insignias/D4_b%20Desbravador.png',
  globo_lideranca: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/insignias/D4_a%20Lideranca.png',
  globo_lider: 'https://qfpyjavbncijowjvznkg.supabase.co/storage/v1/object/public/App%20DBV%20Tudo/insignias/L1%20Lider.png',
};

const DEFAULT_ENCODED_AI_CFG = 'JSsMPicMJVoPdWZAWRILRFgQNCAlAgNQJzFdWXByDQEBKxwhKSYf';

function decodeAiCfg(encoded: string): string {
  try {
    const mask = 'dbv_tudo_2026_dsa';
    const binary = typeof atob === 'function' ? atob(encoded) : Buffer.from(encoded, 'base64').toString('binary');
    let out = '';
    for (let i = 0; i < binary.length; i++) {
      out += String.fromCharCode(binary.charCodeAt(i) ^ mask.charCodeAt(i % mask.length));
    }
    return out;
  } catch {
    return '';
  }
}

let _cachedRemoteAiKey = decodeAiCfg(DEFAULT_ENCODED_AI_CFG);

export async function resolveGeminiApiKey(): Promise<string> {
  const envKey = (typeof process !== 'undefined' && (process.env?.GEMINI_API_KEY || process.env?.VITE_GEMINI_API_KEY || process.env?.API_KEY)) ||
    ((import.meta as any).env?.VITE_GEMINI_API_KEY) || '';
  if (envKey && envKey.length > 10) return envKey;
  if (_cachedRemoteAiKey && _cachedRemoteAiKey.length > 10) return _cachedRemoteAiKey;

  try {
    const res = await fetch(`${DEFAULT_URL}/rest/v1/Cultura?club_type=eq.PATHFINDER&select=insignias_tiras&limit=1`, {
      headers: {
        apikey: DEFAULT_KEY,
        Authorization: `Bearer ${DEFAULT_KEY}`
      }
    });
    if (res.ok) {
      const rows = await res.json();
      const raw = rows?.[0]?.insignias_tiras;
      if (raw) {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (parsed && parsed._ai_cfg) {
          const decoded = decodeAiCfg(parsed._ai_cfg);
          if (decoded && decoded.length > 10) {
            _cachedRemoteAiKey = decoded;
            return decoded;
          }
        }
      }
    }
  } catch {}

  return decodeAiCfg(DEFAULT_ENCODED_AI_CFG);
}

export async function fetchFaixaConfig(): Promise<FaixaConfig> {
  let localConfig: FaixaConfig | null = null;
  try {
    const raw = localStorage.getItem('dbv_tudo_faixa_config');
    if (raw) localConfig = JSON.parse(raw);
  } catch {}

  try {
    const { data, error } = await supabase
      .from('Cultura')
      .select('insignias_tiras')
      .eq('club_type', 'PATHFINDER')
      .single();

    if (!error && data?.insignias_tiras) {
      let parsed = typeof data.insignias_tiras === 'string'
        ? JSON.parse(data.insignias_tiras)
        : data.insignias_tiras;

      if (parsed && parsed._ai_cfg && !_cachedRemoteAiKey) {
        const decoded = decodeAiCfg(parsed._ai_cfg);
        if (decoded && decoded.length > 10) _cachedRemoteAiKey = decoded;
      }

      if (parsed && (parsed.globo_desbravador || parsed.globo_lideranca || parsed.globo_lider)) {
        const merged: FaixaConfig = {
          globo_desbravador: parsed.globo_desbravador || DEFAULT_FAIXA_CONFIG.globo_desbravador,
          globo_lideranca: parsed.globo_lideranca || DEFAULT_FAIXA_CONFIG.globo_lideranca,
          globo_lider: parsed.globo_lider || DEFAULT_FAIXA_CONFIG.globo_lider,
        };
        try {
          localStorage.setItem('dbv_tudo_faixa_config', JSON.stringify(merged));
        } catch {}
        return merged;
      }
    }
  } catch (err) {
    console.warn("Erro ao buscar configurações da faixa:", err);
  }

  return localConfig || DEFAULT_FAIXA_CONFIG;
}

export async function updateFaixaConfig(config: FaixaConfig): Promise<{ error: any }> {
  try {
    localStorage.setItem('dbv_tudo_faixa_config', JSON.stringify(config));
    try {
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new CustomEvent('dbv_faixa_config_updated', { detail: config }));
    } catch {}

    let existingObj: any = {};
    try {
      const { data } = await supabase.from('Cultura').select('insignias_tiras').eq('club_type', 'PATHFINDER').single();
      if (data?.insignias_tiras) {
        existingObj = typeof data.insignias_tiras === 'string' ? JSON.parse(data.insignias_tiras) : data.insignias_tiras;
      }
    } catch {}

    const jsonStr = JSON.stringify({ ...existingObj, ...config });
    const { error } = await supabase
      .from('Cultura')
      .update({ insignias_tiras: jsonStr })
      .eq('club_type', 'PATHFINDER');

    return { error };
  } catch (err) {
    return { error: err };
  }
}

export async function uploadFaixaImage(file: File, filenameKey: string): Promise<{ url: string | null; error: any }> {
  try {
    const ext = file.name.split('.').pop() || 'png';
    const cleanFileName = `faixa_${filenameKey}_${Date.now()}.${ext}`;
    const path = `insignias/${cleanFileName}`;

    const { error } = await supabase.storage
      .from('App DBV Tudo')
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) {
      console.warn("Upload no Supabase falhou, utilizando base64:", error);
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve({ url: reader.result as string, error: null });
        };
        reader.onerror = (e) => resolve({ url: null, error: e });
        reader.readAsDataURL(file);
      });
    }

    const { data: publicUrlData } = supabase.storage
      .from('App DBV Tudo')
      .getPublicUrl(path);

    return { url: publicUrlData.publicUrl, error: null };
  } catch (err) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve({ url: reader.result as string, error: null });
      };
      reader.onerror = (e) => resolve({ url: null, error: e });
      reader.readAsDataURL(file);
    });
  }
}

export const DELETED_COMPLETED_SPECIALTIES_KEY = 'dbv_deleted_completed_specialties';

export function getDeletedCompletedSpecialtyIds(): Set<string> {
  if (typeof window === 'undefined' || !window.localStorage) return new Set();
  try {
    const raw = localStorage.getItem(DELETED_COMPLETED_SPECIALTIES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return new Set(parsed.map((id) => String(id)));
    }
  } catch {}
  return new Set();
}

export function recordDeletedCompletedSpecialtyId(id: string | number): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const set = getDeletedCompletedSpecialtyIds();
    set.add(String(id));
    localStorage.setItem(DELETED_COMPLETED_SPECIALTIES_KEY, JSON.stringify(Array.from(set)));
  } catch {}
}

export function unrecordDeletedCompletedSpecialtyId(id: string | number): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const set = getDeletedCompletedSpecialtyIds();
    set.delete(String(id));
    localStorage.setItem(DELETED_COMPLETED_SPECIALTIES_KEY, JSON.stringify(Array.from(set)));
  } catch {}
}

export async function saveUserCompletedSpecialtiesToCloud(
  completedList: any[],
  email?: string | null,
  userId?: string | null
): Promise<void> {
  try {
    const deletedSet = getDeletedCompletedSpecialtyIds();
    const cleanList = (completedList || []).filter((item) => {
      if (!item) return false;
      const sId = String(item.specialtyId ?? item.id ?? item.code ?? item.name);
      return !deletedSet.has(sId);
    });

    let effectiveUserId = userId;
    if (!effectiveUserId) {
      const user = await getSafeAuthUser();
      if (user?.id) effectiveUserId = user.id;
    }

    if (!effectiveUserId && email && email !== 'email@exemplo.com') {
      const { data: rowByMail } = await supabase
        .from('Usuarios')
        .select('user_id')
        .eq('email', email)
        .maybeSingle();
      if (rowByMail?.user_id) {
        effectiveUserId = rowByMail.user_id;
      }
    }

    if (effectiveUserId) {
      const { data: row } = await supabase
        .from('Usuarios')
        .select('fundo')
        .eq('user_id', effectiveUserId)
        .maybeSingle();

      let fundoObj: Record<string, any> = {};
      if (row?.fundo) {
        try {
          fundoObj = typeof row.fundo === 'string' ? JSON.parse(row.fundo) : row.fundo;
        } catch {}
      }

      fundoObj.completedSpecialties = cleanList;
      fundoObj.completedSpecialtiesUpdatedAt = Date.now();

      await supabase
        .from('Usuarios')
        .upsert(
          {
            user_id: effectiveUserId,
            fundo: JSON.stringify(fundoObj)
          },
          { onConflict: 'user_id' }
        );
    }
  } catch (err) {
    console.warn("Erro ao salvar especialidades concluídas no Supabase:", err);
  }
}

export async function fetchUserCompletedSpecialties(
  email?: string | null,
  userId?: string | null
): Promise<any[]> {
  try {
    let effectiveUserId = userId;
    if (!effectiveUserId) {
      const user = await getSafeAuthUser();
      if (user?.id) effectiveUserId = user.id;
    }

    if (!effectiveUserId && email && email !== 'email@exemplo.com') {
      const { data: rowByMail } = await supabase
        .from('Usuarios')
        .select('user_id')
        .eq('email', email)
        .maybeSingle();
      if (rowByMail?.user_id) {
        effectiveUserId = rowByMail.user_id;
      }
    }

    if (effectiveUserId) {
      const { data: row } = await supabase
        .from('Usuarios')
        .select('fundo')
        .eq('user_id', effectiveUserId)
        .maybeSingle();

      if (row?.fundo) {
        try {
          const fundoObj = typeof row.fundo === 'string' ? JSON.parse(row.fundo) : row.fundo;
          if (Array.isArray(fundoObj?.completedSpecialties)) {
            const deletedSet = getDeletedCompletedSpecialtyIds();
            return fundoObj.completedSpecialties.filter((item: any) => {
              if (!item) return false;
              const sId = String(item.specialtyId ?? item.id ?? item.code ?? item.name);
              return !deletedSet.has(sId);
            });
          }
        } catch {}
      }
    }
  } catch {}
  return [];
}

