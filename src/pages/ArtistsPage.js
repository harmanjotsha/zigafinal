import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState, useCallback, useRef } from "react";

import artistsData from "../data/artists";
import artworkMeta from "../data/artworkMeta";

export default function ArtistsPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const lastScrollTimeRef = useRef(0);
  const [touchStartX, setTouchStartX] = useState(null);

  const artists = useMemo(() => {
    if (!type) return [];
    return artistsData.filter((artist) =>
      artist.types && artist.types.includes(type.toLowerCase())
    );
  }, [type]);

  const nextArtist = useCallback(() => {
    setActiveIndex((prev) => Math.min(prev + 1, artists.length - 1));
  }, [artists.length]);

  const prevArtist = useCallback(() => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Mouse Scroll Handling
  useEffect(() => {
    if (!artists.length) return;

    const onWheel = (e) => {
      // Don't navigate if scrolling inside overflow-x-auto containers
      if (e.target.closest('.overflow-x-auto')) {
        return;
      }

      // On mobile (small screens), don't navigate with vertical scroll
      // Only horizontal scroll (swipe on trackpad) should navigate
      const isMobile = window.innerWidth < 768;

      const now = Date.now();
      const throttleDelay = 500;

      if (now - lastScrollTimeRef.current < throttleDelay) return;

      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        if (e.deltaX > 0) {
          setActiveIndex((prev) => Math.min(prev + 1, artists.length - 1));
          lastScrollTimeRef.current = now;
        } else if (e.deltaX < 0) {
          setActiveIndex((prev) => Math.max(prev - 1, 0));
          lastScrollTimeRef.current = now;
        }
      } else if (e.deltaY !== 0 && !isMobile) {
        // Vertical scroll only navigates on desktop, not mobile
        if (e.deltaY > 0) {
          setActiveIndex((prev) => Math.min(prev + 1, artists.length - 1));
          lastScrollTimeRef.current = now;
        } else {
          setActiveIndex((prev) => Math.max(prev - 1, 0));
          lastScrollTimeRef.current = now;
        }
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") nextArtist();
      if (e.key === "ArrowLeft") prevArtist();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [artists.length, nextArtist, prevArtist]);

  // Touch Swipe Handling
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX) return;

    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 70) {
      if (diff > 0) {
        nextArtist();
      } else {
        prevArtist();
      }
    }

    setTouchStartX(null);
  };

  useEffect(() => {
    setActiveIndex(0);
  }, [type]);

  if (!artists.length) {
    return (
      <div className="w-full min-h-screen md:h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center px-4">
          <p className="text-xl md:text-2xl font-bold">No artists added for this category.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 transition"
          >
            ← Back
          </button>
        </div>
      </div>
    );
  }

  const activeArtist = artists[activeIndex];

  return (
    <div
      className="relative w-full min-h-screen md:h-screen overflow-x-hidden text-white bg-black"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <img
          src={activeArtist.image}
          alt="bg-blur"
          className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110"
        />
        <img
          src={activeArtist.image}
          alt="background"
          className="absolute inset-0 w-full h-full object-contain opacity-60"
        />
        <div className="absolute inset-0 bg-black/70 pointer-events-none" />
      </div>

      {/* Artist Counter - Top Right */}
      <div className="absolute top-4 md:top-6 right-4 md:right-10 z-30">
        <div className="text-xs md:text-sm text-white tracking-widest font-bold bg-black/40 px-3 py-1 rounded-full">
          {String(activeIndex + 1).padStart(2, "0")} / {String(artists.length).padStart(2, "0")}
        </div>
      </div>

      {/* MOBILE LAYOUT - VERTICAL STACKING */}
      <div className="md:hidden relative z-10 w-full pt-4 pb-32 px-4 flex flex-col gap-5 overflow-y-auto show-scrollbar" style={{ height: 'calc(100vh - 128px)' }}>
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1 text-base text-yellow-400 hover:text-yellow-300 font-bold transition"
        >
          ← Back
        </button>

        {/* Title & Type */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl font-black text-white">{activeArtist.name}</h2>
          <p className="text-sm text-yellow-400 font-bold uppercase tracking-wider">{type.toUpperCase()}</p>
          <div className="w-14 h-1 bg-yellow-400 mx-auto"></div>
        </div>

        {/* Main Image */}
        <div className="flex justify-center py-6">
          <div className="w-56 h-56 rounded-xl overflow-hidden shadow-lg border-2 border-yellow-400 flex-shrink-0">
            <img src={activeArtist.image} alt={activeArtist.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* About Artist */}
        <div className="space-y-3 border-t border-gray-600 pt-4">
          <h3 className="text-base font-black text-yellow-400 uppercase">📖 About</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            {activeArtist.bio}
          </p>
        </div>

        {/* Location Info */}
        {activeArtist.location && (
          <div className="space-y-3 border-t border-gray-600 pt-4">
            <h3 className="text-base font-black text-yellow-400 uppercase">📍 Location</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              {activeArtist.location}
            </p>
          </div>
        )}

        {/* Artwork Details */}
        {(artworkMeta[activeArtist.slug] && (() => {
          const artworkSlug = Object.keys(artworkMeta[activeArtist.slug])[0];
          const artwork = artworkMeta[activeArtist.slug][artworkSlug];
          const artworkDetails = typeof artwork === 'string'
            ? { description: artwork, title: "Untitled" }
            : artwork;

          return (
            <div className="space-y-4 border-t border-gray-600 pt-4">
              <div className="space-y-2">
                <h3 className="text-base font-black text-yellow-400 uppercase">🎨 Featured Work</h3>
                <p className="text-sm font-semibold text-gray-100">{artworkDetails.title || "Untitled"}</p>
              </div>
              {artworkDetails.description && (
                <div className="space-y-2">
                  <h3 className="text-base font-black text-yellow-400 uppercase">Description</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{artworkDetails.description}</p>
                </div>
              )}
              {(artworkDetails.category || artworkDetails.style || artworkDetails.year) && (
                <div className="text-sm text-gray-100 space-y-2">
                  {artworkDetails.category && <p>📌 <span className="text-yellow-400 font-semibold">Category:</span> {artworkDetails.category}</p>}
                  {artworkDetails.style && <p>🎭 <span className="text-yellow-400 font-semibold">Style:</span> {artworkDetails.style}</p>}
                  {artworkDetails.year && <p>📅 <span className="text-yellow-400 font-semibold">Year:</span> {artworkDetails.year}</p>}
                </div>
              )}
            </div>
          );
        })())}

        {/* Artist Thumbnails Carousel - Mobile & Responsive */}
        <div className="md:hidden border-t border-gray-600 pt-6 flex justify-center pb-4">
          <div className="relative w-full h-64 flex justify-center items-center">
            {artists.map((artist, index) => {
              const isActive = index === activeIndex;
              const totalItems = artists.length;
              
              // Create rotating semicircle orbit effect for mobile
              const angleStep = 180 / (totalItems - 1);
              const baseAngle = index * angleStep - 90;
              
              // Add rotation offset based on activeIndex for orbital motion
              const rotationOffset = activeIndex * angleStep;
              const angle = baseAngle - rotationOffset;
              
              const radius = 200;
              
              // Calculate x, y position on the rotating semicircle
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius + radius * 0.7;
              
              // Scale and visual hierarchy for mobile
              const scale = isActive ? 1.25 : 0.75;
              const opacity = isActive ? 1 : 0.6;
              const zIndex = isActive ? 50 : 10 - Math.abs(index - activeIndex);

              return (
                <div
                  key={artist.id}
                  className={`absolute transition-all duration-[1500ms] ease-in-out`}
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                >
                  <div
                    className={`rounded-full overflow-hidden border-2 flex-shrink-0 ${
                      isActive ? "w-20 h-20 border-yellow-400 shadow-[0_0_25px_rgba(250,204,21,0.7)]" : "w-16 h-16 border-gray-500 shadow-md"
                    }`}
                  >
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DESKTOP LAYOUT - 2 COLUMN GRID */}
      <div className="hidden md:grid relative z-10 h-full w-full grid-cols-[1fr_1.2fr] gap-12 px-12 py-8 overflow-hidden pb-32">
        
        {/* LEFT PANEL - TEXT CONTENT */}
        <div className="flex flex-col justify-start gap-8 h-full overflow-y-auto pr-4 hide-scrollbar">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1 text-base text-yellow-400 hover:text-yellow-300 transition font-black w-fit"
          >
            ← Back
          </button>

          <div className="text-left">
            <h1 className="text-7xl font-black mb-6 leading-tight text-white">
              {activeArtist.name}
            </h1>
            <div className="w-20 h-1.5 bg-yellow-400 mb-8"></div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-lg text-gray-100 leading-relaxed text-justify font-semibold">
                {activeArtist.bio}
              </p>
            </div>

            {activeArtist.location && (
              <div className="space-y-3 border-t border-gray-600 pt-6">
                <h3 className="text-xl font-bold text-yellow-400">📍 Location</h3>
                <p className="text-base text-gray-100 leading-relaxed">
                  {activeArtist.location}
                </p>
              </div>
            )}
          </div>

          {artworkMeta[activeArtist.slug] && (() => {
            const artworkSlug = Object.keys(artworkMeta[activeArtist.slug])[0];
            const artwork = artworkMeta[activeArtist.slug][artworkSlug];
            const artworkDetails = typeof artwork === 'string'
              ? { description: artwork, title: "Untitled" }
              : artwork;

            return (
              <div className="border-t border-gray-600 pt-6 pb-6">
                <h3 className="text-xl font-bold text-yellow-400 mb-6">Featured Work</h3>
                <div className="space-y-4">
                  <p className="text-base text-gray-100 leading-relaxed font-semibold">
                    <span className="text-yellow-400 font-bold text-lg">Title:</span> {artworkDetails.title || "Untitled"}
                  </p>
                  {artworkDetails.description && (
                    <p className="text-base text-gray-100 leading-relaxed font-semibold">
                      <span className="text-yellow-400 font-bold text-lg">Description:</span> {artworkDetails.description}
                    </p>
                  )}
                  {(artworkDetails.category || artworkDetails.style || artworkDetails.year) && (
                    <div className="text-base text-gray-100 space-y-3">
                      {artworkDetails.category && <p>📌 <span className="text-yellow-400 font-semibold text-lg">Category:</span> {artworkDetails.category}</p>}
                      {artworkDetails.style && <p>🎭 <span className="text-yellow-400 font-semibold text-lg">Style:</span> {artworkDetails.style}</p>}
                      {artworkDetails.year && <p>📅 <span className="text-yellow-400 font-semibold text-lg">Year:</span> {artworkDetails.year}</p>}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* RIGHT PANEL - IMAGES */}
        <div className="relative flex flex-col justify-start items-center h-full pt-12">
          {/* Main Artist Image */}
          <div className="flex justify-center items-center w-full max-w-full mb-12">
            <div
              className="relative w-full max-w-[520px] h-[550px] rounded-xl overflow-hidden border-4 border-yellow-400 shadow-2xl shadow-yellow-400/40 cursor-pointer hover:shadow-yellow-400/70 transition-all duration-300 flex items-center justify-center flex-shrink-0"
            >
              <img
                src={activeArtist.image}
                alt={activeArtist.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>

        {/* Artist Carousel - Full Width Bottom Center */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex justify-center items-center w-full">
          <div className="relative w-screen h-80 flex justify-center items-center">
            {artists.map((artist, index) => {
              const isActive = index === activeIndex;
              const totalItems = artists.length;
              
              // Create rotating semicircle orbit effect
              const angleStep = 180 / (totalItems - 1);
              const baseAngle = index * angleStep - 90;
              
              // Add rotation offset based on activeIndex for orbital motion
              const rotationOffset = activeIndex * angleStep;
              const angle = baseAngle - rotationOffset;
              
              const radius = 340;
              
              // Calculate x, y position on the rotating semicircle
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius + radius;
              
              // Scale and visual hierarchy
              const scale = isActive ? 1.4 : 0.8;
              const opacity = isActive ? 1 : 0.7;
              const zIndex = isActive ? 50 : 10 - Math.abs(index - activeIndex);

              return (
                <div
                  key={artist.id}
                  className={`absolute transition-all duration-[1500ms] ease-in-out cursor-pointer`}
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                >
                  <div
                    className={`rounded-full overflow-hidden border-3 flex-shrink-0 ${isActive ? "w-32 h-32 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.8)]" : "w-24 h-24 border-gray-500 hover:border-yellow-300 shadow-lg"}`}
                  >
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
