"use client";

import { useRef, useState, useEffect } from "react";

export default function VideoSection() {
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (open && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    } else if (!open && videoRef.current) {
      videoRef.current.pause();
    }
  }, [open]);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Watch Our Story</h2>
          <p className="text-gray-600 mt-2">A quick look into how we craft ZipZip flavors.</p>
        </div>
        <div className="relative w-full max-w-4xl mx-auto aspect-video bg-black rounded-2xl overflow-hidden flex items-center justify-center">
          <button
            onClick={() => setOpen(true)}
            className="group flex items-center justify-center w-20 h-20 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 hover:bg-white/25 transition"
          >
            <svg className="w-8 h-8 text-white group-hover:text-orange-400 transition" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7-11-7Z" />
            </svg>
          </button>
        </div>

        {open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
            onClick={() => setOpen(false)}
          >
            <div
              className="relative w-[92vw] max-w-5xl aspect-video bg-black rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                ref={videoRef}
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                className="w-full h-full"
                controls
                autoPlay
                muted
                playsInline
              />
              <button
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 bg-white/20 text-white rounded-full p-2 hover:bg-white/30"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

