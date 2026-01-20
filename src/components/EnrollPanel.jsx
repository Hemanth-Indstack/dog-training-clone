import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const panelVariant = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3, ease: "easeIn" }
  }
};

export default function EnrollPanel({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40"
            onClick={onClose}
          />

          {/* Side Panel */}
          <motion.div
            variants={panelVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="
              fixed
              top-0
              right-0
              z-50
              h-full
              w-full
              sm:w-[420px]
              bg-white
              p-8
              overflow-y-auto
            "
          >
            <button
              onClick={onClose}
              className="text-neutral-500 hover:text-neutral-800 mb-6"
            >
              ✕
            </button>

            <h3 className="text-[26px] font-semibold text-neutral-900">
              Enroll Now
            </h3>

            <p className="mt-2 text-neutral-600 text-[15px]">
              Share your details and we’ll contact you with training options.
            </p>

            <form className="mt-8 space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="
                  w-full
                  border
                  border-neutral-300
                  px-4
                  py-3
                  text-sm
                  focus:outline-none
                  focus:border-neutral-600
                "
              />

              <input
                type="email"
                placeholder="Email Address"
                className="
                  w-full
                  border
                  border-neutral-300
                  px-4
                  py-3
                  text-sm
                  focus:outline-none
                  focus:border-neutral-600
                "
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="
                  w-full
                  border
                  border-neutral-300
                  px-4
                  py-3
                  text-sm
                  focus:outline-none
                  focus:border-neutral-600
                "
              />

              <textarea
                rows="4"
                placeholder="Message"
                className="
                  w-full
                  border
                  border-neutral-300
                  px-4
                  py-3
                  text-sm
                  focus:outline-none
                  focus:border-neutral-600
                "
              />

              <button
                type="submit"
                className="
                  w-full
                  bg-neutral-900
                  text-white
                  py-3
                  text-sm
                  font-medium
                  hover:bg-neutral-800
                  transition
                "
              >
                Submit
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
