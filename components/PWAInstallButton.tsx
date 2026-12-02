import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Smartphone, Share, PlusSquare, X, CheckCircle2 } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
  className = ''
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [installing, setInstalling] = useState(false);

  // Se já estiver rodando como PWA instalado (standalone), oculta o botão
  if (isInstalled) {
    return null;
  }

  // Se não for instalável no Chromium e não for iOS, não exibe botão redundante em compact mode;
  // em 'card' (Ajustes) ainda mostra instrução amigável se desejar instalar manualmente
  if (!isInstallable && !isIOS && variant === 'compact') {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      setInstalling(true);
      try {
        await install();
      } finally {
        setInstalling(false);
      }
      return;
    }
    setShowIOSGuide(true);
  };

  return (
    <>
      {variant === 'card' ? (
        <div className={`glassy-surface-card p-4 rounded-2xl border transition-all bg-gradient-to-br from-blue-50/90 to-indigo-50/80 dark:from-blue-950/35 dark:to-indigo-950/30 border-blue-200/80 dark:border-blue-500/30 ${className}`}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Smartphone size={20} />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-black text-slate-800 dark:text-white truncate">
                  Instalar Aplicativo (PWA)
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                  Adicione o DBV Tudo na tela inicial para abrir rápido e funcionar offline
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClick}
              disabled={installing}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-black uppercase tracking-wider shadow-md shadow-blue-600/20 flex items-center gap-1.5 shrink-0 cursor-pointer transition-all disabled:opacity-60"
            >
              <Download size={14} />
              <span>{installing ? 'Abrindo...' : isIOS ? 'Como Instalar' : isInstallable ? 'Instalar App' : 'Como Instalar'}</span>
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          disabled={installing}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-[11px] font-black uppercase tracking-wider shadow-md shadow-blue-600/25 transition-all cursor-pointer disabled:opacity-60 ${className}`}
        >
          <Download size={13} />
          <span>{isIOS ? 'Instalar no iPhone' : 'Instalar App'}</span>
        </button>
      )}

      {showIOSGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[28px] shadow-2xl p-6 space-y-4 animate-scale-up"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-600/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Smartphone size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                      {isIOS ? 'Instalar no iPhone / iPad' : 'Instalar na Tela Inicial'}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Use como aplicativo nativo e offline
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center cursor-pointer"
                  aria-label="Fechar"
                >
                  <X size={16} />
                </button>
              </div>

              {isIOS ? (
                <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <Share size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <p>
                      1. Toque no botão <strong>Compartilhar</strong> na barra inferior/superior do Safari.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <PlusSquare size={16} className="text-blue-600 shrink-0 mt-0.5" />
                    <p>
                      2. Role as opções e toque em <strong>Adicionar à Tela de Início</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <p>
                      3. Toque em <strong>Adicionar</strong> no canto superior direito para concluir.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <p className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 leading-relaxed">
                    No menu do navegador (ícone de <strong>3 pontos</strong> ou barra de endereço), selecione{' '}
                    <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-black uppercase tracking-wider cursor-pointer active:scale-95 transition-all"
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

export default PWAInstallButton;
