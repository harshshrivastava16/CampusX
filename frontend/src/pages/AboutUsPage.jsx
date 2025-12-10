// src/pages/AboutUsPage.jsx
import React from "react";
import { motion } from "framer-motion";
import PublicNavbar from "../components/PublicNavbar";

const AboutUsPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[linear-gradient(135deg,_#CBBD93_0%,_#E0D6B8_100%)] text-neutral-900">
      {/* Header */}
     <PublicNavbar/>

      {/* Main Content */}
      <main className="flex-1 px-6 sm:px-10 lg:px-20 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-green-900">
            About CampusConnect
          </h1>
          <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
            Connecting our campus community, one event at a time — discover the
            story, mission, and vision behind the platform built for college
            life.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <section className="mt-20 grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {[
            {
              title: "Our Mission",
              text: "To empower students by connecting them to every corner of campus life — fostering engagement, community, and collaboration.",
            },
            {
              title: "Our Vision",
              text: "We envision a thriving, interconnected campus where every student feels included, informed, and inspired to participate.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="bg-white/70 backdrop-blur-sm border border-neutral-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-2xl font-semibold text-green-800 mb-3">
                {item.title}
              </h3>
              <p className="text-neutral-700 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </section>

        {/* Story */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mt-20 bg-white/70 border border-neutral-200 rounded-2xl p-10 shadow-sm text-center"
        >
          <h2 className="text-3xl font-bold text-green-900 mb-4">Our Story</h2>
          <p className="text-neutral-700 leading-relaxed">
            CampusConnect began as a student passion project to solve a simple
            problem — missed opportunities and scattered event updates. From a
            small prototype, it evolved into a full-fledged platform uniting
            students, clubs, and administrators in one connected ecosystem.
          </p>
        </motion.section>

        {/* Key Features */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto mt-24 text-center"
        >
          <h2 className="text-3xl font-bold text-green-900 mb-10">
            What Makes CampusConnect Special
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "📅",
                title: "Event Calendar",
                desc: "Stay in the loop with a unified, interactive campus calendar.",
              },
              {
                icon: "🤝",
                title: "Society Management",
                desc: "Easily organize, promote, and manage your student society.",
              },
              {
                icon: "🔔",
                title: "Instant Notifications",
                desc: "Get updates for events, deadlines, and announcements instantly.",
              },
              {
                icon: "🌐",
                title: "Community Hub",
                desc: "A shared space for ideas, collaboration, and connections.",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-white/70 border border-neutral-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition text-center"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-700">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-24 bg-green-800 text-white rounded-3xl p-12 max-w-4xl mx-auto shadow-md"
        >
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-base opacity-90 mb-8 max-w-xl mx-auto">
            Have a question or feedback? We’d love to hear from you!  
            Reach out at{" "}
            <span className="font-semibold">support@campusconnect.com</span>.
          </p>
          <button className="bg-white text-green-800 font-bold px-6 py-3 rounded-lg hover:bg-green-50 transition">
            Contact Us
          </button>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="py-10 text-center text-sm text-neutral-700 bg-[#CBBD93]/70 border-t border-neutral-300 mt-20">
        © {new Date().getFullYear()} CampusConnect. All rights reserved.
      </footer>
    </div>
  );
};

export default AboutUsPage;
