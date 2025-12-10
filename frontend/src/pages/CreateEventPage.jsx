import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Label } from "../components/ui/label";
import { eventsAPI, societiesAPI } from "../services/api";
import { useUser } from "../contexts/UserContext";

// 🔹 Animation preset
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

const CreateEventPage = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    category: "",
    maxAttendees: "",
    image: "",
    tags: "",
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const eventData = {
        ...formData,
        organizer: user?._id,
        maxAttendees: parseInt(formData.maxAttendees) || null,
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : [],
      };

      await eventsAPI.create(eventData);
      alert('Event created successfully! It will be reviewed by an admin before being published.');
      navigate('/events');
    } catch (error) {
      console.error('Error creating event:', error);
      alert('Failed to create event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    "Tech Events",
    "Cultural Events",
    "Sports Events",
    "Workshops",
    "Academic Events",
    "Social Events",
    "Other"
  ];

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#CBBD93_0%,_#E0D6B8_100%)] text-gray-900">
      {/* 🌈 Hero Section */}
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
              Create New Event
            </motion.h1>
            <p className="mt-3 text-lg text-gray-700 font-medium">
              Bring your ideas to life and engage the community 🌟
            </p>
          </div>
        </div>
      </div>

      {/* 📝 Form Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <motion.form
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit}
          className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg border border-white/40 p-8 space-y-8"
        >
          {/* Basic Information */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2">
              Basic Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-semibold text-gray-700">
                  Event Title *
                </Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Enter event title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  required
                  className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-sm font-semibold text-gray-700">
                  Category *
                </Label>
                <Select onValueChange={(value) => handleInputChange('category', value)} required>
                  <SelectTrigger className="bg-gray-50 border-gray-300 focus:ring-emerald-300">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-semibold text-gray-700">
                Description *
              </Label>
              <Textarea
                id="description"
                placeholder="Describe your event in detail..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                required
                rows={4}
                className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Date & Time */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2">
              Date & Time
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-sm font-semibold text-gray-700">
                  Event Date *
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  required
                  className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-sm font-semibold text-gray-700">
                  Event Time *
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleInputChange('time', e.target.value)}
                  required
                  className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Location & Capacity */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2">
              Location & Capacity
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location" className="text-sm font-semibold text-gray-700">
                  Location *
                </Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="Enter event location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  required
                  className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxAttendees" className="text-sm font-semibold text-gray-700">
                  Maximum Attendees
                </Label>
                <Input
                  id="maxAttendees"
                  type="number"
                  placeholder="Leave empty for unlimited"
                  value={formData.maxAttendees}
                  onChange={(e) => handleInputChange('maxAttendees', e.target.value)}
                  min="1"
                  className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2">
              Additional Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="image" className="text-sm font-semibold text-gray-700">
                  Event Image URL
                </Label>
                <Input
                  id="image"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={formData.image}
                  onChange={(e) => handleInputChange('image', e.target.value)}
                  className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags" className="text-sm font-semibold text-gray-700">
                  Tags
                </Label>
                <Input
                  id="tags"
                  type="text"
                  placeholder="tech, workshop, coding (comma separated)"
                  value={formData.tags}
                  onChange={(e) => handleInputChange('tags', e.target.value)}
                  className="bg-gray-50 border-gray-300 focus:ring-emerald-300 focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/events')}
              className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-semibold hover:shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? "Creating Event..." : "Create Event"}
            </Button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default CreateEventPage;
