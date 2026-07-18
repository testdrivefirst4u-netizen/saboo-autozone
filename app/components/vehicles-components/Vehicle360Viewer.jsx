'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { RotateCw } from 'lucide-react';

const DRAG_PX_PER_FRAME = 18;

export default function Vehicle360Viewer({ title, images = [] }) {
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragState = useRef({ startX: 0, startIndex: 0 });

  const frameCount = images.length;
  const interactive = frameCount > 1;

  const step = useCallback(
    (delta) => {
      setIndex((prev) => {
        const next = (prev + delta) % frameCount;
        return next < 0 ? next + frameCount : next;
      });
    },
    [frameCount]
  );

  const onPointerDown = (e) => {
    if (!interactive) return;
    setDragging(true);
    dragState.current = { startX: e.clientX, startIndex: index };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging || !interactive) return;
    const deltaX = e.clientX - dragState.current.startX;
    const framesMoved = Math.trunc(deltaX / DRAG_PX_PER_FRAME);
    let next = (dragState.current.startIndex - framesMoved) % frameCount;
    if (next < 0) next += frameCount;
    setIndex(next);
  };

  const onPointerUp = () => setDragging(false);

  const onKeyDown = (e) => {
    if (!interactive) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };

  if (frameCount === 0) return null;

  return (
    <section className="py-14">
      <div className="mb-8 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          360° View
        </h2>
        <p className="text-gray-600 text-lg mt-2">
          {interactive
            ? 'Drag or use the arrow keys to spin the vehicle around.'
            : 'A full turntable view is coming soon — more angles will appear here automatically once added.'}
        </p>
      </div>

      <div
        role={interactive ? 'slider' : undefined}
        aria-label={interactive ? `${title || 'Vehicle'} 360 degree viewer` : undefined}
        aria-valuenow={interactive ? index : undefined}
        aria-valuemin={interactive ? 0 : undefined}
        aria-valuemax={interactive ? frameCount - 1 : undefined}
        tabIndex={interactive ? 0 : -1}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`relative rounded-3xl bg-gradient-to-b from-gray-100 to-gray-200 h-[300px] sm:h-[400px] md:h-[480px] overflow-hidden select-none touch-none focus:outline-none focus:ring-2 focus:ring-red-300 ${
          interactive ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : ''
        }`}
      >
        <Image
          key={images[index]}
          src={images[index]}
          alt={`${title || 'Vehicle'} 360 view frame ${index + 1}`}
          fill
          priority={index === 0}
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-contain pointer-events-none"
          draggable={false}
        />

        {interactive && (
          <>
            <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow text-xs font-medium text-gray-700">
              <RotateCw size={14} />
              Drag to rotate
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow text-xs font-medium text-gray-600">
              {index + 1} / {frameCount}
            </div>
          </>
        )}

        {!interactive && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow text-xs font-medium text-gray-700">
            Preview
          </div>
        )}
      </div>
    </section>
  );
}
