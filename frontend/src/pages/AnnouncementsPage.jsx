import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { Input } from "../components/ui/input";
import { announcementsAPI } from "../services/api";
import { motion } from "framer-motion";

const AnnouncementsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await announcementsAPI.getAll();
        setAnnouncements(response.data);
      } catch (err) {
        setError("Failed to load announcements");
        console.error("Error fetching announcements:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  const filteredAnnouncements = announcements.filter(
    (announcement) =>
      announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTimeAgo = (date) => {
    const now = new Date();
    const announcementDate = new Date(date);
    const diffTime = Math.abs(now - announcementDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return "1 week ago";
    if (diffDays < 21) return "2 weeks ago";
    return "3+ weeks ago";
  };

  return (
    <div className="flex min-h-screen bg-sand-fade text-neutral-900">
      <main className="flex-1 p-8">
        {/* 📢 Hero Section */}
        <div className="relative overflow-hidden rounded-b-3xl shadow-md mb-8">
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
                Announcements
              </motion.h1>
              <p className="mt-3 text-lg text-gray-700 font-medium">
                Stay updated with latest news and updates 📢
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 max-w-md">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
              search
            </span>
            <Input
              className="w-full bg-neutral-100 border border-neutral-200 rounded-lg py-3 pl-10 pr-4 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-green-600 transition"
              placeholder="Search announcements"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Announcements */}
        {loading ? (
          <p className="text-neutral-500">Loading announcements...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : filteredAnnouncements.length === 0 ? (
          <p className="text-neutral-500">No announcements found.</p>
        ) : (
          <div className="space-y-4">
            {filteredAnnouncements.map((announcement) => (
              <div
                key={announcement._id}
                className="bg-neutral-50 p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-xl">
                  <span className="material-symbols-outlined">campaign</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-neutral-900 text-lg">{announcement.title}</h3>
                      <p className="text-neutral-600 mt-1">{announcement.description}</p>
                      <p className="text-xs text-neutral-400 mt-2">
                        Posted by: {announcement.postedBy?.username || "Admin"}
                      </p>
                    </div>
                    <p className="text-xs text-neutral-400 flex-shrink-0 ml-4">
                      {formatTimeAgo(announcement.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AnnouncementsPage;
