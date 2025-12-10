import React, { useState, useEffect, useMemo } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { PlusCircle, CheckCircle, XCircle } from "lucide-react";
import { eventsAPI, societiesAPI } from "../services/api";
import { useUser } from "../contexts/UserContext";

// 🔹 Animation Preset
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

// 🔹 Table Row
const TableRow = ({ event, onApprove, onReject, user }) => {
  const isAdmin = user?.role === 'Admin';
  const isSocietyAdmin = user?.role === 'SocietyAdmin';
  const isStudent = user?.role === 'Student';
  const isPending = event.status === 'pending';

  return (
    <motion.tr
      variants={fadeInUp}
      whileHover={{ scale: 1.01, backgroundColor: "#f9fafb" }}
      className="transition rounded-lg"
    >
      <td className="p-4 text-amber-900 font-semibold">{event.name}</td>
      <td className="p-4 text-amber-700">{event.date}</td>
      <td className="p-4 text-amber-700">{event.registrations}</td>
      <td className="p-4">
        <div className="flex items-center gap-2">
          <NavLink
            to="#"
            className="text-emerald-600 font-semibold hover:underline"
          >
            View
          </NavLink>
          {isAdmin && isPending && (
            <>
              <Button
                size="sm"
                onClick={() => onApprove(event._id)}
                className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-1"
              >
                <CheckCircle className="w-4 h-4" />
                Approve
              </Button>
              <Button
                size="sm"
                onClick={() => onReject(event._id)}
                className="bg-red-500 hover:bg-red-600 text-white flex items-center gap-1"
              >
                <XCircle className="w-4 h-4" />
                Reject
              </Button>
            </>
          )}
          {isSocietyAdmin && (
            <span className="text-sm text-gray-600">
              {event.status === 'pending' ? 'Pending Approval' : event.status}
            </span>
          )}
          {isStudent && (
            <span className="text-sm text-gray-600">
              {event.status === 'approved' ? 'Registered' : 'Not Available'}
            </span>
          )}
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            event.status === 'approved' ? 'bg-green-100 text-green-800' :
            event.status === 'rejected' ? 'bg-red-100 text-red-800' :
            'bg-yellow-100 text-yellow-800'
          }`}>
            {event.status}
          </span>
        </div>
      </td>
    </motion.tr>
  );
};

// 🔹 Generic Card
const Card = ({ imageUrl, addNew, onClick }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
    className={`relative overflow-hidden rounded-2xl border border-amber-200 shadow-sm bg-white ${
      addNew ? "cursor-pointer flex items-center justify-center" : ""
    }`}
    style={
      !addNew
        ? {
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }
        : {}
    }
    onClick={addNew ? onClick : undefined}
  >
    {addNew ? (
      <PlusCircle className="text-emerald-500 w-10 h-10" />
    ) : (
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
    )}
  </motion.div>
);

// 🔹 Analytics Card
const AnalyticsCard = ({ title, value, change }) => (
  <motion.div
    variants={fadeInUp}
    whileHover={{ y: -4, boxShadow: "0 8px 20px rgba(0,0,0,0.08)" }}
    className="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm transition"
  >
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
    <p className="text-sm text-emerald-600 mt-1">{change}</p>
    <div className="h-2 mt-4 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full" />
  </motion.div>
);

const SocietyPage = () => {
  const { user } = useUser();
  const [events, setEvents] = useState([]);
  const [societies, setSocieties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [storyboardImages, setStoryboardImages] = useState([]);
  const [approvingEvent, setApprovingEvent] = useState(null);
  const isAdmin = user?.role === 'Admin';
  const isSocietyAdmin = user?.role === 'SocietyAdmin';
  const isStudent = user?.role === 'Student';

  const tabs = [
    { name: "Overview", path: "/society/overview" },
    { name: "Events", path: "/society/events" },
    { name: "Members", path: "/society/members" },
    { name: "Settings", path: "/society/settings" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [eventsResponse, societiesResponse] = await Promise.all([
          eventsAPI.getAll(),
          societiesAPI.getAll(),
        ]);
        setEvents(eventsResponse.data.map(event => ({
          ...event,
          name: event.title,
          date: new Date(event.date).toLocaleDateString(),
          registrations: 0, // Placeholder, can be computed from related models later
        })));
        setSocieties(societiesResponse.data);
        setStoryboardImages(societiesResponse.data.slice(0, 3).map(society => society.banner || society.logo || "/placeholder-banner.jpg"));
      } catch (err) {
        setError("Failed to load data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredEvents = useMemo(() => {
    let filtered = events.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    );

    if (isSocietyAdmin) {
      // SocietyAdmin sees only events they posted (assuming events have a societyId or similar)
      // For now, filter by events with status 'pending' or 'approved' that they might have created
      // This is a placeholder; in real implementation, filter by user's society
      filtered = filtered.filter(e => e.status === 'pending' || e.status === 'approved');
    } else if (isStudent) {
      // Students see only approved events or upcoming events
      filtered = filtered.filter(e => e.status === 'approved');
    }

    return filtered;
  }, [events, search, isSocietyAdmin, isStudent]);

  const badges = useMemo(() =>
    [...new Set(societies.map(s => s.category))].map(category => ({
      name: category,
      image: "/images/badge-placeholder.png", // Placeholder, can be mapped to real images
    })), [societies]
  );

  const analytics = useMemo(() => {
    const totalEvents = events.length;
    const totalSocieties = societies.length;
    return {
      eventAttendance: totalEvents > 0 ? "75%" : "0%", // Placeholder calculation
      popularEvents: totalEvents,
      registrationTrends: totalSocieties > 0 ? `+${totalSocieties}%` : "0%",
    };
  }, [events, societies]);

  const handleAddStoryboard = () => {
    const newImage = prompt("Enter image URL:");
    if (newImage) setStoryboardImages([...storyboardImages, newImage]);
  };

  const handleApproveEvent = async (eventId) => {
    try {
      setApprovingEvent(eventId);
      await eventsAPI.updateStatus(eventId, 'approved');
      // Refresh events list
      const eventsResponse = await eventsAPI.getAll();
      setEvents(eventsResponse.data.map(event => ({
        ...event,
        name: event.title,
        date: new Date(event.date).toLocaleDateString(),
        registrations: 0,
      })));
    } catch (err) {
      console.error('Failed to approve event:', err);
      setError('Failed to approve event');
    } finally {
      setApprovingEvent(null);
    }
  };

  const handleRejectEvent = async (eventId) => {
    try {
      setApprovingEvent(eventId);
      await eventsAPI.updateStatus(eventId, 'rejected');
      // Refresh events list
      const eventsResponse = await eventsAPI.getAll();
      setEvents(eventsResponse.data.map(event => ({
        ...event,
        name: event.title,
        date: new Date(event.date).toLocaleDateString(),
        registrations: 0,
      })));
    } catch (err) {
      console.error('Failed to reject event:', err);
      setError('Failed to reject event');
    } finally {
      setApprovingEvent(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sand-fade text-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading societies and events...</p>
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
    <div className="min-h-screen bg-sand-fade text-gray-900">
      {/* 🌿 Hero Section */}
      <div className="relative overflow-hidden rounded-b-3xl shadow-md">
        {/* Animated Background Blobs */}
        <motion.div className="absolute inset-0">
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-32 -left-20 w-80 h-80 bg-emerald-400/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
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
              Discover Societies
            </motion.h1>
            <p className="mt-3 text-lg text-gray-700 font-medium">
              Join clubs, organizations, and communities 🌟
            </p>
          </div>
        </div>
      </div>

      {/* 🌿 Main Content */}
      <div className="max-w-7xl mx-auto p-8 space-y-16">
        {/* Tabs */}
        <motion.nav
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap gap-6 border-b border-amber-200 pb-3 justify-center"
        >
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.path}
              className={({ isActive }) =>
                `pb-3 font-semibold transition text-sm ${
                  isActive
                    ? "text-emerald-600 border-b-2 border-emerald-500"
                    : "text-gray-500 hover:text-gray-800"
                }`
              }
            >
              {tab.name}
            </NavLink>
          ))}
        </motion.nav>

        {/* Event Management */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Event Management
            </h2>
          <div className="flex gap-4">
              {(isAdmin || user?.role === 'SocietyAdmin') && (
                <Button
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-semibold px-6 py-2 rounded-lg shadow hover:shadow-md transition"
                  onClick={() => window.location.href = '/events/create'}
                >
                  Create Event
                </Button>
              )}
              <Button
                variant="outline"
                className="border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-6 py-2 rounded-lg"
              >
                View All
              </Button>
            </div>
          </div>

          <div className="flex justify-end">
            <Input
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 bg-gray-50 border border-gray-300 rounded-lg focus:ring-emerald-300"
            />
          </div>

          <div className="bg-white border border-amber-200 rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-amber-50">
                <tr>
                  {["Event Name", "Date", "Registrations", "Action"].map((h) => (
                    <th
                      key={h}
                      className="p-4 text-sm font-semibold text-amber-700"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredEvents.map((event) => (
                  <TableRow
                    key={event.name}
                    event={event}
                    onApprove={handleApproveEvent}
                    onReject={handleRejectEvent}
                    user={user}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Storyboard */}
        <motion.section variants={fadeInUp} initial="hidden" animate="visible">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            Event Storyboard
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {storyboardImages.map((img, idx) => (
              <Card key={idx} imageUrl={img} />
            ))}
            <Card addNew onClick={handleAddStoryboard} />
          </div>
        </motion.section>

        {/* Badges */}
        <motion.section variants={fadeInUp} initial="hidden" animate="visible">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            Badges & Recognition
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {badges.map((badge) => (
              <div key={badge.name} className="text-center">
                <Card imageUrl={badge.image} />
                <p className="font-semibold text-sm text-gray-700 mt-2">
                  {badge.name}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Analytics */}
        <motion.section variants={fadeInUp} initial="hidden" animate="visible">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            Analytics & Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnalyticsCard
              title="Event Attendance"
              value={analytics.eventAttendance}
              change="+10% this month"
            />
            <AnalyticsCard
              title="Popular Events"
              value={analytics.popularEvents}
              change="+20 new signups"
            />
            <AnalyticsCard
              title="Registration Trends"
              value={analytics.registrationTrends}
              change="+5% growth"
            />
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default SocietyPage;
