import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Maximize2, Camera } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { PhotoLightbox } from '../lightbox/PhotoLightbox';
import { GALLERY_PHOTOS } from '../../data/gallery';

export const Section5Gallery: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [erroredImages, setErroredImages] = useState<Record<number, boolean>>({});

  const handleImageError = (id: number) => {
    setErroredImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="gallery"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 bg-gradient-to-b from-midnight-950 via-burgundy-950/60 to-midnight-950 overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-dustyRose-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-20 max-w-6xl w-full mx-auto">
        <SectionHeader
          number="SECTION 05"
          badge="Her Beautiful World 📸"
          title="Moments That Take Breath Away"
          subtitle="Every photograph captures an emotion, but your grace makes every frame eternal."
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_PHOTOS.map((photo, index) => {
            const isError = erroredImages[photo.id];

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                onClick={() => setSelectedPhotoIndex(index)}
                className="group relative cursor-pointer"
              >
                {/* Luxury Outer Frame */}
                <div className="relative rounded-2xl p-2.5 bg-gradient-to-b from-burgundy-900/80 via-burgundy-950/90 to-burgundy-900/80 border border-gold-400/30 shadow-[0_15px_40px_rgba(0,0,0,0.6)] group-hover:border-gold-400/70 group-hover:shadow-glow-gold transition-all duration-500 overflow-hidden">
                  {/* Subtle Corner Filigree */}
                  <span className="absolute top-2 left-2 text-gold-400/40 text-[10px]">✦</span>
                  <span className="absolute top-2 right-2 text-gold-400/40 text-[10px]">✦</span>
                  <span className="absolute bottom-2 left-2 text-gold-400/40 text-[10px]">✦</span>
                  <span className="absolute bottom-2 right-2 text-gold-400/40 text-[10px]">✦</span>

                  {/* Image Container */}
                  <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-burgundy-950">
                    {!isError ? (
                      <img
                        src={photo.src}
                        alt={photo.title}
                        onError={() => handleImageError(photo.id)}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        loading="lazy"
                      />
                    ) : (
                      /* Elegant Aesthetic Placeholder Frame */
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-burgundy-950 via-[#180510] to-burgundy-900/80">
                        <div className="w-14 h-14 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center mb-3 text-gold-300 group-hover:scale-110 transition-transform">
                          <Camera className="w-6 h-6 text-gold-400" />
                        </div>
                        <span className="text-[10px] font-mono tracking-widest text-gold-400/80 uppercase mb-1">
                          {photo.subtitle}
                        </span>
                        <h4 className="font-serif text-lg text-cream-100 font-medium">
                          {photo.title}
                        </h4>
                        <p className="text-[11px] text-dustyRose-200/70 font-sans mt-2 max-w-[200px]">
                          Drop your photo into <br />
                          <span className="text-gold-300 font-mono text-[10px]">
                            {photo.src}
                          </span>
                        </p>
                      </div>
                    )}

                    {/* Dark gradient overlay for caption readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/90 via-transparent to-black/20 opacity-60 group-hover:opacity-80 transition-opacity" />

                    {/* Hover expand button */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-burgundy-950/80 border border-gold-400/40 flex items-center justify-center text-gold-300 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                      <Maximize2 className="w-4 h-4" />
                    </div>

                    {/* Caption at bottom */}
                    <div className="absolute inset-x-0 bottom-0 p-4 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-gold-400/80 mb-1">
                        <span>{photo.subtitle}</span>
                        <Heart className="w-3 h-3 text-dustyRose-400 fill-current" />
                      </div>
                      <h4 className="font-serif text-base sm:text-lg text-cream-50 font-semibold truncate">
                        {photo.title}
                      </h4>
                      <p className="font-serif italic text-xs text-dustyRose-200/80 line-clamp-1 mt-0.5">
                        "{photo.caption}"
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center text-xs text-dustyRose-300/60 font-serif italic mt-10">
          Click on any photo to open in fullscreen gallery mode with full resolution.
        </p>
      </div>

      {/* Lightbox Modal */}
      <PhotoLightbox
        photos={GALLERY_PHOTOS}
        currentIndex={selectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
        onSelectIndex={(index) => setSelectedPhotoIndex(index)}
      />
    </section>
  );
};
