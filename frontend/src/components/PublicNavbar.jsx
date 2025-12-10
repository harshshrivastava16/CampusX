import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'

const PublicNavbar = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-neutral-200">
      <div className="container mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-md w-10 h-10 flex items-center justify-center bg-emerald-500 text-white font-bold shadow">
              CC
            </div>
            <Link
              to="/"
              className="text-lg font-extrabold text-neutral-900 tracking-tight"
            >
              Campus Connect
            </Link>
          </div>

         

          <div className="flex items-center gap-3">
            <Button
              asChild
              size="sm"
              className="bg-emerald-500 text-white hover:bg-emerald-600"
            >
              <Link to="/signup">Sign Up</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex border-neutral-300 text-neutral-900 hover:bg-neutral-100"
            >
              <Link to="/login">Login</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default PublicNavbar
