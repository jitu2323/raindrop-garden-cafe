import { useEffect, useState } from "react";

export default function RainOverlay() {
  const [drops, setDrops] = useState([]);

  useEffect(() => {
    setDrops(
      Array.from({ length: 22 }, (_, index) => ({
        id: index,
        left: (index * 4.7 + Math.random() * 4) % 100,
        delay: Math.random() * 8,
        duration: 3.2 + Math.random() * 3.6,
        height: 46 + Math.random() * 96,
        opacity: 0.06 + Math.random() * 0.2,
      })),
    );
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {drops.map((drop) => (
        <span
          key={drop.id}
          className="absolute top-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent"
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            opacity: drop.opacity,
            animation: `rain-fall ${drop.duration}s linear ${drop.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}