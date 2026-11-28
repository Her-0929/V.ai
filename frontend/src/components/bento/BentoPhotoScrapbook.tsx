'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Camera, Heart, Sparkles, X, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { HER_GALLERY, GalleryMoment } from '../../lib/herData';

export function BentoPhotoScrapbook() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryMoment | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All (55)' },
    { id: 'celebration', label: 'Celebration 🥻' },
    { id: 'portrait', label: 'Portraits 🌿' },
    { id: 'casual', label: 'Cute & Candid 💖' },
    { id: 'adventure', label: 'Adventure 🍃' },
    { id: 'intimate', label: 'Close to Heart 💙' },
  ];

  const filteredGallery = useMemo(() => {
    if (activeCategory === 'all') return HER_GALLERY;
    return HER_GALLERY.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const openPhoto = (photo: GalleryMoment) => {
    const idx = HER_GALLERY.findIndex((p) => p.id === photo.id);
    setSelectedPhoto(photo);
    setCurrentIndex(idx >= 0 ? idx : 0);
  };

  const nextPhoto = () => {
    const nextIdx = (currentIndex + 1) % HER_GALLERY.length;
    setCurrentIndex(nextIdx);
    setSelectedPhoto(HER_GALLERY[nextIdx]);
  };

  const prevPhoto = () => {
    const prevIdx = (currentIndex - 1 + HER_GALLERY.length) % HER_GALLERY.length;
    setCurrentIndex(prevIdx);
    setSelectedPhoto(HER_GALLERY[prevIdx]);
  };

  // Keyboard navigation for modal
  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, currentIndex]);

  return (
    <>
      <div className="flex flex-col h-full justify-between p-5 rounded-3xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900/40 shadow-2xs group">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="font-serif text-sm font-bold text-slate-900 dark:text-blue-50">
              Her Photo Scrapbook ✨
            </h3>
          </div>
          <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-900">
            {HER_GALLERY.length} Cherished Photos
          </span>
        </div>

        {/* 6-Photo Mini Bento Grid Preview */}
        <div className="grid grid-cols-3 gap-2.5 my-auto">
          {HER_GALLERY.slice(0, 6).map((item) => (
            <div
              key={item.id}
              onClick={() => openPhoto(item)}
              className="group/photo relative aspect-square rounded-2xl overflow-hidden cursor-pointer bg-slate-100 dark:bg-slate-800 border border-blue-100/50 dark:border-blue-950 shadow-2xs hover:shadow-md transition-all duration-300 hover:scale-[1.03]"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/photo:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity flex items-end p-2">
                <span className="text-[9px] font-semibold text-white truncate drop-shadow-xs">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => openPhoto(HER_GALLERY[0])}
          className="w-full mt-3 py-2 px-3 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 dark:from-slate-800/80 dark:to-blue-950/40 border border-blue-200 dark:border-blue-900/60 hover:border-blue-400 dark:hover:border-blue-700 text-blue-700 dark:text-blue-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs hover:shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
          <span>Browse All {HER_GALLERY.length} Memories & Love Notes</span>
        </button>
      </div>

      {/* Full Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl rounded-3xl bg-[#FAF7F2] dark:bg-slate-900 border border-blue-200/60 dark:border-blue-900/50 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[92vh]">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Photo Stage with Controls */}
            <div className="relative md:w-3/5 bg-slate-950 flex flex-col items-center justify-center min-h-[320px] p-2 sm:p-4 select-none">
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="w-auto h-auto max-w-full max-h-[55vh] md:max-h-[75vh] object-contain rounded-xl shadow-lg transition-transform duration-300"
                />

                <button
                  onClick={prevPhoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-blue-600 text-white transition-all hover:scale-110 shadow-md"
                  title="Previous Photo (←)"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextPhoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-blue-600 text-white transition-all hover:scale-110 shadow-md"
                  title="Next Photo (→)"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Bottom Thumbnail Strip */}
              <div className="w-full mt-3 flex items-center gap-1.5 overflow-x-auto py-1 px-1 custom-scrollbar">
                {HER_GALLERY.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    onClick={() => {
                      setSelectedPhoto(thumb);
                      setCurrentIndex(idx);
                    }}
                    className={`relative w-11 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      thumb.id === selectedPhoto.id
                        ? 'border-blue-500 scale-105 shadow-md ring-2 ring-blue-400/50'
                        : 'border-transparent opacity-60 hover:opacity-100 hover:scale-102'
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Romantic Story & Compliment */}
            <div className="p-6 md:w-2/5 flex flex-col justify-between overflow-y-auto custom-scrollbar bg-white/60 dark:bg-slate-900/60 backdrop-blur-xs">
              <div className="space-y-4">
                {/* Header Category Filter */}
                <div className="flex items-center justify-between pb-3 border-b border-blue-100 dark:border-blue-950">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                      {selectedPhoto.category}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {currentIndex + 1} of {HER_GALLERY.length}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                    {selectedPhoto.title}
                  </h3>
                  <p className="font-serif italic text-xs text-blue-600 dark:text-blue-400 mt-1">
                    &ldquo;{selectedPhoto.emotionVibe}&rdquo;
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedPhoto.description}
                </p>

                {/* Romantic Card Highlight */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50/50 dark:from-slate-800 dark:to-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed shadow-2xs space-y-1.5">
                  <div className="font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 fill-current text-blue-600" />
                    <span>Why You Look Unforgettable:</span>
                  </div>
                  <p className="font-serif">{selectedPhoto.compliment}</p>
                </div>

                {/* Love Note */}
                <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/30 text-xs font-serif italic text-amber-900 dark:text-amber-200">
                  &ldquo;{selectedPhoto.loveNote}&rdquo;
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-6 pt-4 border-t border-blue-100 dark:border-blue-950 flex items-center justify-between text-xs text-slate-500">
                <span>Her Day • Nov 29</span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Forever Cherished</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
