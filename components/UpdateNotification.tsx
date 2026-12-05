import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sparkles, RefreshCw, X, Bell, BellRing, CheckCircle2 } from 'lucide-react';
import { getLocalUserSpecialties, saveLocalUserSpecialties } from '../services/supabaseService';
import { isAppOnline, requireOnlineOrWarn } from '../services/offlineService';
import { APP_VERSION } from '../versionConfig';

declare const __APP_BUILD_TIME__: number | string | undefined;
declare const __APP_VERSION__: string | undefined;

function parseVersionNumbers(v: string): number[] {
  return (v || '')
    .replace(/^v/i, '')
    .split(/[-+.]/)
    .map((part) => parseInt(part, 10))
    .filter((n) => !isNaN(n));
}

function isNewerVersion(serverVer: string, currentVer: string): boolean {
  if (!serverVer || !currentVer) return false;
  const sParts = parseVersionNumbers(serverVer);
  const cParts = parseVersionNumbers(currentVer);
  const len = Math.max(sParts.length, cParts.length);
  for (let i = 0; i < len; i++) {
    const s = sParts[i] || 0;
    const c = cParts[i] || 0;
    if (s > c) return true;
    if (s < c) return false;
  }
  return false;
}

interface UpdateNotificationProps {
  onOpenVersionHistory?: () => void;
}

export const UpdateNotification: React.FC<UpdateNotificationProps> = ({ onOpenVersionHistory }) => {
  const [hasUpdate, setHasUpdate] = useState(false);
  const [newVersionName, setNewVersionName] = useState<string>('');
  const [updateHighlights, setUpdateHighlights] = useState<string[]>([]);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [showPermissionPrompt, setShowPermissionPrompt] = useState(false);
  const [showWelcomeNewVersion, setShowWelcomeNewVersion] = useState(false);
  const notifiedRef = useRef(false);
  const hasChimedForVersionRef = useRef<string | null>(null);
  const dismissedVersionRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      dismissedVersionRef.current = sessionStorage.getItem('dbv_dismissed_update_version');
    } catch {}
  }, []);

  // Carrega ou inicializa a versão de build atual
  const currentBuildTimeRef = useRef<number>(0);

  useEffect(() => {
    let version = 0;
    if (typeof __APP_BUILD_TIME__ !== 'undefined' && __APP_BUILD_TIME__) {
      const parsed = Number(__APP_BUILD_TIME__);
      if (!isNaN(parsed) && parsed > 0) version = parsed;
    }
    if (!version) {
      const stored = sessionStorage.getItem('dbv_current_build_time');
      if (stored) {
        version = Number(stored);
      } else {
        version = 1761400000000;
        sessionStorage.setItem('dbv_current_build_time', String(version));
      }
    }
    currentBuildTimeRef.current = version;

    // Detecta se é a primeira vez que o usuário abre esta versão para exibir o aviso de versão instalada
    const currentVer = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION;
    const lastSeen = localStorage.getItem('dbv_last_seen_version');
    if (!lastSeen || isNewerVersion(currentVer, lastSeen)) {
      const timer = setTimeout(() => {
        setShowWelcomeNewVersion(true);
        // Persiste imediatamente para evitar reaparecimento indesejado em reloads sucessivos
        localStorage.setItem('dbv_last_seen_version', currentVer);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

function playUpdateNotificationChime() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const playNote = (freq: number, start: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.05);
    };

    playNote(587.33, now, 0.22); // D5
    playNote(783.99, now + 0.12, 0.28); // G5
    playNote(987.77, now + 0.24, 0.45); // B5
  } catch {}
}

  const getInitialVersion = (): number => {
    return currentBuildTimeRef.current || 1761400000000;
  };

  // Disparar notificação sonora, tátil e nativa no celular/computador (APENAS 1 VEZ por versão)
  const triggerNativeNotification = useCallback(async (versionLabel?: string) => {
    const vKey = versionLabel || 'detected';
    if (hasChimedForVersionRef.current === vKey) {
      return; // Já tocou para esta versão! Evita som e vibração repetidos infinitamente
    }
    hasChimedForVersionRef.current = vKey;

    // Alerta sonoro suave no app aberto
    playUpdateNotificationChime();

    // Vibração tátil no celular
    try {
      if ('vibrate' in navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate([200, 100, 200, 100, 300]);
      }
    } catch {
      // Ignora erro de vibração
    }

    if (notifiedRef.current) return;
    notifiedRef.current = true;

    // Notificação nativa via Service Worker ou Notification API
    try {
      if (localStorage.getItem('dbv_notifications_enabled') === 'false') {
        return;
      }
      if ('Notification' in window && Notification.permission === 'granted') {
        const vText = versionLabel ? ` v${versionLabel}` : '';
        const title = `✨ Nova Versão${vText} Disponível!`;
        const options: NotificationOptions & { renotify?: boolean; actions?: any[] } = {
          body: `A versão${vText} do DBV Tudo foi publicada com novas melhorias. Clique em Atualizar App para aplicar agora.`,
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          tag: 'dbv-tudo-update',
          renotify: true,
          requireInteraction: true,
          actions: [
            { action: 'update', title: '🔄 Atualizar App Agora' },
            { action: 'dismiss', title: 'Depois' }
          ]
        };

        if ('serviceWorker' in navigator) {
          const registration = await navigator.serviceWorker.ready;
          if (registration && registration.showNotification) {
            await registration.showNotification(title, options);
            return;
          }
        }

        new Notification(title, options);
      }
    } catch (e) {
      console.warn('Erro ao exibir notificação nativa:', e);
    }
  }, []);

  const triggerUpdateFound = useCallback((versionLabel?: string, highlights?: string[]) => {
    setHasUpdate(true);
    if (versionLabel) setNewVersionName(versionLabel);
    if (highlights && highlights.length > 0) setUpdateHighlights(highlights);

    const storedDismissed = sessionStorage.getItem('dbv_dismissed_update_version');
    const isAlreadyDismissed = Boolean(
      versionLabel && (dismissedVersionRef.current === versionLabel || storedDismissed === versionLabel)
    );

    // Se o usuário já dispensou esta versão específica, mantém dispensado para não incomodar
    if (!isAlreadyDismissed) {
      setIsDismissed(false);
      triggerNativeNotification(versionLabel);
    }
  }, [triggerNativeNotification]);

  // Verificar atualizações via arquivo version.json e proxy /api/live-exam
  const checkForUpdates = useCallback(async () => {
    if (!isAppOnline()) return;
    const currentVer = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION;

    // 1. Tenta checar pelo endpoint da API em tempo real
    try {
      const apiRes = await fetch(`/api/live-exam?checkVersion=1&t=${Date.now()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache, no-store, must-revalidate', Pragma: 'no-cache' }
      });
      if (apiRes.ok) {
        const apiData = await apiRes.json();
        const serverVersionName = (apiData?.versionName || '').trim();
        const highlights = Array.isArray(apiData?.highlights) ? apiData.highlights : [];

        // Se o servidor retornou nome de versão, compara estritamente semântica
        if (serverVersionName) {
          if (isNewerVersion(serverVersionName, currentVer)) {
            triggerUpdateFound(serverVersionName, highlights);
          }
          return;
        }
      }
    } catch {}

    // 2. Checa pelo arquivo estático version.json
    try {
      const res = await fetch(`/version.json?t=${Date.now()}`, {
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache'
        }
      });

      if (!res.ok) return;

      const data = await res.json();
      const serverVersionName = (data?.versionName || '').trim();
      const highlights = Array.isArray(data?.highlights) ? data.highlights : [];

      if (serverVersionName) {
        if (isNewerVersion(serverVersionName, currentVer)) {
          triggerUpdateFound(serverVersionName, highlights);
        }
      }
    } catch {
      // Falha silenciosa
    }
  }, [triggerUpdateFound]);


  // Monitoramento de Service Worker e Polling contínuo
  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
      const isExplicitlyDisabled = localStorage.getItem('dbv_notifications_enabled') === 'false';
      if (Notification.permission === 'default' && !isExplicitlyDisabled) {
        const hasPrompted = localStorage.getItem('dbv_notification_prompted');
        if (!hasPrompted) {
          // Exibe convite sutil após 10 segundos para ativar notificações de updates
          const promptTimer = setTimeout(() => {
            setShowPermissionPrompt(true);
          }, 10000);
          return () => clearTimeout(promptTimer);
        }
      }
    }
  }, []);

  useEffect(() => {
    // 1. Ouvir atualizações do Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                triggerUpdateFound();
              }
            });
          }
        });
      }).catch(() => {});

      // Forçar verificação no Service Worker
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (reg) {
          reg.update().catch(() => {});
        }
      });
    }

    // 2. Verificação inicial rápida e polling contínuo a cada 10 segundos enquanto o app está aberto
    const initialTimer = setTimeout(checkForUpdates, 1500);
    const interval = setInterval(checkForUpdates, 10000);

    // 3. Verificação ao focar a tela, mudar visibilidade ou receber evento global
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkForUpdates();
      }
    };

    const handleFocus = () => checkForUpdates();
    const handleOnline = () => checkForUpdates();
    const handleExternalTrigger = () => checkForUpdates();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('online', handleOnline);
    window.addEventListener('dbv_trigger_check_update', handleExternalTrigger);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('dbv_trigger_check_update', handleExternalTrigger);
    };
  }, [checkForUpdates, triggerUpdateFound]);


  // Listener para evento de clique em notificação ou parâmetro URL para atualizar imediatamente
  useEffect(() => {
    const handleSwMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'FORCE_UPDATE_NOW') {
        handleUpdateNow();
      }
    };
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
    }
    if (typeof window !== 'undefined' && window.location.search.includes('update_now=1')) {
      handleUpdateNow();
    }
    return () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      }
    };
  }, []);

  // Solicitar permissão de notificação nativa do navegador/celular
  const requestNotificationPermission = async () => {
    setShowPermissionPrompt(false);
    localStorage.setItem('dbv_notification_prompted', 'true');
    if ('Notification' in window && Notification.requestPermission) {
      try {
        const perm = await Notification.requestPermission();
        setNotificationPermission(perm);
        if (perm === 'granted') {
          localStorage.setItem('dbv_notifications_enabled', 'true');
          // Feedback tátil e mensagem de teste
          if ('vibrate' in navigator) navigator.vibrate(100);
          if ('serviceWorker' in navigator) {
            const reg = await navigator.serviceWorker.ready;
            reg?.showNotification('✅ Notificações Ativadas!', {
              body: 'Você será avisado sempre que uma nova versão do app for lançada.',
              icon: '/favicon.ico'
            });
          }
        }
      } catch (e) {
        console.warn('Erro ao solicitar permissão:', e);
      }
    }
  };

  const handleUpdateNow = async () => {
    if (
      !requireOnlineOrWarn(
        'Atualizar Aplicativo',
        'Para baixar a nova versão do aplicativo, é necessário estar conectado à internet.',
        'Seus dados offline continuam salvos com segurança. Conecte-se e toque em Atualizar novamente.'
      )
    ) {
      return;
    }
    setIsUpdating(true);
    try {
      const currentVer = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION;
      localStorage.setItem('dbv_last_seen_version', currentVer);

      // Garante persistência das especialidades antes de recarregar a página
      const globalProfile = localStorage.getItem('dbv_tudo_global_user_profile');
      let userEmail = null;
      if (globalProfile) {
        try {
          const parsed = JSON.parse(globalProfile);
          userEmail = parsed.email;
        } catch {}
      }
      const currentSpecialties = getLocalUserSpecialties(userEmail);
      if (currentSpecialties.length > 0) {
        saveLocalUserSpecialties(currentSpecialties, userEmail);
      }

      // Atualiza o Service Worker e ativa o novo worker sem apagar caches essenciais do Workbox/Offline
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await reg.update().catch(() => {});
          if (reg.waiting) {
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          }
        }
        if (navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
        }
      }

      if ('caches' in window && window.caches && window.caches.keys) {
        const names = await window.caches.keys();
        const shouldKeep = (name: string) =>
          name.startsWith('workbox-precache') ||
          name.startsWith('dbv-') ||
          name.startsWith('google-fonts');
        await Promise.all(names.filter((n) => !shouldKeep(n)).map((name) => window.caches.delete(name)));
      }
    } catch {
      // Ignora erro
    }
    // Recarrega para aplicar a nova versão
    window.location.reload();
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    if (newVersionName) {
      dismissedVersionRef.current = newVersionName;
      try {
        sessionStorage.setItem('dbv_dismissed_update_version', newVersionName);
      } catch {}
    }
  };

  return (
    <>
      {/* Banner Sutil para Habilitar Notificações no Celular */}
      {showPermissionPrompt && notificationPermission === 'default' && !hasUpdate && (
        <div className="fixed top-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[9999] animate-slide-up pointer-events-auto">
          <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-2xl shadow-xl border border-indigo-100 dark:border-slate-700 p-3.5 text-slate-800 dark:text-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <Bell size={18} />
              </div>
              <div className="text-xs">
                <p className="font-bold text-slate-900 dark:text-white">Avisos de Novas Versões</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">Receber notificação no celular quando houver atualização?</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => {
                  setShowPermissionPrompt(false);
                  localStorage.setItem('dbv_notification_prompted', 'true');
                }}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs"
              >
                <X size={16} />
              </button>
              <button
                onClick={requestNotificationPermission}
                className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] rounded-lg shadow-sm active:scale-95"
              >
                Ativar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alerta Compacto de Nova Versão Disponível */}
      {hasUpdate && !isDismissed && (
        <div className="fixed top-3 left-3 right-3 sm:left-auto sm:right-6 sm:max-w-sm z-[9999] animate-slide-up pointer-events-auto">
          <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-2xl border border-indigo-500/40 dark:border-indigo-500/50 p-3.5 text-slate-800 dark:text-slate-100 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Sparkles size={17} className="animate-pulse" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                      {newVersionName ? `Nova versão v${newVersionName}` : 'Nova versão disponível'}
                    </h4>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                      v{newVersionName || 'NOVA'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    Novidades em{' '}
                    {onOpenVersionHistory ? (
                      <button
                        type="button"
                        onClick={() => {
                          handleDismiss();
                          onOpenVersionHistory();
                        }}
                        className="font-bold text-indigo-600 dark:text-indigo-400 underline hover:text-indigo-500"
                      >
                        Ajustes &gt; Histórico de Versões
                      </button>
                    ) : (
                      <strong className="text-slate-700 dark:text-slate-200">Ajustes &gt; Histórico de Versões</strong>
                    )}
                  </p>
                </div>
              </div>

              <button
                onClick={handleDismiss}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg transition-colors shrink-0"
                title="Fechar"
                aria-label="Fechar aviso de atualização"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleDismiss}
                className="px-3 py-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                Depois
              </button>

              <button
                onClick={handleUpdateNow}
                disabled={isUpdating}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-md shadow-indigo-600/20 transition-all cursor-pointer disabled:opacity-75"
              >
                <RefreshCw size={13} className={isUpdating ? "animate-spin" : ""} />
                <span>{isUpdating ? "Atualizando..." : "Atualizar App"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botão Flutuante Persistente de Atualização (caso o usuário tenha fechado o card acima) */}
      {hasUpdate && isDismissed && (
        <div className="fixed bottom-4 right-4 z-[9999] pointer-events-auto animate-bounce">
          <button
            onClick={handleUpdateNow}
            disabled={isUpdating}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-2xl shadow-indigo-600/40 border border-indigo-400/40 cursor-pointer active:scale-95 transition-all"
            title="Atualizar o aplicativo agora"
          >
            <RefreshCw size={14} className={isUpdating ? "animate-spin" : ""} />
            <span>Atualizar App {newVersionName ? `v${newVersionName}` : ''}</span>
          </button>
        </div>
      )}

      {/* Banner de Boas-Vindas da Versão Instalada / Atualizada */}
      {showWelcomeNewVersion && !hasUpdate && (
        <div className="fixed top-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-[9999] animate-slide-up pointer-events-auto">
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl shadow-2xl border border-indigo-500/40 p-3.5 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-500 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Sparkles size={18} className="animate-pulse" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-extrabold text-sm text-white leading-tight">
                      DBV Tudo Atualizado!
                    </h4>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      v{typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                    Funcionamento offline (PWA), pacote para baixar em Ajustes e avisos automáticos quando estiver sem internet.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowWelcomeNewVersion(false);
                  const cur = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION;
                  localStorage.setItem('dbv_last_seen_version', cur);
                }}
                className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors shrink-0"
                title="Fechar"
              >
                <X size={15} />
              </button>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10 flex-wrap sm:flex-nowrap">
              <button
                onClick={() => {
                  setShowWelcomeNewVersion(false);
                  const cur = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION;
                  localStorage.setItem('dbv_last_seen_version', cur);
                }}
                className="px-2.5 py-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
              >
                Dispensar
              </button>
              {onOpenVersionHistory && (
                <button
                  onClick={() => {
                    setShowWelcomeNewVersion(false);
                    const cur = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION;
                    localStorage.setItem('dbv_last_seen_version', cur);
                    onOpenVersionHistory();
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-all cursor-pointer"
                >
                  Ver Novidades
                </button>
              )}
              <button
                onClick={() => {
                  setShowWelcomeNewVersion(false);
                  const cur = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : APP_VERSION;
                  localStorage.setItem('dbv_last_seen_version', cur);
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-md shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <CheckCircle2 size={13} />
                <span>Entendi!</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UpdateNotification;
