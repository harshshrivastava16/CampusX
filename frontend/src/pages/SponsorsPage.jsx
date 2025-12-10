import React, { useState, useEffect, useMemo } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Search, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { sponsorsAPI } from "../services/api";

const SponsorsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        setLoading(true);
        const response = await sponsorsAPI.getAll();
        setSponsors(response.data || []);
      } catch (err) {
        setError("Failed to load sponsors data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSponsors();
  }, []);

  const stats = useMemo(() => {
    const totalSponsors = sponsors.length;
    const activeSponsors = sponsors.filter(s => s.status === 'Active').length;
    const totalContributions = sponsors.reduce((sum, s) => sum + (s.contribution || 0), 0);

    return [
      {
        label: "Total Sponsors",
        value: totalSponsors.toString(),
        gradient: "from-purple-500 via-pink-500 to-orange-400",
      },
      {
        label: "Active Sponsors",
        value: activeSponsors.toString(),
        gradient: "from-green-400 via-emerald-500 to-teal-500",
      },
      {
        label: "Total Contributions",
        value: `$${totalContributions.toLocaleString()}`,
        gradient: "from-blue-400 via-indigo-500 to-purple-500",
      },
    ];
  }, [sponsors]);

  const activityData = useMemo(() => {
    // Group sponsors by month and calculate contributions
    const monthlyData = {};
    sponsors.forEach(sponsor => {
      const date = new Date(sponsor.createdAt || Date.now());
      const month = date.toLocaleString('default', { month: 'short' });
      monthlyData[month] = (monthlyData[month] || 0) + (sponsor.contribution || 0);
    });

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const maxContribution = Math.max(...Object.values(monthlyData), 1);

    return months.map(month => ({
      month,
      contributions: monthlyData[month] || 0,
      percentage: ((monthlyData[month] || 0) / maxContribution) * 100,
    }));
  }, [sponsors]);

  const filteredSponsors = sponsors.filter((sponsor) =>
    sponsor.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-1 bg-sand-fade min-h-screen">
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* 💰 Hero Section */}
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
                  Sponsors Management
                </motion.h1>
                <p className="mt-3 text-lg text-gray-700 font-medium">
                  Manage sponsor relationships, contributions, and engagement 💰
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="relative p-6 rounded-xl shadow-lg overflow-hidden group"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} opacity-90 group-hover:opacity-100 transition`}
                  />
                  <div className="relative z-10 text-white">
                    <p className="text-base font-medium opacity-90">
                      {stat.label}
                    </p>
                    <p className="text-4xl font-bold mt-2">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Actions and Search */}
          <section className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="text-gray-400 h-5 w-5" />
              </div>
              <Input
                className="w-full rounded-lg border border-amber-200 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500"
                placeholder="Search sponsors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-2 text-sm font-medium text-white shadow-lg hover:opacity-90 transition">
              <Plus className="h-5 w-5" />
              <span>Add Sponsor</span>
            </Button>
          </section>

          {/* Sponsors Table */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Sponsor Directory
            </h2>
            <div className="overflow-hidden rounded-xl border border-amber-200 shadow-md">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-amber-200">
                  <thead className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white">
                    <tr>
                      {[
                        "Sponsor",
                        "Contact",
                        "Contribution",
                        "Status",
                        "Actions",
                      ].map((header, i) => (
                        <th
                          key={i}
                          className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-amber-200">
                    {filteredSponsors.map((sponsor) => (
                      <tr
                        key={sponsor._id}
                        className="hover:bg-pink-50 transition"
                      >
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                          {sponsor.name}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {sponsor.contact}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          ${sponsor.contribution?.toLocaleString() || 0}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <Badge
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              sponsor.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {sponsor.status}
                          </Badge>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                          <a
                            href="#"
                            className="text-pink-500 hover:text-pink-600 hover:underline"
                          >
                            View
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Monthly Contributions Chart */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Monthly Sponsor Contributions
            </h2>
            <div className="bg-white rounded-xl p-6 border border-amber-200 shadow-md">
              <div className="grid grid-cols-6 gap-6 h-52 items-end">
                {activityData.map((data, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div
                      className="w-full bg-gradient-to-t from-purple-500 via-pink-500 to-orange-400 rounded-t-lg shadow-md group-hover:scale-105 transition-transform duration-300"
                      style={{ height: `${data.percentage}%` }}
                    />
                    <p className="mt-2 text-sm font-medium text-gray-600">
                      {data.month}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SponsorsPage;
