// app/about/page.tsx
"use client";

import AnimatedSection from "@/app/components/AnimatedSection";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <AnimatedSection className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          About Us
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Learn more about our mission and what drives us
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <AnimatedSection delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg h-96 flex items-center justify-center text-white"
          >
            <span className="text-6xl">🚀</span>
          </motion.div>
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We are dedicated to creating amazing web experiences using the
            latest technologies. Our team focuses on delivering high-quality,
            performant, and user-friendly applications.
          </p>
          <p className="text-gray-600 leading-relaxed">
            With Next.js, TypeScript, and modern animation libraries, we bring
            ideas to life with smooth interactions and beautiful designs.
          </p>
        </AnimatedSection>
      </div>

      <AnimatedSection delay={0.6}>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["Innovation", "Quality", "Collaboration"].map((value, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">
                    {index === 0 ? "💡" : index === 1 ? "✨" : "🤝"}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{value}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
