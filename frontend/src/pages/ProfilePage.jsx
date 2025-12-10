import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { userAPI } from "../services/api";

// ===== Reusable Components =====
const ProfileCard = ({ name, role, joined, avatarUrl }) => (
  <div className="flex flex-col items-center gap-6 rounded-xl bg-white p-6 md:flex-row md:items-start md:p-8 shadow-lg border border-gray-200">
    <div className="flex-shrink-0">
      <div
        className="w-32 h-32 rounded-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${avatarUrl})` }}
      />
    </div>
    <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
      <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
      <p className="text-gray-600">{role}</p>
      <p className="text-sm text-gray-500">Joined {joined}</p>
      <Button className="mt-4 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-2 text-sm font-bold text-white shadow hover:opacity-90 transition">
        Edit Profile
      </Button>
    </div>
  </div>
);

const PointsTracker = ({ currentPoints, nextLevelPoints }) => {
  const progress = (currentPoints / nextLevelPoints) * 100;
  return (
    <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">
      <h2 className="text-lg font-bold text-gray-900">Points</h2>
      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <p className="font-medium text-gray-900">Current Points</p>
          <p className="text-gray-500">{currentPoints}%</p>
        </div>
        <div className="mt-2 h-2 rounded-full bg-purple-100">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-sm text-gray-500">Next Level: {nextLevelPoints} points</p>
      </div>
    </div>
  );
};

const RecentActivityList = ({ activities }) => (
  <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">
    <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
    <div className="mt-4 flow-root">
      <ul className="-mb-8" role="list">
        {activities.map((activity, index) => (
          <li key={index}>
            <div className="relative pb-8">
              <span
                aria-hidden="true"
                className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-purple-100"
              ></span>
              <div className="relative flex items-start space-x-3">
                <div>
                  <div className="relative flex w-8 h-8 items-center justify-center rounded-full bg-purple-100 text-purple-500">
                    <activity.icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.text}</p>
                  <p className="mt-0.5 text-sm text-gray-500">{activity.date}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const SocialLinks = ({ links }) => (
  <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">
    <h2 className="text-lg font-bold text-gray-900">Social Links</h2>
    <div className="mt-4 space-y-3">
      {links.map((link, i) => (
        <a
          key={i}
          className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-purple-500 transition-colors"
          href={link.url}
        >
          <link.icon className="h-5 w-5" />
          <span>{link.text}</span>
        </a>
      ))}
    </div>
  </div>
);

// ===== Main Page =====
const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const tabs = ["overview", "events", "bookmarks", "badges", "settings"];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await userAPI.getProfile();
        setUser(response.data);
      } catch (err) {
        setError("Failed to load profile");
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const activities = [
    {
      text: "Registered for 'Tech Talk'",
      date: "2 days ago",
      icon: () => (
        <svg fill="currentColor" viewBox="0 0 256 256">
          <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-96-88v64a8,8,0,0,1-16,0V132.94l-4.42,2.22a8,8,0,0,1-7.16-14.32l16-8A8,8,0,0,1,112,120Zm59.16,30.45L152,176h16a8,8,0,0,1,0,16H136a8,8,0,0,1-6.4-12.8l28.78-38.37A8,8,0,1,0,145.07,132a8,8,0,1,1-13.85-8A24,24,0,0,1,176,136,23.76,23.76,0,0,1,171.16,150.45Z"></path>
        </svg>
      ),
    },
    {
      text: "Attended 'Career Fair'",
      date: "1 week ago",
      icon: () => (
        <svg fill="currentColor" viewBox="0 0 256 256">
          <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path>
        </svg>
      ),
    },
  ];

  const socialLinks = [
    {
      text: "facebook.com/sophia",
      url: "#",
      icon: () => (
        <svg fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path>
        </svg>
      ),
    },
  ];

  if (loading) return <div className="flex justify-center items-center h-64">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-64 text-red-500">{error}</div>;

  return (
    <div className="flex-1 px-4 py-8 sm:px-6 md:px-10 lg:px-20 xl:px-40 bg-sand-fade">
      <div className="mx-auto max-w-5xl space-y-8">
        <ProfileCard
          name={user.name}
          role={user.role}
          joined={new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
          avatarUrl={user.avatar || "https://placehold.co/128x128?text=User"}
        />

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium ${
                  activeTab === tab
                    ? "border-pink-500 text-pink-500"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {activeTab === "overview" && (
              <>
                <PointsTracker currentPoints={75} nextLevelPoints={100} />
                <RecentActivityList activities={activities} />
              </>
            )}

            {activeTab === "events" && (
              <div className="space-y-4">
                {/* events content */}
              </div>
            )}

            {activeTab === "bookmarks" && (
              <div className="space-y-4">
                {/* bookmarks content */}
              </div>
            )}

            {activeTab === "badges" && (
              <div className="flex flex-wrap gap-4">
                {/* badges content */}
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6">
                <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Account Settings</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue={user.name} className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={user.email} className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="password">New Password</Label>
                      <Input id="password" type="password" placeholder="Enter new password" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input id="confirm-password" type="password" placeholder="Confirm new password" className="mt-1" />
                    </div>
                    <Button className="mt-4">Save Changes</Button>
                  </div>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-lg border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Notification Preferences</h2>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Email Notifications</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Push Notifications</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Event Reminders</span>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <SocialLinks links={socialLinks} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
