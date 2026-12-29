import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  filterClassName?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  filterClassName = '',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="relative aspect-[4/3] w-full overflow-hidden select-none touch-none bg-[#F1ECE6] border border-[#E3DBD2] cursor-ew-resize"
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
    >
      {/* After layer (base) */}
      <img
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Before layer (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          draggable={false}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${filterClassName}`}
        />
      </div>

      {/* Hairline divider + drag handle */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white/90 shadow-sm pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white text-[#1E1B19] border border-[#E3DBD2] shadow-md flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4" strokeWidth={1.75} />
        </div>
      </div>

      {/* Accessible range control */}
      <input
        type="range"
        min={4}
        max={96}
        value={Math.round(position)}
        aria-label={`${beforeLabel} / ${afterLabel}`}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="sr-only"
      />

      {/* Subtle corner labels */}
      <span className="absolute bottom-3 left-3 bg-[#1E1B19]/75 text-white text-[11px] px-2.5 py-1 backdrop-blur-sm pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute bottom-3 right-3 bg-[#6B2130]/85 text-white text-[11px] px-2.5 py-1 backdrop-blur-sm pointer-events-none">
        {afterLabel}
      </span>
    </div>
  );
}
