import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface Bird {
  id: number;
  startX: number;
  startY: number;
  duration: number;
  delay: number;
}

export function ZenBackground() {
  const [birds, setBirds] = useState<Bird[]>([]);

  useEffect(() => {
    // Generate initial birds
    const initialBirds = Array.from({ length: 3 }, (_, i) => ({
      id: i,
      startX: Math.random() * 100,
      startY: 10 + Math.random() * 30,
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 5,
    }));
    setBirds(initialBirds);

    // Periodically add new birds
    const interval = setInterval(() => {
      setBirds((prev) => {
        const newBird: Bird = {
          id: Date.now(),
          startX: Math.random() > 0.5 ? -10 : 110,
          startY: 10 + Math.random() * 30,
          duration: 15 + Math.random() * 10,
          delay: 0,
        };
        return [...prev.slice(-5), newBird]; // Keep max 6 birds
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Zen sand garden base */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-200/30 via-amber-100/20 to-stone-300/30" />

      {/* Sand rake patterns - concentric circles around rocks */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Fine sand texture */}
          <pattern id="sand-texture" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.3" fill="#D2B48C" opacity="0.3" />
          </pattern>

          {/* Horizontal rake lines */}
          <pattern id="rake-horizontal" x="0" y="0" width="100%" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M0 10 Q 25 8, 50 10 T 100 10"
              stroke="#C19A6B"
              strokeWidth="0.8"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M0 12 Q 25 10, 50 12 T 100 12"
              stroke="#D2B48C"
              strokeWidth="0.6"
              fill="none"
              opacity="0.4"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#sand-texture)" />
        <rect width="100%" height="100%" fill="url(#rake-horizontal)" />

        {/* Concentric circles around rocks */}
        <g opacity="0.4">
          {/* Bottom left rock circles */}
          {[...Array(8)].map((_, i) => (
            <ellipse
              key={`circle-1-${i}`}
              cx="25%"
              cy="75%"
              rx={80 + i * 15}
              ry={60 + i * 12}
              fill="none"
              stroke="#C19A6B"
              strokeWidth="1"
            />
          ))}

          {/* Bottom right rock circles */}
          {[...Array(10)].map((_, i) => (
            <ellipse
              key={`circle-2-${i}`}
              cx="70%"
              cy="65%"
              rx={90 + i * 18}
              ry={70 + i * 14}
              fill="none"
              stroke="#B8956A"
              strokeWidth="0.8"
            />
          ))}

          {/* Top left rock circles */}
          {[...Array(6)].map((_, i) => (
            <circle
              key={`circle-3-${i}`}
              cx="15%"
              cy="40%"
              r={50 + i * 15}
              fill="none"
              stroke="#D2B48C"
              strokeWidth="0.7"
            />
          ))}
        </g>
      </svg>

      {/* Rocks in the sand garden - more prominent */}
      <div className="absolute bottom-[25%] left-[25%] transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="w-28 h-20 bg-gradient-to-br from-gray-500/40 to-gray-600/50 rounded-[60%] shadow-lg" />
          <div className="absolute -top-2 -right-3 w-20 h-16 bg-gradient-to-br from-gray-400/35 to-gray-500/45 rounded-[55%] shadow-md" />
          <div className="absolute -bottom-1 -left-2 w-16 h-12 bg-gradient-to-br from-gray-600/30 to-gray-700/40 rounded-[65%] shadow-sm" />
        </div>
      </div>

      <div className="absolute bottom-[35%] right-[30%] transform translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="w-36 h-24 bg-gradient-to-br from-gray-600/45 to-gray-700/55 rounded-[58%] shadow-xl" />
          <div className="absolute -top-3 left-4 w-24 h-18 bg-gradient-to-br from-gray-500/40 to-gray-600/50 rounded-[62%] shadow-lg" />
          <div className="absolute bottom-2 -right-2 w-20 h-14 bg-gradient-to-br from-gray-700/35 to-gray-800/45 rounded-[68%] shadow-md" />
        </div>
      </div>

      <div className="absolute top-[40%] left-[15%] transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="w-24 h-18 bg-gradient-to-br from-gray-500/35 to-gray-600/45 rounded-[70%] shadow-lg" />
          <div className="absolute -right-2 top-2 w-18 h-14 bg-gradient-to-br from-gray-400/30 to-gray-500/40 rounded-[65%] shadow-md" />
        </div>
      </div>

      {/* Flying birds */}
      {birds.map((bird) => (
        <motion.div
          key={bird.id}
          className="absolute text-gray-600/40"
          initial={{
            x: `${bird.startX}vw`,
            y: `${bird.startY}vh`,
          }}
          animate={{
            x: bird.startX < 50 ? "110vw" : "-10vw",
            y: `${bird.startY + (Math.random() - 0.5) * 20}vh`,
          }}
          transition={{
            duration: bird.duration,
            delay: bird.delay,
            ease: "linear",
          }}
        >
          <svg width="30" height="20" viewBox="0 0 30 20" fill="currentColor">
            <path d="M15 5 Q 10 2, 5 5 L 8 8 Q 12 6, 15 8 Q 18 6, 22 8 L 25 5 Q 20 2, 15 5 Z" />
          </svg>
        </motion.div>
      ))}

      {/* Bamboo stalks on the sides */}
      <div className="absolute left-8 top-1/4 h-64 w-1 bg-gradient-to-b from-green-800/20 to-green-900/20 rounded-full" />
      <div className="absolute left-12 top-1/3 h-48 w-1 bg-gradient-to-b from-green-800/15 to-green-900/15 rounded-full" />
      <div className="absolute right-8 top-1/4 h-56 w-1 bg-gradient-to-b from-green-800/20 to-green-900/20 rounded-full" />
      <div className="absolute right-14 top-1/3 h-44 w-1 bg-gradient-to-b from-green-800/15 to-green-900/15 rounded-full" />
    </div>
  );
}
