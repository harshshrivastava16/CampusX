import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { authAPI, userAPI } from "../services/api"
import { useUser } from "../contexts/UserContext"
import PublicNavbar from "../components/PublicNavbar"

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useUser()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const response = await authAPI.login(form)
      localStorage.setItem('token', response.data.token)
      // Fetch user profile and set in context
      const profileResponse = await userAPI.getProfile()
      login(profileResponse.data)
      // Navigate based on user role
      const userRole = profileResponse.data.role
      if (userRole === 'SuperAdmin' || userRole === 'SocietyAdmin') {
        navigate('/admin')
      } else {
        navigate('/leaderboard')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="flex flex-col min-h-screen bg-sand-fade text-gray-800">
      {/* Header */}
      <PublicNavbar/>

      {/* Main */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-6 border border-gray-100">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="mt-2 text-sm text-gray-600">Log in to continue your journey.</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div>
              <label className="block text-sm font-medium text-gray-700" htmlFor="email">
                Email address
              </label>
              <div className="mt-1">
                <Input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-gray-50 border border-gray-200 focus:ring-teal-300 focus:border-teal-400 text-sm h-12 px-4"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700" htmlFor="password">
                  Password
                </label>
                <div className="text-sm">
                  <a className="font-medium text-teal-500 hover:text-teal-400" href="#">Forgot Password?</a>
                </div>
              </div>
              <div className="mt-1">
                <Input
                  type="password"
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full rounded-lg bg-gray-50 border border-gray-200 focus:ring-teal-300 focus:border-teal-400 text-sm h-12 px-4"
                />
              </div>
            </div>

            <div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center h-12 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-gradient-to-r from-teal-400 to-green-300 hover:shadow-md transition-all disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Log in'}
              </Button>
            </div>
          </form>

          {/* Or divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Social login */}
          <div>
            <Button
              type="button"
              className="w-full flex items-center justify-center h-12 px-4 border rounded-lg text-sm font-bold bg-white border-gray-200 hover:bg-gray-50 shadow-sm transition-all"
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google"
                className="w-5 h-5 mr-3"
              />
              Continue with Google
            </Button>
          </div>

     
        </div>
      </main>
    </div>
  )
}

export default LoginPage
