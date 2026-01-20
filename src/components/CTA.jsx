import React from "react";
import { motion } from "framer-motion";

const ctaVariant = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

export default function CTA() {
  return (
    <section id="contact" className="py-24 bg-white font-sans">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.div
          variants={ctaVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-[640px]"
        >
          <h3 className="
            text-[30px]
            font-semibold
            text-neutral-900
            leading-snug
          ">
            Start Training Today
          </h3>

          <p className="
            mt-4
            text-[17px]
            leading-[1.65]
            text-neutral-600
          ">
            Begin a structured training program that builds obedience,
            confidence, and a stronger connection between you and your dog.
          </p>

          <button
            className="
              mt-8
              inline-block
              px-7
              py-3
              bg-neutral-900
              text-white
              text-sm
              font-medium
              hover:bg-neutral-800
              transition
            "
          >
            Get Started
          </button>
        </motion.div>
      </div>
    </section>
  );
}
