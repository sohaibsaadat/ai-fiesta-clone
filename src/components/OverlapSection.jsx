import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const OverlapSection = ({ children, index }) => {
  const ref = useRef(null);

  // scroll progress for THIS section only
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // scale animation (0 → 1)
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  // fade in animation
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 1]);

  // upward movement
  const y = useTransform(scrollYProgress, [0, 0], [0, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, y }}
      className="sticky lg:top-20  top-0 z-10"
    >
      {children}
    </motion.div>
  );
};

export default OverlapSection;
