// app/contact/page.tsx
"use client";

import AnimatedSection from "@/app/components/AnimatedSection";
import ContactForm from "@/app/components/ContactForm";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

const contactInfo = [
  {
    icon: HiMail,
    title: "Email",
    content: "hello@example.com",
    link: "mailto:hello@example.com",
  },
  {
    icon: HiPhone,
    title: "Phone",
    content: "+1 (555) 123-4567",
    link: "tel:+15551234567",
  },
  {
    icon: HiLocationMarker,
    title: "Address",
    content: "123 Main St, New York, NY 10001",
    link: "#",
  },
];

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <AnimatedSection className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Get in touch with us. We&apos;d love to hear from you!
        </p>
      </AnimatedSection>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {contactInfo.map((info, index) => (
          <AnimatedSection
            key={index}
            delay={index * 0.1}
          >
            <a
              href={info.link}
              className="block bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
            >
              <info.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {info.title}
              </h3>
              <p className="text-gray-600">{info.content}</p>
            </a>
          </AnimatedSection>
        ))}
      </div>

      <div className="max-w-2xl mx-auto">
        <ContactForm />
      </div>
    </div>
  );
}
