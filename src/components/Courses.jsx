import React from "react";
import { motion } from "framer-motion";

const courses = [
  {
    title: "Puppy Training",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d"
  },
  {
    title: "Obedience Programs",
    image: "https://images.unsplash.com/photo-1558788353-f76d92427f16"
  },
  {
    title: "Behavior Improvement",
    image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8"
  }
];

/* NICEPAGE-LIKE ANIMATION */
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const card = {
  hidden: {
    opacity: 0,
    y: 8
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export default function Courses() {
  return (
    <section id="courses" className="py-24 bg-white font-sans">
      <div className="max-w-[1140px] mx-auto px-6">
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-[32px] font-semibold text-neutral-900 mb-14"
        >
          Training Courses
        </motion.h3>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {courses.map((course, index) => (
            <motion.div
              key={index}
              variants={card}
              className="relative h-[320px] overflow-hidden"
            >
              <img
                src={course.image}
                alt={course.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Nicepage-style soft overlay */}
              <div className="absolute inset-0 bg-neutral-800/35" />

              <div className="relative h-full flex items-end px-6 pb-6">
                <h4 className="text-white text-[18px] font-medium">
                  {course.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
