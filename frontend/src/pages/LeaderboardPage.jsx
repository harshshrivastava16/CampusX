import React, { useState, useEffect } from "react";
import PageHeader from "../components/PageHeader";
import { Input } from "../components/ui/input";
import { leaderboardAPI } from "../services/api";
import { Trophy, Star } from "lucide-react";
import { motion } from "framer-motion";

const LeaderboardPage = () => {
  const [leaderboardData, setLeaderboardData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await leaderboardAPI.getAll();
        setLeaderboardData(response.data);
      } catch (err) {
        setError("Failed to load leaderboard");
        console.error("Error fetching leaderboard:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  const fallbackSocieties = [
    { rank: 1, name: "Tech Geeks", events: 12, attendance: 1250, rating: "4.9 ⭐", icon: "🏆" },
    { rank: 2, name: "Debate Club", events: 8, attendance: 980, rating: "4.8 ⭐", icon: "🥈" },
    { rank: 3, name: "Art Collective", events: 15, attendance: 850, rating: "4.7 ⭐", icon: "🥉" },
  ];

  const fallbackStudents = [
    { rank: 1, name: "Sophia Carter", points: 1500, badges: 5, engagement: "95% 🔥" },
    { rank: 2, name: "Ethan Bennett", points: 1450, badges: 4, engagement: "92%" },
    { rank: 3, name: "Mia Lopez", points: 1300, badges: 3, engagement: "90%" },
  ];

  const societies = leaderboardData?.societies || fallbackSocieties;
  const students = leaderboardData?.students || fallbackStudents;

  const categories = ["Top Societies", "Top Students"];

  const getItemsByCategory = (category) => {
    const query = searchQuery.toLowerCase();
    if (category === "Top Societies") {
      return societies.filter((s) =>
        (s.name + s.rating).toLowerCase().includes(query)
      );
    } else {
      return students.filter((s) =>
        (s.name + s.engagement).toLowerCase().includes(query)
      );
    }
  };

  return (
    <div className="min-h-screen bg-sand-fade text-gray-800">
      {/* 🏆 Hero Section */}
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
              Leaderboard
            </motion.h1>
            <p className="mt-3 text-lg text-gray-700 font-medium">
              See top performers and rankings 🏆
            </p>
          </div>
        </div>
      </div>

      {/* 🔍 Search Bar */}
      <div className="max-w-5xl mx-auto px-4 mt-10">
        <div className="flex items-center bg-white border border-gray-200 shadow-sm rounded-full px-5 py-3 transition-all focus-within:ring-2 focus-within:ring-emerald-300">
          <span className="material-symbols-outlined text-gray-400">search</span>
          <Input
            placeholder="Search leaderboard..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none focus:outline-none ml-3 text-gray-700 placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* 🌟 Leaderboard Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading leaderboard...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : (
          categories.map((category) => {
            const items = getItemsByCategory(category);
            if (items.length === 0) return null;

            return (
              <section key={category} className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{category}</h2>
                  <div className="h-px flex-1 bg-gradient-to-r from-emerald-200 to-transparent ml-6"></div>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  {items.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -4 }}
                      className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 p-5"
                    >
                      {category === "Top Societies" ? (
                        <>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-3xl">{item.icon}</span>
                            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                              Rank #{item.rank}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Events: {item.events}
                          </p>
                          <p className="text-sm text-gray-600">
                            Attendance: {item.attendance}
                          </p>
                          <p className="text-sm font-medium text-emerald-700 mt-1">
                            Rating: {item.rating}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center justify-between mb-3">
                            <Star className="text-amber-500 w-5 h-5" />
                            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
                              Rank #{item.rank}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-teal-600 transition-colors">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Points: {item.points}
                          </p>
                          <p className="text-sm text-gray-600">
                            Badges: {item.badges}
                          </p>
                          <p className="text-sm font-medium text-emerald-700 mt-1">
                            Engagement: {item.engagement}
                          </p>
                        </>
                      )}
                    </motion.div>
                  ))}
                </div>
              </section>
            );
          })
        )}

        {!loading && !error && societies.length === 0 && students.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No leaderboard data available right now — check back soon!
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaderboardPage;
