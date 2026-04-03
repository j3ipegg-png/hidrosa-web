import React from 'react';

export const Component = () => {
  // Images for the infinite scroll - using Unsplash URLs tailored for Hidrosa (Industrial, CNC, hydraulics)
  const images = [
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop", // CNC Machining
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop", // Industrial pipes
    "https://images.unsplash.com/photo-1611077544775-585ee585489f?q=80&w=2070&auto=format&fit=crop", // Maintenance
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop", // Heavy machinery
    "https://images.unsplash.com/photo-1563968743333-044cef800ab3?q=80&w=2070&auto=format&fit=crop", // Engineering blueprints
    "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=2070&auto=format&fit=crop"  // Engineering tools
  ];

  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images];

  return (
    <>
      <style>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 2));
          }
        }

        .infinite-scroll {
          animation: scroll-left 30s linear infinite;
          width: max-content;
        }

        .infinite-scroll:hover {
          animation-play-state: paused;
        }

        .scroll-container {
          mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
        }

        .image-item {
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.4s ease;
        }

        .image-item:hover {
          transform: scale(1.05) translateY(-10px);
          filter: brightness(1.1) drop-shadow(0 0 20px rgba(250, 204, 21, 0.4));
          z-index: 10;
        }
      `}</style>
      
      <div className="w-full bg-[#0F172A] relative overflow-hidden flex flex-col items-center justify-center py-20">
        
        <div className="text-center mb-12 relative z-10 px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestros <span className="text-[#FACC15]">Proyectos</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Un vistazo a nuestras instalaciones de manufactura y piezas hidráulicas de alta precisión.</p>
        </div>

        {/* Scrolling images container */}
        <div className="relative z-10 w-full flex items-center justify-center py-8">
          <div className="scroll-container w-full">
            <div className="infinite-scroll flex gap-6 px-6">
              {duplicatedImages.map((image, index) => (
                <div
                  key={index}
                  className="image-item flex-shrink-0 w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] rounded-2xl overflow-hidden border border-white/10 relative group"
                >
                  <div className="absolute inset-0 bg-[#0F172A]/40 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                  <img
                    src={image}
                    alt={`Proyecto Industrial ${(index % images.length) + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
