import { useRef, useState } from 'react';
import { Film, Play, X } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/*
 * To use your own photos, place photo1.jpg through photo4.jpg inside public/images/.
 * Each card automatically falls back to a curated Unsplash photo if the local file is not added yet.
 */
const GALLERY_ITEMS = [
  {
    id: 1,
    localSrc: '/images/photo1.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    caption: 'A quiet promise',
  },
  {
    id: 2,
    localSrc: '/images/photo2.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    caption: 'Laughter & sunlit days',
  },
  {
    id: 3,
    localSrc: '/images/photo3.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80',
    caption: 'Hand in hand',
  },
  {
    id: 4,
    localSrc: '/images/photo4.jpg',
    fallbackSrc:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80',
    caption: 'Ready for forever',
  },
];

const VIDEO_POSTER_FALLBACK =
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80';

function GalleryCard({ item, onSelect }) {
  const [src, setSrc] = useState(item.localSrc);
  const [failedAll, setFailedAll] = useState(false);

  const handleError = () => {
    if (src !== item.fallbackSrc) {
      setSrc(item.fallbackSrc);
    } else {
      setFailedAll(true);
    }
  };

  return (
    <button
      type="button"
      onClick={() => !failedAll && onSelect({ ...item, activeSrc: src })}
      className="group luxury-card relative overflow-hidden rounded-2xl p-2 text-left transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B5F]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F3ECE0]">
        {!failedAll ? (
          <img
            src={src}
            alt={item.caption}
            onError={handleError}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#FAF6F0] to-[#EFE5D5] p-4 text-center">
            <span className="font-script text-3xl text-[#C59B5F]">A &amp; E</span>
            <span className="mt-1 font-serif-editorial text-xs italic text-[#6E6259]">
              {item.caption}
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C2520]/65 via-[#2C2520]/15 to-transparent p-4 opacity-90 transition-opacity group-hover:opacity-100">
          <p className="font-serif-editorial text-sm sm:text-base italic text-[#FFFDF9]">
            {item.caption}
          </p>
        </div>
      </div>
    </button>
  );
}

export default function GalleryHighlights() {
  const [ref, isVisible] = useScrollReveal();
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);
  const videoRef = useRef(null);

  const handlePlayVideo = () => {
    setIsPlayingVideo(true);
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {
        setVideoMissing(true);
      });
    }
  };

  return (
    <section
      id="gallery"
      ref={ref}
      className={`mx-auto max-w-6xl px-5 py-4 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      {/* Moments Along the Way */}
      <div className="mb-10 text-center">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9E773D]">
          Cherished Memories
        </p>
        <h2 className="font-serif-editorial text-3xl sm:text-5xl font-medium text-[#2C2520]">
          Moments Along the Way
        </h2>
        <p className="font-serif-editorial mt-2.5 text-base sm:text-lg italic text-[#6E6259]">
          From then to now, a few moments we&apos;ll always hold close...
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {GALLERY_ITEMS.map((item) => (
          <GalleryCard
            key={item.id}
            item={item}
            onSelect={setSelectedPhoto}
          />
        ))}
      </div>

      {/* Highlights Video Section */}
      <div className="mt-16 sm:mt-20">
        <div className="mb-8 text-center">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9E773D]">
            Our Story in Motion
          </p>
          <h3 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#2C2520]">
            Highlights
          </h3>
        </div>

        <div className="luxury-card mx-auto max-w-4xl overflow-hidden rounded-2xl p-2.5 sm:p-3.5">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#2C2520]">
            <video
              ref={videoRef}
              controls={isPlayingVideo && !videoMissing}
              poster={VIDEO_POSTER_FALLBACK}
              onError={() => setVideoMissing(true)}
              className="h-full w-full object-cover"
            >
              <source src="/video/highlights.mp4" type="video/mp4" />
            </video>

            {/* Custom Gold Play Overlay */}
            {!isPlayingVideo && !videoMissing && (
              <button
                type="button"
                onClick={handlePlayVideo}
                aria-label="Play highlights video"
                className="group absolute inset-0 flex flex-col items-center justify-center bg-[#2C2520]/35 backdrop-blur-[1px] transition-all duration-300 hover:bg-[#2C2520]/25"
              >
                <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-[#C59B5F] bg-[#FFFDF9]/90 text-[#9E773D] shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-[#C59B5F] text-[#C59B5F]" />
                </span>
                <span className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-[#FFFDF9]">
                  Watch Highlights
                </span>
              </button>
            )}

            {/* Graceful Fallback when /video/highlights.mp4 is not yet added */}
            {videoMissing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#2C2520]/80 px-6 text-center text-[#FFFDF9] backdrop-blur-sm">
                <Film className="mb-3 h-8 w-8 text-[#C59B5F]" />
                <p className="font-serif-editorial text-xl sm:text-2xl">
                  Highlight Film Coming Soon
                </p>
                <p className="mt-1.5 max-w-md text-xs sm:text-sm text-[#FAF6F0]/75">
                  Place your video at{' '}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#C59B5F]">
                    public/video/highlights.mp4
                  </code>{' '}
                  to showcase your reel here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2520]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl border border-[#C59B5F]/50 bg-[#FFFDF9] p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#2C2520]/70 text-[#FFFDF9] transition hover:bg-[#C59B5F]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedPhoto.activeSrc}
              alt={selectedPhoto.caption}
              className="max-h-[78vh] w-full rounded-xl object-contain"
            />
            <p className="py-3 text-center font-serif-editorial text-lg italic text-[#2C2520]">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
