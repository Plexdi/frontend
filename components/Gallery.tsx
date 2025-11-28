"use client";

import { useState } from "react";
import Image from "next/image";
import { artworks } from "../data/artwork";
import { clsx } from "clsx";

export default function Gallery() {
  const [filter, setFilter] = useState<string>("All");
  const [selectedArt, setSelectedArt] = useState<any>(null);

  const categories = ["All", ...Array.from(new Set(artworks.map((a) => a.category)))];

  const filteredArt =
    filter === "All" ? artworks : artworks.filter((art) => art.category === filter);

  return (
    <>
      <section id="gallery" className="py-24 px-4 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Selected Works</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={clsx(
                    "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 border-2",
                    filter === cat
                      ? "bg-primary border-primary text-stone-900 shadow-md"
                      : "bg-transparent border-stone-200 text-text-muted hover:border-primary/50"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArt.map((art) => (
              <div
                key={art.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 cursor-pointer"
                onClick={() => setSelectedArt(art)}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={art.imageUrl}
                    alt={art.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                    <h3 className="text-2xl font-bold mb-1">{art.title}</h3>
                    <span className="text-sm font-medium text-primary-light">
                      {art.year}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex justify-between items-center bg-white">
                  <span className="font-bold text-lg text-text-main">{art.title}</span>
                  <span className="text-xs font-semibold px-2 py-1 bg-stone-100 text-text-muted rounded-md">
                    {art.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULLSCREEN MODAL */}
      {selectedArt && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[9999] p-4"
          onClick={() => setSelectedArt(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedArt.imageUrl}
              alt={selectedArt.title}
              width={2000}
              height={1000}
              className="w-full h-full object-contain rounded-lg shadow-2xl"
            />

            {/* Close button */}
            <button
              onClick={() => setSelectedArt(null)}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white backdrop-blur-md p-2 rounded-full transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
