import React, { useState, useEffect, useMemo } from "react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { motion } from "framer-motion";
import { volunteersAPI, eventsAPI } from "../services/api";

const VolunteerManagementPage = () => {
  const [activeTab, setActiveTab] = useState("Overview");
  const [volunteers, setVolunteers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [volunteersResponse, eventsResponse] = await Promise.all([
          volunteersAPI.getAll(),
          eventsAPI.getAll(),
        ]);
        setVolunteers(volunteersResponse.data || []);
        setEvents(eventsResponse.data || []);
      } catch (err) {
        setError("Failed to load volunteer data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = useMemo(() => {
    const totalVolunteers = volunteers.length;
    const activeVolunteers = volunteers.filter(v => v.status === 'active').length;
    const totalHours = volunteers.reduce((sum, v) => sum + (v.hoursLogged || 0), 0);

    return [
      {
        label: "Total Volunteers",
        value: totalVolunteers.toString(),
        gradient: "from-purple-500 via-pink-500 to-orange-400",
      },
      {
        label: "Active Volunteers",
        value: activeVolunteers.toString(),
        gradient: "from-green-400 via-emerald-500 to-teal-500",
      },
      {
        label: "Volunteer Hours",
        value: totalHours.toString(),
        gradient: "from-blue-400 via-indigo-500 to-purple-500",
      },
    ];
  }, [volunteers]);

  const activityData = useMemo(() => {
    // Group volunteers by month and calculate hours
    const monthlyData = {};
    volunteers.forEach(volunteer => {
      const date = new Date(volunteer.createdAt || Date.now());
      const month = date.toLocaleString('default', { month: 'short' });
      monthlyData[month] = (monthlyData[month] || 0) + (volunteer.hoursLogged || 0);
    });

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const maxHours = Math.max(...Object.values(monthlyData), 1);

    return months.map(month => ({
      month,
      hours: monthlyData[month] || 0,
      percentage: ((monthlyData[month] || 0) / maxHours) * 100,
    }));
  }, [volunteers]);

  const upcomingEvents = useMemo(() => {
    return events
      .filter(event => new Date(event.date) > new Date())
      .slice(0, 3) // Limit to 3 upcoming events
      .map(event => {
        const eventVolunteers = volunteers.filter(v => v.event && v.event._id === event._id);
        return {
          name: event.title,
          date: new Date(event.date).toLocaleDateString(),
          needed: event.volunteersNeeded || 10,
          assigned: eventVolunteers.length,
          status: eventVolunteers.length >= (event.volunteersNeeded || 10) ? "Full" : "Open",
        };
      });
  }, [events, volunteers]);

  const tabs = ["Overview", "Recruitment", "Management"];

  if (loading) {
    return (
      <div className="min-h-screen bg-sand-fade text-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading volunteer data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-sand-fade text-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg">{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 bg-sand-fade">
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* 🤝 Hero Section */}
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
                  Volunteer Management
                </motion.h1>
                <p className="mt-3 text-lg text-gray-700 font-medium">
                  Manage and coordinate volunteer activities on campus 🤝
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-amber-200">
            <nav className="flex -mb-px gap-8">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative py-4 px-1 text-sm font-semibold transition ${
                    activeTab === tab
                      ? "text-pink-500"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute left-0 bottom-0 h-[3px] w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 rounded-full" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="mt-10">
            {/* Volunteer Overview */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900">
                Volunteer Overview
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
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

            {/* Volunteer Activity */}
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900">
                Volunteer Activity
              </h2>
              <div className="bg-white rounded-xl p-6 mt-6 border border-amber-200 shadow-md">
                <p className="text-base font-semibold text-gray-900">
                  Volunteer Hours Logged
                </p>
                <div className="grid grid-cols-6 gap-6 mt-6 h-52 items-end">
                  {activityData.map((data, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center group cursor-pointer"
                    >
                      <div
                        className="w-full bg-gradient-to-t from-pink-500 via-purple-500 to-orange-400 rounded-t-lg shadow-md group-hover:scale-105 transition-transform duration-300"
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

            {/* Upcoming Events */}
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900">
                Upcoming Events
              </h2>
              <div className="mt-6 overflow-x-auto">
                <div className="inline-block min-w-full">
                  <div className="overflow-hidden rounded-xl border border-amber-200 shadow-md">
                    <table className="min-w-full divide-y divide-amber-200">
                      <thead className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white">
                        <tr>
                          {["Event", "Date", "Volunteers Needed", "Assigned", "Status"].map(
                            (head, i) => (
                              <th
                                key={i}
                                scope="col"
                                className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                              >
                                {head}
                              </th>
                            )
                          )}
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-amber-200">
                        {upcomingEvents.map((event, i) => (
                          <tr
                            key={i}
                            className="hover:bg-pink-50 transition"
                          >
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                              {event.name}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {event.date}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {event.needed}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {event.assigned}
                            </td>
                            <td className="px-6 py-4 text-sm font-medium">
                              <Badge className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                                {event.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VolunteerManagementPage;
