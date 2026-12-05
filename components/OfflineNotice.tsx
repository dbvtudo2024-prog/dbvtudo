import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { WifiOff, Wifi, AlertTriangle, X, Minimize2 } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { OfflineWarningDetail } from '../services/offlineService';

export const OfflineNotice: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [isBannerMinimized, setIsBannerMinimized] = useState(false);
  const [reconnectedToast, setReconnectedToast] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);
  const [warningDetail, setWarningDetail] = useState<OfflineWarningDetail | null>(null);

  useEffect(() => {
    if (!isOnline) {
      setWasOffline(true);
      setReconnectedToast(false);
    } else if (wasOffline) {
      setIsBannerMinimized(false);
      setReconnectedToast(true);
      setWarningDetail(null);
      const t = setTimeout(() => setReconnectedToast(false), 3500);
      return () => clearTimeout(t);
    }
  }, [isOnline, wasOffline]);

  useEffect(() => {
    const handleWarning = (e: Event) => {
      const custom = e as CustomEvent<OfflineWarningDetail>;
      if (custom?.detail) {
        setWarningDetail(custom.detail);
      }
    };
    window.addEventListener('dbv_offline_warning', handleWarning);
    return () => window.removeEventListener('dbv_offline_warning', handleWarning);
  }, []);

  return (
    <>
      {/* Barra discreta fixa indicando modo offline ou botão flutuante minimizado */}
      {!isOnline && !isBannerMinimized && (
        <div className="fixed bottom-14 md:bottom-4 left-3 right-3 sm:left-auto sm:right-4 sm:max-w-sm z-[9990] pointer-events-auto animate-slide-up">
          <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl bg-amber-600 text-white shadow-xl border border-amber-400/40 backdrop-blur-md">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <WifiOff size={15} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black uppercase tracking-wide leading-tight">
                  Sem Internet (Modo Offline)
                </p>
                <p className="text-[11px] text-amber-100 leading-tight truncate">
                  Usando dados salvos no dispositivo
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsBannerMinimized(true)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0 transition-colors"
              aria-label="Minimizar aviso offline"
              title="Minimizar"
            >
              <Minimize2 size={14} />
            </button>
          </div>
        </div>
      )}

      {!isOnline && isBannerMinimized && (
        <button
          type="button"
          onClick={() => setIsBannerMinimized(false)}
          className="fixed bottom-14 md:bottom-4 right-3 sm:right-4 z-[9990] w-11 h-11 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white shadow-xl border border-amber-400/50 backdrop-blur-md flex items-center justify-center pointer-events-auto cursor-pointer active:scale-95 transition-all animate-scale-up"
          aria-label="Expandir aviso de modo offline"
          title="Sem Internet (Modo Offline) — Toque para expandir"
        >
          <WifiOff size={18} />
        </button>
      )}

      {/* Aviso breve quando a conexão voltar */}
      {isOnline && reconnectedToast && (
        <div className="fixed bottom-14 md:bottom-4 left-3 right-3 sm:left-auto sm:right-4 sm:max-w-xs z-[9990] pointer-events-auto animate-slide-up">
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-emerald-600 text-white shadow-xl border border-emerald-400/40">
            <Wifi size={16} className="shrink-0" />
            <span className="text-xs font-bold">Conexão com a internet restaurada!</span>
          </div>
        </div>
      )}

      {/* Modal de Aviso quando o usuário tenta usar recurso que exige internet enquanto está offline */}
      {warningDetail &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setWarningDetail(null)}
          >
            <div
              className="w-full max-w-sm bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-500/30 rounded-[28px] shadow-2xl p-6 space-y-4 animate-scale-up text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <WifiOff size={22} />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-black uppercase tracking-wider mb-1">
                      <AlertTriangle size={10} />
                      Requer Internet
                    </span>
                    <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                      {warningDetail.feature}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWarningDetail(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Fechar"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <p className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70">
                  {warningDetail.reason}
                </p>
                {warningDetail.hint && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
                    {warningDetail.hint}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setWarningDetail(null)}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-black uppercase tracking-wider cursor-pointer active:scale-95 transition-all"
              >
                Entendi
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default OfflineNotice;
