import React from "react";
import { motion, animate, useMotionValue, useTransform, useInView } from "framer-motion";

function Counter({ value, suffix = "" }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  React.useEffect(() => {
    if (isInView) {
      animate(count, value, {
        duration: 1.8,
        ease: "easeOut"
      });
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="py-24 bg-neutral-900 text-white font-sans">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 text-center">
          
          <div>
            <h4 className="text-[42px] font-semibold">
              <Counter value={500} suffix="+" />
            </h4>
            <p className="mt-2 text-neutral-300">
              Dogs Trained
            </p>
          </div>

          <div>
            <h4 className="text-[42px] font-semibold">
              <Counter value={10} suffix="+" />
            </h4>
            <p className="mt-2 text-neutral-300">
              Years Experience
            </p>
          </div>

          <div>
            <h4 className="text-[42px] font-semibold">
              <Counter value={98} suffix="%" />
            </h4>
            <p className="mt-2 text-neutral-300">
              Success Rate
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
