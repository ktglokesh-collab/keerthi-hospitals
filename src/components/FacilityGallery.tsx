'use client';

import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FacilityPhoto } from '@/data/hospital';

interface FacilityGalleryProps {
  photos: FacilityPhoto[];
}

const CATEGORIES: { id: 'all' | FacilityPhoto['category']; label: string }[] = [
  { id: 'all', label: 'All Verified Photos' },
  { id: 'campus', label: 'Campus' },
  { id: 'reception', label: 'Reception & Entrance' },
  { id: 'diagnostics', label: 'Diagnostics' },
  { id: 'critical-care', label: 'ICU & Emergency' },
];

export function FacilityGallery({ photos }: FacilityGalleryProps) {
  const [filter, setFilter] = useState<'all' | FacilityPhoto['category']>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const visible =
    filter === 'all' ? photos : photos.filter((p) => p.category === filter);

  const activeIndex = activeId
    ? visible.findIndex((item) => item.id === activeId)
    : -1;
  const activePhoto = activeIndex >= 0 ? visible[activeIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveId(null);
      if (e.key === 'ArrowRight') {
        setActiveId(visible[(activeIndex + 1) % visible.length].id);
      }
      if (e.key === 'ArrowLeft') {
        setActiveId(visible[(activeIndex - 1 + visible.length) % visible.length].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, activePhoto, visible]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter facility photographs"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => {
          const selected = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setFilter(cat.id);
                setActiveId(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selected
                  ? 'bg-[#0c1b2c] text-white'
                  : 'border border-[#d9e1eb] bg-white text-[#3b4c61] hover:border-[#0a66a6] hover:text-[#0d1b2a]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((photo) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-2xl border border-[#d9e1eb] bg-white"
          >
            <button
              type="button"
              onClick={() => setActiveId(photo.id)}
              aria-label={`Inspect ${photo.caption}`}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[#ebf0f6] text-left"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#0c1b2c]/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                View
              </span>
            </button>
            <figcaption className="px-5 py-4 text-sm font-semibold text-[#0d1b2a]">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#07121e]/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveId(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c1b2c]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <p className="text-sm font-semibold">{activePhoto.caption}</p>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close photo viewer"
                className="rounded-lg p-1.5 text-[#b7c6d8] hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex max-h-[75vh] items-center justify-center bg-[#07121e] p-2">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto rounded-lg object-contain"
              />
            </div>
            {visible.length > 1 && (
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-[#b7c6d8]">
                <button
                  type="button"
                  onClick={() =>
                    setActiveId(visible[(activeIndex - 1 + visible.length) % visible.length].id)
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-white hover:bg-white/10"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <span className="font-mono-spec">
                  {activeIndex + 1} / {visible.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveId(visible[(activeIndex + 1) % visible.length].id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-white hover:bg-white/10"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
