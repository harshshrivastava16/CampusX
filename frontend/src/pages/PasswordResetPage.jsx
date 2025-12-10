import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'

const PasswordResetPage = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: implement password reset logic
    console.log('Password reset requested for:', email)
  }

  return (
    <div className="flex flex-col min-h-screen bg-sand-fade text-gray-800 dark:text-gray-200">
      {/* Header */}
      <header className="w-full border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 text-primary">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0)">
                  <path
                    clipRule="evenodd"
                    d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z"
                    fill="currentColor"
                    fillRule="evenodd"
                  />
                </g>
                <defs>
                  <clipPath id="clip0">
                    <rect fill="white" width="48" height="48" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Campus Connect</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['Home', 'Events', 'Societies', 'Profile'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button className="w-10 h-10 flex items-center justify-center rounded-full bg-background-light dark:bg-primary/20 hover:bg-primary/10 dark:hover:bg-primary/30 transition-colors">
              <span className="material-symbols-outlined text-gray-600 dark:text-gray-300">
                notifications
              </span>
            </Button>
            <div
              className="w-10 h-10 rounded-full bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZc-SQmw7pioCWbgohfZrLjQSc7vvidYihp8-jn63sqSuE8TxvA6ILxfMOyyre0zZM0uHzOfRZGxz2shYYvWWY2UBX9y3CS8rEovbuZDZhRvxIbP3UqcmUnTr1fU-j5_PFx76eSaNUcFMGGCoLolkFzJWryx26J_Y2cfA98q9m6jgLTVrHVh08uFIb6TSD3Mht8c8_K3g42Hfp3brfyozjyGPgbZbPyODYbyqFgr6ER1Ilu0SWPPdSlkEFjk5YHaVEFE1vHXoNbYs3")',
              }}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow flex items-center justify-center px-4">
        <div className="w-full max-w-md mx-auto p-6 md:p-8 rounded-xl bg-white dark:bg-background-dark shadow-md">
          <div className="text-center">
            <span className="material-symbols-outlined text-5xl text-primary mb-4">lock_reset</span>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Reset Your Password
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Enter the email associated with your account and we'll send you a reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <Input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              required
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm bg-white/50 dark:bg-background-dark/50"
            />

            <Button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Send Reset Link
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/login" className="text-sm font-medium text-primary hover:underline">
              Remember your password? Sign In
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default PasswordResetPage
