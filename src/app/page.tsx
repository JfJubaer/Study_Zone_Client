// app/page.tsx
"use client";

import Hero from "./components/Hero";
import AnimatedSection from "./components/AnimatedSection";
import { motion } from "framer-motion";
import { HiChip, HiCloud, HiShieldCheck } from "react-icons/hi";

const features = [
  {
    icon: HiChip,
    title: "Modern Tech Stack",
    description:
      "Built with Next.js 14, TypeScript, and cutting-edge technologies.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: HiCloud,
    title: "Cloud Ready",
    description: "Deploy anywhere with optimized performance and scalability.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: HiShieldCheck,
    title: "Type Safe",
    description: "Full TypeScript support for better developer experience.",
    color: "from-green-500 to-emerald-500",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide the best solutions with modern technologies
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <AnimatedSection
              key={index}
              delay={index * 0.1}
            >
              <motion.div
                whileHover={{ y: -8 }}
                className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-all"
              >
                <div
                  className={`inline-block p-4 rounded-full bg-gradient-to-r ${feature.color} mb-4`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </>
  );
}
