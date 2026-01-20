import React from "react";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

export default function TrainingLevels() {
  return (
    <section id="levels" className="py-24 bg-white font-sans">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-[720px]"
        >
          <motion.h3
            variants={item}
            className="
              text-[30px]
              font-semibold
              text-neutral-900
              leading-snug
            "
          >
            All Training Levels Covered
          </motion.h3>

          <motion.p
            variants={item}
            className="
              mt-5
              text-[17px]
              leading-[1.65]
              text-neutral-600
            "
          >
            From early puppy guidance to advanced behavior refinement,
            our training programs are structured to support dogs at
            every stage of development.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
