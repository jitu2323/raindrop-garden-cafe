import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function TiltCard({ children, className = "", intensity = 9, style }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [intensity, -intensity]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-intensity, intensity]);
  const sheen = useTransform(springX, [-0.5, 0.5], ["15%", "85%"]);

  function handleMove(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handleLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200, ...style }}
      className={className}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full w-full"
      >
        {children}
        <motion.span
          aria-hidden="true"
          style={{ left: sheen }}
          className="pointer-events-none absolute inset-y-6 w-1/3 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
        />
      </motion.div>
    </motion.div>
  );
}