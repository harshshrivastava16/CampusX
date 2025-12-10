import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Input } from "../components/ui/input";
import { eventsAPI } from "../services/api";

// 🔹 Animation preset
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "Tech Events",
    "Cultural Events",
    "Sports Events",
    "Workshops",
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventsAPI.getAll();
        setEvents(response.data);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Failed to load events");
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const getEventsByCategory = (category) => {
    return events.filter((event) => {
      const text = (event.title + event.description).toLowerCase();
      if (searchQuery && !text.includes(searchQuery.toLowerCase())) return false;
      switch (category) {
        case "Tech Events":
          return (
            text.includes("tech") ||
            text.includes("code") ||
            text.includes("ai") ||
            text.includes("hack")
          );
        case "Cultural Events":
          return (
            text.includes("music") ||
            text.includes("art") ||
            text.includes("dance") ||
            text.includes("festival")
          );
        case "Sports Events":
          return (
            text.includes("sport") ||
            text.includes("soccer") ||
            text.includes("cricket") ||
            text.includes("basketball")
          );
        case "Workshops":
          return (
            text.includes("workshop") ||
            text.includes("leadership") ||
            text.includes("design") ||
            text.includes("career")
          );
        default:
          return true;
      }
    });
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#CBBD93_0%,_#E0D6B8_100%)] text-gray-900">
      {/* 🌈 Animated Hero Section */}
      <div className="relative overflow-hidden rounded-b-3xl shadow-md">
        {/* Animated Gradient Background */}
        <motion.div className="absolute inset-0">
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-32 -left-20 w-80 h-80 bg-emerald-400/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/30 rounded-full blur-3xl"
          />
        </motion.div>

        {/* Glassmorphism Overlay */}
        <div className="relative z-10 backdrop-blur-md bg-white/20 border-b border-white/30">
          <div className="py-16 text-center text-gray-900">
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl font-extrabold"
            >
              Discover Events
            </motion.h1>
            <p className="mt-3 text-lg text-gray-700 font-medium">
              Explore workshops, tech fests, sports, and cultural events 🌿
            </p>
          </div>
        </div>
      </div>

      {/* 🔍 Search Bar */}
      <div className="max-w-4xl mx-auto px-4 mt-10">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex items-center bg-white border border-gray-200 shadow-sm rounded-full px-5 py-3 transition-all focus-within:ring-2 focus-within:ring-emerald-300"
        >
          <span className="material-symbols-outlined text-gray-400">search</span>
          <Input
            placeholder="Search for an event..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none focus:outline-none ml-3 text-gray-700 placeholder:text-gray-400"
          />
        </motion.div>
      </div>

      {/* 🌸 Event Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {loading ? (
          <div className="text-center py-20 text-gray-500">
            Loading events...
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : (
          categories.map((category, idx) => {
            const categoryEvents = getEventsByCategory(category);
            if (categoryEvents.length === 0) return null;

            return (
              <motion.section
                key={category}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx * 0.2}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {category}
                  </h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-emerald-200 to-transparent ml-6"></div>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {categoryEvents.map((event, i) => (
                    <motion.div
                      key={event._id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <Link
                        to={`/events/${event._id}`}
                        className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                      >
                        <div
                          className="w-full h-48 bg-cover bg-center"
                          style={{
                            backgroundImage: `url(${
                              event.image ||
                              "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format"
                            })`,
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                        <div className="p-5 space-y-2">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                            {event.title}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-3">
                            {event.description}
                          </p>
                          <div className="pt-3 text-sm text-gray-500 flex justify-between items-center">
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-emerald-500 text-base">
                                event
                              </span>
                              {new Date(event.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-amber-500 text-base">
                                location_on
                              </span>
                              {event.location || "TBD"}
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            );
          })
        )}

        {!loading && events.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No events available right now — check back soon!
          </div>
        )}
      </div>
    </div>
  );
};

export default EventsPage;
