"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { getCategoryBySlug } from "@/app/data/cards";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const category = getCategoryBySlug(slug);
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Category not found.
      </div>
    );
  }

  const total = category.cards.length;
  const cardNum = category.cards[index];
  const src = `/Cards/${category.folder}/${cardNum}.png`;

  function prev() {
    setIndex((i) => (i > 0 ? i - 1 : i));
  }

  function next() {
    setIndex((i) => (i < total - 1 ? i + 1 : i));
  }

  function onTouchStart(e: React.TouchEvent) {
    setTouchStart(e.touches[0].clientX);
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? next() : prev();
    }
    setTouchStart(null);
  }

  return (
    <div className={`min-h-screen flex flex-col ${category.bg}`}>
      {/* Header */}
      <div className={`${category.color} px-4 pt-12 pb-5 flex items-center gap-3`}>
        <button
          onClick={() => router.back()}
          className="text-white/80 hover:text-white text-2xl leading-none pr-1"
          aria-label="Back"
        >
          ‹
        </button>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
            {category.emoji} {slug.toUpperCase()}
          </p>
          <h1 className={`text-lg font-black leading-tight ${category.textColor}`}>
            {category.title}
          </h1>
        </div>
      </div>

      {/* Card viewer */}
      <div
        className="flex-1 flex flex-col items-center justify-center px-4 py-6 select-none"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Progress */}
        <p className="text-xs text-gray-400 font-medium mb-4 tracking-wide">
          {index + 1} of {total}
        </p>

        {/* Card image */}
        <div className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl bg-white">
          <Image
            key={src}
            src={src}
            alt={`Card ${cardNum}`}
            width={600}
            height={800}
            className="w-full h-auto"
            priority
          />
        </div>

        {/* Nav buttons */}
        <div className="flex gap-6 mt-8">
          <button
            onClick={prev}
            disabled={index === 0}
            className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-2xl text-gray-600 disabled:opacity-30 active:scale-95 transition-transform"
            aria-label="Previous card"
          >
            ←
          </button>
          <button
            onClick={next}
            disabled={index === total - 1}
            className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center text-2xl text-gray-600 disabled:opacity-30 active:scale-95 transition-transform"
            aria-label="Next card"
          >
            →
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex gap-1.5 mt-5 flex-wrap justify-center max-w-xs">
          {category.cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === index ? "bg-gray-700 scale-125" : "bg-gray-300"
              }`}
              aria-label={`Go to card ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
