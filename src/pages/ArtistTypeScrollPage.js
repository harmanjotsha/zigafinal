import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
// import logo from "../assets/images/Logo.png";

import artistsData from "../data/artists";
import artworkMeta from "../data/artworkMeta";

import paintingImg from "../assets/images/artist-types/paintings.jpg";
import sculptureImg from "../assets/images/artist-types/sculpture.jpg";
import photographyImg from "../assets/images/artist-types/photography.jpg";
import printsImg from "../assets/images/artist-types/prints.webp";
import digitalImg from "../assets/images/artist-types/digital.jpg";
import drawingsImg from "../assets/images/artist-types/drawings.jpg";


const artistTypes = [
  {
    label: "Digital Artwork",
    slug: "digital",
    image: digitalImg,
    // image: require("../assets/images/artist-types/digital.jpg"),
    description:
      "Digital artwork is a modern form of visual art created using advanced digital tools and software. Artists use platforms like Adobe Photoshop, Illustrator, and Procreate to design graphics, illustrations, and animations with precision and creativity. It plays an important role in today's digital era, especially in web design, advertising, gaming, and social media. Digital art allows easy editing and faster production compared to traditional methods, helping artists create visually engaging designs for a global audience.",
    type: "Digital Medium",
    tools: "Adobe Photoshop, Adobe Illustrator, Procreate, Clip Studio Paint, Blender",
    techniques: "Digital Painting, Vector Graphics, 3D Rendering, Photo Manipulation",
    applications: "Web Design, Advertising, Gaming, Social Media, Animation",
    keyFeatures: "Non-destructive editing, Layer-based composition, Unlimited color palette, Easy revisions"
  },
  {
    label: "Drawings",
    slug: "drawings",
    image: drawingsImg,
    // image: require("../assets/images/artist-types/drawings.jpg"),
    description:
      "Drawings capture pure artistic expression through line, form, and shadow. They range from quick sketches to detailed studies, representing the foundational art form that develops observation and technical skills. Drawings can be realistic or abstract, using various techniques to create depth and emotion.",
    type: "Drawing Medium",
    tools: "Graphite Pencils, Charcoal, Ink, Colored Pencils, Pastels, Fine-liner Pens",
    techniques: "Hatching, Cross-hatching, Blending, Stippling, Perspective Drawing",
    applications: "Fine Art, Illustration, Concept Art, Figure Studies, Architectural Sketches",
    keyFeatures: "Direct creative expression, Immediate feedback, Versatile materials, Portable"
  },
  {
    label: "Paintings",
    slug: "paintings",
    image: paintingImg,
    description:
      "Paintings bring stories to life through color, texture, and brush strokes on canvas. Each artwork reflects the emotions and imagination of the artist. Through different styles and techniques, painters express unique perspectives. A single painting can capture moments, memories, and powerful feelings forever.",
    type: "Painting Medium",
    tools: "Oil Paint, Acrylic Paint, Watercolor, Canvas, Brushes, Palette Knives",
    techniques: "Impasto, Glazing, Dry Brush, Wet-on-wet, Scumbling",
    applications: "Fine Art, Portraiture, Landscape, Still Life, Murals",
    keyFeatures: "Rich color depth, Tactile texture, Time investment, Lasting durability"
  },
  {
    label: "Sculpture",
    slug: "sculpture",
    image: sculptureImg,
    // image: require("../assets/images/artist-types/scul.jpg"),
    description:
      "Sculptures transform materials into powerful three-dimensional art forms that occupy real space. Artists shape stone, metal, clay, or wood into meaningful creations. Each sculpture adds depth, texture, and presence to its surroundings. They tell stories and express emotions through form and structure.",
    type: "3D Sculptural Form",
    tools: "Clay, Stone, Metal, Wood, Casting Equipment, Chisels, Welding Tools",
    techniques: "Carving, Modeling, Casting, Welding, Assembly, Stone Cutting",
    applications: "Public Art, Monuments, Gallery Installations, Decorative Pieces, Architectural Elements",
    keyFeatures: "Three-dimensional perspective, Spatial engagement, Tactile qualities, Permanent presence"
  },

  {
    label: "Photography",
    slug: "photography",
    image: photographyImg,
    // image: require("../assets/images/artist-types/photography.jpg"),
    description:
      "Photography captures reality, emotion, and perspective through the lens, transforming moments into timeless visual stories. It freezes special memories in a single powerful frame. Through light, angles, and composition, photographers create meaningful images. Every photograph preserves a moment that can be cherished forever.",
    type: "Light-based Medium",
    tools: "Digital Camera, DSLR, Mirrorless Cameras, Lenses, Tripods, Lighting Equipment, Adobe Lightroom",
    techniques: "Composition, Lighting, Exposure Control, Depth of Field, Post-processing",
    applications: "Portrait, Landscape, Commercial, Documentary, Fine Art, Fashion, Events",
    keyFeatures: "Authentic representation, Instant capture, Versatile perspectives, Emotional documentation"
  },

  {
    label: "Prints",
    slug: "prints",
    image: printsImg,
    // image: require("../assets/images/artist-types/prints.webp"),
    description:
      "Printmakers transform original artworks into refined collectible editions. They use techniques like engraving, etching, and screen printing to create detailed impressions. Each print maintains the essence of the original design while allowing multiple copies. Their work makes art more accessible while preserving its unique beauty.",
    type: "Print Medium",
    tools: "Printing Plates, Screen Printing Frame, Ink, Press Equipment, Chisels, Acid Bath",
    techniques: "Etching, Engraving, Screen Printing, Lithography, Relief Printing, Digital Printing",
    applications: "Fine Art Editions, Posters, Commercial Prints, Book Illustrations, Art Reproduction",
    keyFeatures: "Multiple editions, Precise detail, Traditional craftsmanship, Accessibility, Collectibility"
  },
];

export default function ArtistTypeScrollPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const lastScrollTimeRef = useRef(0);
  
  // Check if we're on an inner artist page
  const isInnerPage = location.pathname.startsWith('/artists/');

  // Reset to first item when coming back to home page
  useEffect(() => {
    if (location.pathname === '/') {
      setActiveIndex(0);
    }
  }, [location.pathname]);

  const nextArtist = () => {
    setActiveIndex((i) => Math.min(i + 1, artistTypes.length - 1));
  };

  const prevArtist = () => {
    setActiveIndex((i) => Math.max(i - 1, 0));
  };

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX) return;

    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    // Swipe threshold
    if (Math.abs(diff) > 70) {
      if (diff > 0) {
        nextArtist();   // swipe left → next
      } else {
        prevArtist();   // swipe right → previous
      }
    }

    setTouchStartX(null);
  };

  useEffect(() => {
    const onWheel = (e) => {
      // Don't navigate if scrolling inside overflow-x-auto containers
      if (e.target.closest('.overflow-x-auto')) {
        return;
      }

      // On mobile (small screens), don't navigate with vertical scroll
      // Only horizontal scroll (swipe on trackpad) should navigate
      const isMobile = window.innerWidth < 768;
      
      const now = Date.now();
      const throttleDelay = 500; // Increased throttle to 500ms per action

      // Only process if enough time has passed since last action
      if (now - lastScrollTimeRef.current < throttleDelay) {
        return;
      }

      // Listen for horizontal scroll (deltaX) for left/right navigation
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        // Horizontal scroll detected
        if (e.deltaX > 0) {
          // Scrolling right → next
          setActiveIndex((i) => Math.min(i + 1, artistTypes.length - 1));
          lastScrollTimeRef.current = now;
        } else if (e.deltaX < 0) {
          // Scrolling left → previous
          setActiveIndex((i) => Math.max(i - 1, 0));
          lastScrollTimeRef.current = now;
        }
      } else if (e.deltaY !== 0 && !isMobile) {
        // Vertical scroll only navigates on desktop, not mobile
        if (e.deltaY > 0) {
          setActiveIndex((i) => Math.min(i + 1, artistTypes.length - 1));
          lastScrollTimeRef.current = now;
        } else {
          setActiveIndex((i) => Math.max(i - 1, 0));
          lastScrollTimeRef.current = now;
        }
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((i) =>
          Math.min(i + 1, artistTypes.length - 1)
        );
      }

      if (e.key === "ArrowLeft") {
        setActiveIndex((i) =>
          Math.max(i - 1, 0)
        );
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div
      className="relative w-full min-h-screen md:h-screen overflow-x-hidden bg-black text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >

      {/* MOBILE BACKGROUND - Top portion only */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-40 z-0 overflow-hidden">
        <img
          src={artistTypes[activeIndex].image}
          alt="background-blur"
          className="absolute inset-0 w-full h-full object-cover blur-sm opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/70" />
      </div>

      {/* DESKTOP BACKGROUND - Full screen */}
      <div className="hidden md:block absolute inset-0 z-0 overflow-hidden">
        <img
          src={artistTypes[activeIndex].image}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover blur-sm opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/10 to-black/20" />
      </div>

      {/* MOBILE GRADIENT OVERLAY */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-full bg-gradient-to-b from-black/20 via-black/60 to-black z-5 pointer-events-none" />

      {/* LOGO – TOP LEFT */}
      {/* <div className="absolute top-6 left-6 z-20">
        <img src={logo} alt="Ziggratus" className="w-28 opacity-90" />
      </div> */}

      {/* COUNTER - Top Right */}
      <div className="absolute top-4 md:top-6 right-4 md:right-10 z-50 flex flex-col items-end">
        <div className="text-xs md:text-sm text-white tracking-widest font-bold bg-black/40 px-3 py-1 rounded-full">
          {String(activeIndex + 1).padStart(2, "0")} / {String(artistTypes.length).padStart(2, "0")}
        </div>
      </div>

      {/* MOBILE LAYOUT - Same 2 Column Structure (Responsive) */}
      <div className="md:hidden relative z-10 h-full w-full grid grid-cols-1 gap-6 px-4 py-8 overflow-y-auto pb-32">
        
        {/* LEFT PANEL – TEXT CONTENT */}
        <div className="flex flex-col justify-start gap-6 h-full">
          <div className="text-center">
            <h1 className="text-4xl font-black mb-3 leading-tight">
              {artistTypes[activeIndex].label}
            </h1>
            <div className="w-12 h-1 bg-yellow-400 mx-auto mb-4"></div>
          </div>

          {/* Main Description in Paragraph Format */}
          <div className="space-y-3">
            <p className="text-sm text-gray-100 leading-relaxed text-justify font-semibold">
              {artistTypes[activeIndex].description}
            </p>
            
            <p className="text-sm text-gray-100 leading-relaxed text-justify font-semibold">
              This medium encompasses various techniques including {artistTypes[activeIndex].techniques}. Artists working in {artistTypes[activeIndex].label.toLowerCase()} utilize professional tools and software such as {artistTypes[activeIndex].tools.split(",")[0]}, {artistTypes[activeIndex].tools.split(",")[1]}, and other specialized equipment to bring their creative visions to life.
            </p>

            <p className="text-sm text-gray-100 leading-relaxed text-justify font-semibold">
              The applications of {artistTypes[activeIndex].label.toLowerCase()} are diverse and extensive, including {artistTypes[activeIndex].applications}. This art form is valued for its {artistTypes[activeIndex].keyFeatures?.toLowerCase()}, making it highly versatile across industries.
            </p>
          </div>

          {/* Artwork Types and Statistics */}
          <div className="border-t border-gray-600 pt-4">
            <h3 className="text-lg font-bold text-yellow-400 mb-3">Artwork Collection</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-100 leading-relaxed font-semibold">
                <span className="text-yellow-400 font-bold">Total Artworks in Collection:</span> {Object.keys(artworkMeta).filter(artist => {
                  const artistData = artistsData.find(a => a.slug === artist);
                  return artistData && artistData.types && artistData.types.includes(artistTypes[activeIndex].slug.toLowerCase());
                }).length} pieces
              </p>
              <p className="text-sm text-gray-100 leading-relaxed font-semibold">
                <span className="text-yellow-400 font-bold">Featured Artists:</span> Multiple talented artists specializing in {artistTypes[activeIndex].label.toLowerCase()}
              </p>
              <p className="text-sm text-gray-100 leading-relaxed font-semibold">
                <span className="text-yellow-400 font-bold">Art Styles:</span> Ranging from contemporary to traditional, each piece reflects unique artistic vision and technical mastery.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL – IMAGES */}
        <div className="relative flex flex-col justify-start items-center">
          {/* Main Image - Top Aligned */}
          <div className="flex justify-center items-center w-full">
            <div
              className="relative w-full max-w-[400px] h-[350px] rounded-xl overflow-hidden border-4 border-yellow-400 shadow-2xl shadow-yellow-400/40 cursor-pointer hover:shadow-yellow-400/70 transition-all duration-300 flex items-center justify-center flex-shrink-0"
              onClick={() => !isInnerPage && navigate(`/artists/${artistTypes[activeIndex].slug}`)}
            >
              <img
                src={artistTypes[activeIndex].image}
                alt={artistTypes[activeIndex].label}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Mobile Thumbnail Carousel - Smooth Semicircle Orbit */}
          <div className="relative w-full h-56 flex justify-center items-center mt-6">
            {artistTypes.map((type, index) => {
              const isActive = index === activeIndex;
              const totalItems = artistTypes.length;
              
              // Create rotating semicircle orbit effect for mobile
              const angleStep = 180 / (totalItems - 1);
              const baseAngle = index * angleStep - 90;
              
              // Add rotation offset based on activeIndex for orbital motion
              const rotationOffset = activeIndex * angleStep;
              const angle = baseAngle - rotationOffset;
              
              const radius = 140;
              
              // Calculate x, y position on the rotating semicircle
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius + radius * 0.7;
              
              // Scale and visual hierarchy for mobile
              const scale = isActive ? 1.2 : 0.7;
              const opacity = isActive ? 1 : 0.6;
              const zIndex = isActive ? 50 : 10 - Math.abs(index - activeIndex);

              return (
                <div
                  key={type.slug}
                  className={`absolute transition-all duration-[1500ms] ease-in-out`}
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                >
                  <div
                    className={`rounded-full overflow-hidden border-2 ${
                      isActive ? "w-16 h-16 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.7)]" : "w-12 h-12 border-gray-500 shadow-md"
                    }`}
                  >
                    <img
                      src={type.image}
                      alt={type.label}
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
      <div className="hidden md:grid relative z-10 h-full w-full grid-cols-[1fr_1fr] gap-16 px-16 py-12 overflow-hidden">

        {/* LEFT PANEL – TEXT CONTENT */}
        <div className="flex flex-col justify-start gap-8 h-full overflow-y-auto pr-6">
          <div className="text-center">
            <h1 className="text-6xl font-black mb-4 leading-tight">
              {artistTypes[activeIndex].label}
            </h1>
            <div className="w-16 h-1 bg-yellow-400 mx-auto mb-6"></div>
          </div>

          {/* Main Description in Paragraph Format */}
          <div className="space-y-4">
            <p className="text-base text-gray-100 leading-relaxed text-justify font-semibold">
              {artistTypes[activeIndex].description}
            </p>
            
            <p className="text-base text-gray-100 leading-relaxed text-justify font-semibold">
              This medium encompasses various techniques including {artistTypes[activeIndex].techniques}. Artists working in {artistTypes[activeIndex].label.toLowerCase()} utilize professional tools and software such as {artistTypes[activeIndex].tools.split(",")[0]}, {artistTypes[activeIndex].tools.split(",")[1]}, and other specialized equipment to bring their creative visions to life.
            </p>

            <p className="text-base text-gray-100 leading-relaxed text-justify font-semibold">
              The applications of {artistTypes[activeIndex].label.toLowerCase()} are diverse and extensive, including {artistTypes[activeIndex].applications}. This art form is valued for its {artistTypes[activeIndex].keyFeatures?.toLowerCase()}, making it highly versatile across industries.
            </p>
          </div>

          {/* Artwork Types and Statistics */}
          <div className="border-t border-gray-600 pt-6">
            <h3 className="text-lg font-bold text-yellow-400 mb-4">Artwork Collection</h3>
            <div className="space-y-3">
              <p className="text-sm text-gray-100 leading-relaxed font-semibold">
                <span className="text-yellow-400 font-bold">Total Artworks in Collection:</span> {Object.keys(artworkMeta).filter(artist => {
                  const artistData = artistsData.find(a => a.slug === artist);
                  return artistData && artistData.types && artistData.types.includes(artistTypes[activeIndex].slug.toLowerCase());
                }).length} pieces
              </p>
              <p className="text-sm text-gray-100 leading-relaxed font-semibold">
                <span className="text-yellow-400 font-bold">Featured Artists:</span> Multiple talented artists specializing in {artistTypes[activeIndex].label.toLowerCase()}
              </p>
              <p className="text-sm text-gray-100 leading-relaxed font-semibold">
                <span className="text-yellow-400 font-bold">Art Styles:</span> Ranging from contemporary to traditional, each piece reflects unique artistic vision and technical mastery.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL – IMAGES */}
        <div className="relative flex flex-col justify-start items-center h-full pt-12">
          {/* Main Image - Top Aligned */}
          <div className="flex justify-center items-center w-full max-w-full">
            <div
              className="relative w-full max-w-[520px] h-[550px] rounded-xl overflow-hidden border-4 border-yellow-400 shadow-2xl shadow-yellow-400/40 cursor-pointer hover:shadow-yellow-400/70 transition-all duration-300 flex items-center justify-center flex-shrink-0"
              onClick={() => !isInnerPage && navigate(`/artists/${artistTypes[activeIndex].slug}`)}
            >
              <img
                src={artistTypes[activeIndex].image}
                alt={artistTypes[activeIndex].label}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>
        </div>

        {/* IMAGE CAROUSEL - Full Width Bottom Center Semi-Circle */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex justify-center items-center">
          <div className="relative w-screen h-80 flex justify-center items-center">
            {artistTypes.map((type, index) => {
              const isActive = index === activeIndex;
              const totalItems = artistTypes.length;
              
              // Create rotating semicircle orbit effect
              const angleStep = 180 / (totalItems - 1);
              const baseAngle = index * angleStep - 90;
              
              // Add rotation offset based on activeIndex for orbital motion
              const rotationOffset = activeIndex * angleStep;
              const angle = baseAngle - rotationOffset;
              
              const radius = 280;
              
              // Calculate x, y position on the rotating semicircle
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius + radius;
              
              // Scale and visual effects
              const scale = isActive ? 1.35 : 0.8;
              const opacity = isActive ? 1 : 0.7;
              const zIndex = isActive ? 50 : 10 - Math.abs(index - activeIndex);

              return (
                <div
                  key={type.slug}
                  className={`absolute transition-all duration-[1500ms] ease-in-out cursor-pointer`}
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                >
                  <div
                    className={`rounded-full overflow-hidden border-3 flex-shrink-0 ${isActive ? "w-32 h-32 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.8)]" : "w-24 h-24 border-gray-500 shadow-lg hover:shadow-xl hover:border-yellow-300"}`}
                  >
                    <img
                      src={type.image}
                      alt={type.label}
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
