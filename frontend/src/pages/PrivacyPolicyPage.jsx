import React, { useState } from 'react'

const PrivacyPolicyPage = () => {
  // State to manage open/closed sections
  const [openSection, setOpenSection] = useState(null)

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section)
  }

  const sections = [
    {
      id: 'introduction',
      title: 'Introduction',
      content: (
        <p>
          Welcome to Campus Connect's Privacy Policy. This document outlines how we collect, use, protect, 
          and manage your personal information. Your privacy is important to us, and we are committed to 
          safeguarding your data while providing a seamless experience on our platform.
        </p>
      ),
    },
    {
      id: 'data-collection',
      title: 'Data Collection',
      content: (
        <p>
          We collect information you provide directly, such as during registration, event participation, 
          and profile updates. This includes your name, email, student ID, and society affiliations. 
          We also gather data automatically through your platform interactions, including event attendance, 
          feedback, and device information.
        </p>
      ),
    },
    {
      id: 'use-of-information',
      title: 'Use of Information',
      content: (
        <p>
          Your data is used to personalize your experience, recommend events, facilitate event management, 
          and communicate updates. We may also use aggregated data for analytical purposes to improve our 
          services and understand user trends.
        </p>
      ),
    },
    {
      id: 'data-security',
      title: 'Data Security',
      content: (
        <p>
          We employ robust security measures to protect your data from unauthorized access, alteration, 
          or disclosure. These include encryption, access controls, and regular security audits. 
          However, no online platform can guarantee absolute security, and we encourage you to use strong 
          passwords and protect your account information.
        </p>
      ),
    },
    {
      id: 'user-rights',
      title: 'User Rights',
      content: (
        <p>
          You have the right to access, correct, or delete your personal information. You can manage your 
          data through your profile settings or contact us for assistance. We will respond to your requests 
          within a reasonable timeframe.
        </p>
      ),
    },
    {
      id: 'contact-information',
      title: 'Contact Information',
      content: (
        <p>
          For any privacy-related questions or concerns, please contact our Data Protection Officer at{' '}
          <a className="text-primary hover:underline" href="mailto:privacy@campusconnect.edu">
            privacy@campusconnect.edu
          </a>. We are committed to addressing your inquiries promptly and transparently.
        </p>
      ),
    },
  ]

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-sand-fade">
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-background-dark px-10 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_6_535)">
                <path clipRule="evenodd" d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z" fill="currentColor" fillRule="evenodd"></path>
              </g>
              <defs>
                <clipPath id="clip0_6_535"><rect fill="white" height="48" width="48"></rect></clipPath>
              </defs>
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Campus Connect</h2>
        </div>
      </header>

      <main className="flex-1 px-4 py-8 sm:px-6 md:px-8 lg:px-24 xl:px-40">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Last updated: October 26, 2023</p>
          </div>

          <div className="space-y-6">
            {sections.map((section) => (
              <div key={section.id} className="rounded-xl border border-gray-200/80 dark:border-gray-700/80 bg-white dark:bg-background-dark shadow-sm">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-lg font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  {section.title}
                  <span className={`transform transition-transform ${openSection === section.id ? 'rotate-180' : 'rotate-0'}`}>
                    ▼
                  </span>
                </button>
                {openSection === section.id && (
                  <div className="px-6 pb-4 text-gray-700 dark:text-gray-300">{section.content}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default PrivacyPolicyPage
