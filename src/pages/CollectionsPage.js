import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
// import logo from "../assets/images/Logo.png";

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
      "Digital artists create modern visual experiences using innovative technology.They blend creativity with software tools to design stunning graphics and animations.From social media content to immersive web designs, their work shapes the digital world.With imagination and technology combined, they turn ideas into powerful visual stories."
    // "Digital artists create modern visual experiences using innovative technology.",
  },
  {
    label: "Drawings",
    slug: "drawings",
    image: drawingsImg,
    // image: require("../assets/images/artist-types/drawings.jpg"),
    description:
      "They use tools like Photoshop, Illustrator, and 3D software to bring ideas to life.Digital artists work on branding, websites, games, and social media visuals.Their designs communicate messages in a creative and engaging way.In today's digital era, their skills are highly valuable and in demand.",
  },
  {
    label: "Paintings",
    slug: "paintings",
    image: paintingImg,
    description:
      "Paintings bring stories to life through color, texture, and brush strokes on canvas.Each artwork reflects the emotions and imagination of the artist.Through different styles and techniques, painters express unique perspectives.A single painting can capture moments, memories, and powerful feelings forever.",
  },
  {
    label: "Sculpture",
    slug: "sculpture",
    image: sculptureImg,
    // image: require("../assets/images/artist-types/scul.jpg"),
    description:
      "Sculptures transform materials into powerful three-dimensional art forms that occupy real space.Artists shape stone, metal, clay, or wood into meaningful creations.Each sculpture adds depth, texture, and presence to its surroundings.They tell stories and express emotions through form and structure.",
  },

  {
    label: "Photography",
    slug: "photography",
    image: photographyImg,
    // image: require("../assets/images/artist-types/photography.jpg"),
    description:
      "Photography captures reality, emotion, and perspective through the lens, transforming moments into timeless visual stories.It freezes special memories in a single powerful frame.Through light, angles, and composition, photographers create meaningful images.Every photograph preserves a moment that can be cherished forever.",
  },

  {
    label: "Prints",
    slug: "prints",
    image: printsImg,
    // image: require("../assets/images/artist-types/prints.webp"),
    description:
      "Printmakers transform original artworks into refined collectible editions.They use techniques like engraving, etching, and screen printing to create detailed impressions.Each print maintains the essence of the original design while allowing multiple copies.Their work makes art more accessible while preserving its unique beauty.",
  },
];

export default function ArtistTypeScrollPage() {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const lastScrollTimeRef = useRef(0);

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
      } else if (e.deltaY !== 0) {
        // Fallback: vertical scroll for up/down navigation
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
      className="relative w-full h-screen overflow-hidden bg-black text-white"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={artistTypes[activeIndex].image}
          alt="background-blur"
          className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110"
        />
        <img
          src={artistTypes[activeIndex].image}
          alt="background"
          className="absolute inset-0 w-full h-full object-contain"
        />
        <div className="absolute inset-0 bg-black/60 pointer-events-none" />
      </div>

      {/* LOGO – TOP LEFT */}
      {/* <div className="absolute top-6 left-6 z-20">
        <img src={logo} alt="Ziggratus" className="w-28 opacity-90" />
      </div> */}

      {/* LAYOUT */}
      <div className="relative z-10 h-full flex flex-col md:grid md:grid-cols-[0.8fr_1fr_0.8fr] px-3 sm:px-6 md:px-8 lg:px-10 py-6 md:py-0 gap-4 md:gap-0">

        {/* LEFT PANEL – MINIMAL (HIDDEN ON MOBILE) */}
        <div className="hidden md:flex flex-col justify-center items-center">
          <div className="text-[10px] sm:text-xs tracking-[0.35em] text-gray-400 rotate-90 origin-left font-bold whitespace-nowrap">
            CURATED ART COLLECTION
          </div>
        </div>

        {/* CENTER – CIRCLES */}
        <div className="
          relative w-full h-[280px] sm:h-[350px] md:h-[500px] lg:h-[650px]
          flex items-center justify-center
          mt-4 sm:mt-8 md:mt-0"
        >
          <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px] flex justify-center items-center">
            {artistTypes.map((type, index) => {
              const isActive = index === activeIndex;
              const totalItems = artistTypes.length;
              
              // Create rotating semicircle orbit effect
              const angleStep = 180 / (totalItems - 1);
              const baseAngle = index * angleStep - 90;
              
              // Add rotation offset based on activeIndex for orbital motion
              const rotationOffset = activeIndex * angleStep;
              const angle = baseAngle - rotationOffset;
              
              const radius = window.innerWidth < 640 ? 100 : window.innerWidth < 768 ? 150 : 280;
              
              // Calculate x, y position on the rotating semicircle
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius + radius * 0.5;
              
              // Scale and visual hierarchy
              const scale = isActive ? 1.35 : 0.75;
              const opacity = isActive ? 1 : 0.65;
              const zIndex = isActive ? 50 : 10 - Math.abs(index - activeIndex);

              return (
                <div
                  key={type.label}
                  className="absolute transition-all duration-[1500ms] ease-in-out cursor-pointer flex flex-col items-center"
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity,
                    zIndex,
                  }}
                >
                  <div
                    className={`rounded-full overflow-hidden shadow-xl transition-all duration-[1500ms] ease-in-out ${isActive ? "w-20 sm:w-24 md:w-28 lg:w-32 h-20 sm:h-24 md:h-28 lg:h-32 ring-4 ring-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.8)]" : "w-14 sm:w-18 md:w-20 lg:w-24 h-14 sm:h-18 md:h-20 lg:h-24 ring-2 ring-gray-500 hover:ring-yellow-300"}`}
                  >
                    <img src={type.image} alt={type.label} className="w-full h-full object-cover" />
                  </div>

                  <div className="mt-2 sm:mt-3 text-center text-[11px] sm:text-xs md:text-sm drop-shadow-lg font-semibold">
                    {type.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col justify-center md:justify-start items-center gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-6 md:mt-8 px-2 sm:px-4 md:px-6 lg:px-8 w-full md:min-h-[200px]">
          <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold leading-tight sm:leading-relaxed text-center max-w-full md:max-w-none">
            {artistTypes[activeIndex].label}
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed sm:leading-relaxed text-center max-w-full md:max-w-full lg:max-w-3xl line-clamp-4 sm:line-clamp-none">
            {artistTypes[activeIndex].description}
          </p>
        </div>

        {/* COUNTER */}
        <div className="absolute bottom-3 sm:bottom-6 right-4 sm:right-6 md:right-8 lg:right-10 z-50 flex flex-col items-end gap-2 sm:gap-3">

          {/* Number */}
          <div className="text-xs sm:text-sm tracking-widest text-white font-medium">
            {String(activeIndex + 1).padStart(2, "0")} / {String(artistTypes.length).padStart(2, "0")}
          </div>

        </div>

      </div>
    </div>
  );
}
