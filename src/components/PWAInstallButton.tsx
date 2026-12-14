import React, { useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1f4f37]/92 border border-[#5aa37d]/70 text-[#eefaf2] text-xs sm:text-sm font-semibold hover:bg-[#276145] hover:border-[#85d4aa] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-4 h-4 text-[#f5c857] shrink-0" />
        <span>Instalar App</span>
      </button>
    );
  }

  {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#261d18]/92 border border-[#8d612a] text-[#f5dfb2] text-xs sm:text-sm font-semibold hover:border-[#eab338] hover:text-[#fff6df] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 text-[#eab338] shrink-0" />
          <span>{isIOS ? 'Instalar no iOS' : 'Instalar App'}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Como instalar no iPhone ou iPad"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border-2 border-[#b87f24] bg-gradient-to-b from-[#fdf3da] to-[#eed9a9] text-[#221506] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <h3 className="font-[var(--font-display)] text-lg font-bold text-[#221506] m-0">
                  {isIOS ? 'Instalar no iPhone / iPad' : 'Instalar o app'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Fechar instruções"
                  className="p-1 rounded-lg text-[#5c3a21] hover:bg-[#5c3a21]/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm leading-relaxed text-[#3b250e] mb-3">
                Jogue <strong>Missão História: Brasil Colonial</strong> em tela cheia e mesmo sem internet:
              </p>
              {isIOS ? (
              <ol className="text-sm leading-relaxed text-[#2b1a09] space-y-2 pl-5 mb-4">
                <li>
                  Toque no botão{' '}
                  <span className="inline-flex items-center gap-1 font-bold text-[#1f4f37]">
                    <Share className="w-3.5 h-3.5 inline" /> Compartilhar
                  </span>{' '}
                  na barra do Safari.
                </li>
                <li>
                  Role as opções e toque em <strong>Adicionar à Tela de Início</strong>.
                </li>
                <li>
                  Toque em <strong>Adicionar</strong> para concluir a instalação.
                </li>
              </ol>
              ) : (
              <ol className="text-sm leading-relaxed text-[#2b1a09] space-y-2 pl-5 mb-4">
                <li>
                  Toque no menu <strong>⋮</strong> do navegador (canto superior).
                </li>
                <li>
                  Toque em <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.
                </li>
                <li>
                  Confirme em <strong>Instalar</strong> para concluir a instalação.
                </li>
              </ol>
              )}
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-xl bg-[#1f4f37] border border-[#143524] text-[#fff8e6] text-sm font-bold hover:bg-[#276145] cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-xl border border-[#eab338]/75 bg-[#241912]/95 px-3.5 py-2 text-xs font-semibold text-[#fce39c] shadow-[0_8px_24px_rgba(0,0,0,0.55)] pointer-events-none"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#f5c857] shrink-0" />
      <span>Modo Offline — Expedição disponível sem internet</span>
    </div>
  );
};
