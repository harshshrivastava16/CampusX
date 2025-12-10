// src/pages/LandingPage.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import PublicNavbar from "../components/PublicNavbar";

const sampleEvents = [
  {
    id: 1,
    title: "Hackathon 2025",
    img: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 2,
    title: "Cultural Night",
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 3,
    title: "Robotics Workshop",
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 4,
    title: "Sports Meet",
    img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 5,
    title: "Art Exhibition",
    img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop&crop=center",
  },
];

const features = [
  {
    title: "Seamless Event Management",
    desc: "Create, manage, and publish events in seconds with zero hassle.",
    emoji: "📅",
  },
  {
    title: "Discover Vibrant Societies",
    desc: "Explore societies, join groups, and collaborate on projects.",
    emoji: "🎭",
  },
  {
    title: "Earn Rewards & Recognition",
    desc: "Gain points, badges, and climb your college leaderboard.",
    emoji: "🏅",
  },
];

const testimonials = [
  {
    name: "Priya R.",
    role: "Student",
    text: "Campus Connect made it effortless to discover amazing college events!",
  },
  {
    name: "Ankit S.",
    role: "Society Lead",
    text: "Managing events became so simple. Our participation doubled!",
  },
  {
    name: "Rhea M.",
    role: "Student",
    text: "I connected with people who share my passion — best experience ever.",
  },
];

function useCounter(target, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.max(1, Math.floor(target / (duration / 16)));
    const id = setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        clearInterval(id);
      } else {
        setValue(start);
      }
    }, 16);
    return () => clearInterval(id);
  }, [target, duration]);
  return value;
}

const LandingPage = () => {
  const studentsCount = useCounter(1284, 1300);
  const eventsCount = useCounter(342, 1200);
  const pointsCount = useCounter(87234, 1500);

  const [tIndex, setTIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setTIndex((i) => (i + 1) % testimonials.length),
      4000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-sand-fade text-neutral-800">
      <PublicNavbar />

      {/* Hero */}
      <main className="flex-grow">
        <section className="pt-20 pb-12">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl font-extrabold leading-tight text-neutral-900"
              >
                <span className="block">Your Campus,</span>
                <span className="block text-emerald-600">
                  Your Events. Your Community.
                </span>
              </motion.h1>
              <p className="text-lg text-neutral-600 max-w-xl">
                Discover events, join societies, and earn rewards — all in one
                place. Campus Connect brings your college life to one organized,
                fun platform.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  asChild
                  className="bg-emerald-500 text-white hover:bg-emerald-600"
                >
                  <Link to="/signup">Join Community</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border border-neutral-300 text-neutral-900 hover:bg-neutral-100"
                  asChild
                >
                  <Link to="/about">How it Works</Link>
                </Button>
              </div>

              <div className="flex items-center gap-6 mt-4">
                <Stat label="Students" value={studentsCount} />
                <Stat label="Events Hosted" value={eventsCount} />
                <Stat label="Points Earned" value={pointsCount} />
              </div>
            </div>

            {/* Carousel */}
            <div className="relative">
              <div className="bg-white rounded-3xl p-4 shadow-lg border border-neutral-200 overflow-hidden">
                <div className="overflow-hidden rounded-xl">
                  <div
                    className="flex gap-4 whitespace-nowrap animate-marquee"
                    style={{ willChange: "transform" }}
                    aria-hidden
                  >
                    {[...sampleEvents, ...sampleEvents].map((ev, i) => (
                      <div
                        key={`${ev.id}-${i}`}
                        className="inline-block w-64 flex-shrink-0"
                      >
                        <div className="rounded-lg overflow-hidden shadow-md bg-white border border-neutral-200">
                          <img
                            src={ev.img}
                            alt={ev.title}
                            className="w-full h-40 object-cover"
                          />
                          <div className="p-3">
                            <div className="text-sm font-semibold text-neutral-900">
                              {ev.title}
                            </div>
                            <div className="text-xs text-neutral-500 mt-1">
                              Hosted by Student Council
                            </div>
                            <div className="mt-3 flex items-center justify-between">
                              <span className="text-xs text-neutral-600">
                                Apr 12 • 6 PM
                              </span>
                              <Button
                                size="xs"
                                asChild
                                className="bg-emerald-500 text-white hover:bg-emerald-600"
                              >
                                <Link to="/event/1">View</Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-14 bg-neutral-50">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h3 className="text-2xl font-bold text-neutral-900">
                Built for Campus Life
              </h3>
              <p className="mt-2 text-neutral-600">
                Everything you need to organize, join, and enjoy your college
                activities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <Card
                  key={f.title}
                  className="p-6 bg-white hover:shadow-xl transition-shadow border border-neutral-200 rounded-xl"
                >
                  <CardContent className="flex flex-col items-start gap-4">
                    <div className="text-3xl">{f.emoji}</div>
                    <h4 className="text-lg font-semibold text-neutral-900">
                      {f.title}
                    </h4>
                    <p className="text-sm text-neutral-600">{f.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-14">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-6">
              <h3 className="text-2xl font-bold text-neutral-900">
                What Students Say
              </h3>
            </div>
            <div className="max-w-2xl mx-auto">
              <motion.div
                key={tIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-xl p-6 shadow border border-neutral-200"
              >
                <p className="text-neutral-700 italic">
                  “{testimonials[tIndex].text}”
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="rounded-full bg-emerald-500 w-10 h-10 flex items-center justify-center text-white font-bold">
                    {testimonials[tIndex].name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">
                      {testimonials[tIndex].name}
                    </div>
                    <div className="text-sm text-neutral-500">
                      {testimonials[tIndex].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16  bg-sand-fade text-neutral-800 text-center">
          <div className="container mx-auto px-6">
            <h3 className="text-3xl font-bold">
              Ready to Level Up Your Campus Life?
            </h3>
            <p className="mt-3 text-lg text-emerald-50">
              Join thousands of students exploring and managing events with
              ease.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="bg-white text-emerald-600 hover:bg-emerald-50"
              >
                <Link to="/signup">Get Started</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white text-white hover:bg-emerald-600/30"
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

     
    </div>
  );
};

function Stat({ label, value }) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-2xl font-extrabold text-emerald-600">
        {value.toLocaleString()}
      </div>
      <div className="text-sm text-neutral-600">{label}</div>
    </div>
  );
}

export default LandingPage;
