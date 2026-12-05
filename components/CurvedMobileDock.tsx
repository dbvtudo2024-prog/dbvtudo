import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';

interface CurvedMobileDockProps {
  isGlassyNav: boolean;
  className?: string;
  children: React.ReactNode;
}

const ARCH_HEIGHT = 13;
const DOCK_HEIGHT = 68;

function buildDockPath(width: number, radius: number): string {
  const w = Math.max(200, width);
  const x0 = 0.75;
  const x1 = w - 0.75;
  const yT = ARCH_HEIGHT + 0.75;
  const yB = ARCH_HEIGHT + DOCK_HEIGHT - 0.75;
  const r = Math.min(radius, (yB - yT) / 2);
  const cx = w / 2;
  const aw = Math.min(54, Math.max(42, w * 0.15));
  const yPeak = 1.25;

  return [
    `M ${x0 + r} ${yT}`,
    `L ${cx - aw} ${yT}`,
    `C ${cx - aw * 0.52} ${yT}, ${cx - aw * 0.44} ${yPeak}, ${cx} ${yPeak}`,
    `C ${cx + aw * 0.44} ${yPeak}, ${cx + aw * 0.52} ${yT}, ${cx + aw} ${yT}`,
    `L ${x1 - r} ${yT}`,
    `A ${r} ${r} 0 0 1 ${x1} ${yT + r}`,
    `L ${x1} ${yB - r}`,
    `A ${r} ${r} 0 0 1 ${x1 - r} ${yB}`,
    `L ${x0 + r} ${yB}`,
    `A ${r} ${r} 0 0 1 ${x0} ${yB - r}`,
    `L ${x0} ${yT + r}`,
    `A ${r} ${r} 0 0 1 ${x0 + r} ${yT}`,
    'Z',
  ].join(' ');
}

export const CurvedMobileDock: React.FC<CurvedMobileDockProps> = ({
  isGlassyNav,
  className = '',
  children,
}) => {
  const dockRef = useRef<HTMLDivElement>(null);
  const [dockWidth, setDockWidth] = useState(368);

  useLayoutEffect(() => {
    const el = dockRef.current;
    if (!el) return;

    const updateWidth = () => {
      const nextWidth = el.clientWidth;
      if (nextWidth > 0) {
        setDockWidth((prev) => (Math.abs(prev - nextWidth) > 0.5 ? nextWidth : prev));
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const cornerRadius = isGlassyNav ? 26 : 33;
  const dockPath = useMemo(() => buildDockPath(dockWidth, cornerRadius), [dockWidth, cornerRadius]);
  const totalHeight = ARCH_HEIGHT + DOCK_HEIGHT;

  return (
    <div
      ref={dockRef}
      className={`relative pointer-events-auto drop-shadow-[0_16px_34px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_20px_40px_rgba(2,6,23,0.65)] ${
        isGlassyNav
          ? 'landscape:glassy-mobile-dock h-[68px] landscape:h-12 w-full max-w-[368px] landscape:max-w-[320px] rounded-[26px] p-1.5 landscape:p-1 flex items-center gap-1.5'
          : 'landscape:bg-white/95 landscape:dark:bg-slate-800/95 landscape:backdrop-blur-md landscape:border landscape:border-white landscape:dark:border-slate-700 h-[68px] landscape:h-12 w-full max-w-[364px] landscape:max-w-[310px] rounded-full p-1.5 flex items-center space-x-1.5'
      } ${className}`}
    >
      {/* Fundo com curvatura suave para cima encaixando o botão de Início (modo retrato) */}
      <div
        aria-hidden="true"
        className={`absolute left-0 right-0 pointer-events-none landscape:hidden ${
          isGlassyNav
            ? 'glassy-mobile-dock-fill'
            : 'bg-white/95 dark:bg-slate-800/95 backdrop-blur-md'
        }`}
        style={{
          top: -ARCH_HEIGHT,
          height: totalHeight,
          clipPath: `path('${dockPath}')`,
          WebkitClipPath: `path('${dockPath}')`,
        }}
      />

      {/* Borda externa acompanhando a curvatura acima do botão de Início (modo retrato) */}
      <svg
        aria-hidden="true"
        width={dockWidth}
        height={totalHeight}
        viewBox={`0 0 ${dockWidth} ${totalHeight}`}
        className={`absolute left-0 pointer-events-none landscape:hidden overflow-visible ${
          isGlassyNav
            ? 'text-white/90 dark:text-white/20'
            : 'text-slate-200/95 dark:text-slate-700'
        }`}
        style={{ top: -ARCH_HEIGHT }}
      >
        <path
          d={dockPath}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.25}
        />
      </svg>

      {children}
    </div>
  );
};

export default CurvedMobileDock;
