import React from "react";
import { motion } from "framer-motion";

const heroVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-cover bg-center font-sans"
      style={{
        backgroundImage:
          "url(https://t3.ftcdn.net/jpg/08/53/92/20/360_F_853922077_qCvJoZNFL9RB3qhyzARpWH9Ov0qNIrx6.jpg)"
      }}
    >
      {/* Soft Nicepage-style overlay */}
      <div className="absolute inset-0 bg-neutral-800/40" />

      <div className="relative max-w-[1140px] mx-auto px-6 pt-40">
        <motion.div
          variants={heroVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-[600px]"
        >
          <h2 className="
            text-[44px]
            leading-[1.2]
            font-semibold
            tracking-tight
            text-white
          ">
            Dog Training Courses
          </h2>

          <p className="
            mt-6
            text-[18px]
            leading-[1.65]
            text-neutral-200
            max-w-[520px]
          ">
            Professional dog training programs designed to improve obedience,
            confidence, and everyday behavior through positive techniques.
          </p>

          <button
            className="
              mt-10
              inline-block
              px-8
              py-3
              bg-white
              text-neutral-900
              text-sm
              font-medium
              tracking-wide
              hover:bg-neutral-200
              transition
            "
          >
            VIEW COURSES
          </button>
        </motion.div>
      </div>
    </section>
  );
}
