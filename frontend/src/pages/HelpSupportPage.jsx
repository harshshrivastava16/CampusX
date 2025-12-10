import React from "react"
import { Button } from "../components/ui/button"

const HelpSupportPage = () => {
  const faqs = [
    {
      question: "How do I create an event?",
      answer:
        "To create an event, navigate to the 'Events' section and click 'Create Event'. Fill in details like title, date, time, location, and description. Add an event banner if desired."
    },
    {
      question: "How can I join a society?",
      answer:
        "Go to the 'Societies' page, browse available societies, and click 'Join Society'. Some societies may require admin approval."
    },
    {
      question: "What are the different user roles?",
      answer:
        "Roles include Student, Society Admin, and Platform Admin. Each has different permissions and responsibilities."
    },
    {
      question: "How do I report an issue?",
      answer:
        "Use the contact form below to report technical issues or inappropriate content. Provide detailed information so we can help quickly."
    }
  ]

  return (
    <div className="flex flex-col min-h-screen bg-sand-fade text-gray-800">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src="/images/logo-campusconnect.png"
              alt="CampusConnect Logo"
              className="h-10 w-10"
            />
            <span className="text-xl font-bold">CampusConnect</span>
          </div>
          <nav className="flex items-center space-x-6">
            <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
              Events
            </a>
            <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
              Societies
            </a>
            <a href="#" className="text-emerald-600 font-medium">
              Help
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-12 space-y-16">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Help & Support</h1>
          <p className="text-gray-600">
            Find answers, tutorials, or contact our support team for assistance.
          </p>
          <div className="relative max-w-xl mx-auto">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 material-icons">
              search
            </span>
            <input
              type="search"
              placeholder="Search for topics or keywords"
              className="w-full px-12 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-200 shadow-sm"
            />
          </div>
        </section>

        {/* Guides */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className="bg-white backdrop-blur-sm border border-gray-100 shadow-lg rounded-2xl p-6 text-center transition hover:shadow-xl">
            <img src="/images/student-guide.jpg" alt="Student Guide" className="mx-auto rounded-lg mb-4"/>
            <h3 className="text-lg font-semibold mb-1">Student Guide</h3>
            <p className="text-gray-600 text-sm">
              Learn how to get the most out of CampusConnect as a student.
            </p>
          </div>
          <div className="bg-white backdrop-blur-sm border border-gray-100 shadow-lg rounded-2xl p-6 text-center transition hover:shadow-xl">
            <img src="/images/society-guide.jpg" alt="Society Guide" className="mx-auto rounded-lg mb-4"/>
            <h3 className="text-lg font-semibold mb-1">Society Guide</h3>
            <p className="text-gray-600 text-sm">
              Manage your society, create events, and engage with members.
            </p>
          </div>
          <div className="bg-white backdrop-blur-sm border border-gray-100 shadow-lg rounded-2xl p-6 text-center transition hover:shadow-xl">
            <img src="/images/admin-guide.jpg" alt="Admin Guide" className="mx-auto rounded-lg mb-4"/>
            <h3 className="text-lg font-semibold mb-1">Admin Guide</h3>
            <p className="text-gray-600 text-sm">
              Oversee the platform, manage users, and ensure everything runs smoothly.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-center mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="bg-white border border-gray-100 shadow-lg rounded-xl p-4 transition hover:shadow-xl"
              >
                <summary className="cursor-pointer flex justify-between items-center font-medium">
                  {faq.question}
                  <span className="material-icons">expand_more</span>
                </summary>
                <p className="mt-2 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6">Still need help?</h2>
          <form className="bg-white border border-gray-100 shadow-lg rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2" htmlFor="email">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-200 shadow-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" htmlFor="message">
                Your Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Describe your issue or question..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-200 shadow-sm"
              ></textarea>
            </div>
            <div className="text-right">
              <Button className="bg-emerald-400 hover:bg-emerald-500 text-white shadow-md px-6 py-3 rounded-xl">
                Submit Message
              </Button>
            </div>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-600 text-sm">© 2025 CampusConnect. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-emerald-600 transition">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-emerald-600 transition">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HelpSupportPage
