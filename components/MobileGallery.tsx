"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/** Phone product gallery: swipe between full-width photos, dots show position. */
export default function MobileGallery({ images, alt }: { images: (string | null)[]; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setI(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <div className="relative">
      <div ref={ref} onScroll={onScroll} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((src, k) => (
          <div key={k} className="relative aspect-[4/5] w-full shrink-0 snap-start bg-petal">
            {src ? (
              <Image src={src} alt={`${alt} ${k + 1}`} fill sizes="100vw" priority={k === 0} className="object-cover" />
            ) : (
              <div className="art-placeholder absolute inset-0" />
            )}
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
          {images.map((_, k) => (
            <span key={k} className={`h-1.5 w-1.5 rounded-full ${k === i ? "bg-white" : "bg-white/50"}`} />
          ))}
        </div>
      )}
    </div>
  );
}
