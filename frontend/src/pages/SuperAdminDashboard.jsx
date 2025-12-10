import React from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="flex flex-1 min-h-screen bg-sand-fade">
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-green-600 via-teal-500 to-emerald-400 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>

          {/* Society Management */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Society Management
            </h2>
            <div className="mt-4 bg-white/90 dark:bg-slate-800/80 rounded-xl shadow-lg overflow-hidden backdrop-blur border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left">
                <thead className="bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800">
                  <tr>
                    {["Society Name", "Registration Date", "Status", "Actions"].map(
                      (header) => (
                        <th
                          key={header}
                          className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300"
                        >
                          {header}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      Tech Innovators Club
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                      2023-09-15
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300">
                        Pending
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium space-x-3">
                      <Link
                        to="#"
                        className="text-primary font-semibold hover:underline"
                      >
                        Approve
                      </Link>
                      <Link
                        to="#"
                        className="text-red-600 hover:underline"
                      >
                        Reject
                      </Link>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      Creative Arts Society
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                      2023-09-18
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                        Approved
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      <Link
                        to="#"
                        className="text-primary font-semibold hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                  {/* Add more rows dynamically here */}
                </tbody>
              </table>
            </div>
          </section>

          {/* Analytics */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Analytics Dashboard
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Students", value: "15,000" },
                { label: "Total Societies", value: "150" },
                { label: "Total Events", value: "500" },
                { label: "Total Registrations", value: "10,000" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-gradient-to-br from-green-500 to-teal-500 text-white rounded-xl shadow-lg p-6 hover:scale-105 transition transform"
                >
                  <p className="text-sm font-medium opacity-90">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-4">
              <button className="bg-primary text-white font-semibold py-2 px-5 rounded-lg shadow hover:opacity-90 transition">
                Export CSV
              </button>
              <button className="bg-slate-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200 font-semibold py-2 px-5 rounded-lg hover:opacity-90 transition">
                Export PDF
              </button>
            </div>
          </section>

          {/* Leaderboards */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Student & Society Leaderboards
            </h2>
            <div className="mt-4 border-b border-slate-200 dark:border-slate-700">
              <nav className="-mb-px flex space-x-8">
                <Link
                  to="#"
                  className="border-b-2 border-primary text-primary font-semibold py-3"
                >
                  Student Leaderboard
                </Link>
                <Link
                  to="#"
                  className="border-b-2 border-transparent text-gray-500 hover:text-primary hover:border-primary transition py-3"
                >
                  Society Leaderboard
                </Link>
              </nav>
            </div>

            <div className="mt-6 bg-white/90 dark:bg-slate-800/80 rounded-xl shadow-lg overflow-hidden backdrop-blur border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left">
                <thead className="bg-slate-100 dark:bg-slate-700">
                  <tr>
                    {["Rank", "Student Name", "Points", "Badges"].map((header) => (
                      <th
                        key={header}
                        className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                    <td className="px-6 py-4 text-lg font-bold text-yellow-500">🥇 1</td>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      Ethan Carter
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      1200
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      Gold, Active Participant
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                    <td className="px-6 py-4 text-lg font-bold text-gray-400">🥈 2</td>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      Olivia Bennett
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      1150
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      Silver, Event Enthusiast
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition">
                    <td className="px-6 py-4 text-lg font-bold text-amber-600">🥉 3</td>
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      Noah Thompson
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      1100
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      Bronze, Rising Star
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
