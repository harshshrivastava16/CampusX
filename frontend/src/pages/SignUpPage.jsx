import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { authAPI } from '../services/api'
import PublicNavbar from '../components/PublicNavbar'

const SignUpPage = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    role: 'student',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName) newErrors.fullName = 'Full Name is required'
    if (!form.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email address'
    if (!form.password) newErrors.password = 'Password is required'
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setApiError('')
    try {
      const userData = {
        username: form.email,
        name: form.fullName,
        email: form.email,
        password: form.password,
        role: form.role
      }
      await authAPI.register(userData)
      navigate('/login')
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-sand-fade font-display">
      {/* Header */}
    <PublicNavbar/>
      {/* Main */}
      <main className="flex flex-1 items-center justify-center py-12 sm:py-16 md:py-24">
        <div className="w-full max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-800 tracking-tight">Join CampusConnect</h2>
            <p className="mt-2 text-sm text-gray-500">Create an account to discover and engage with college events.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {apiError && <p className="text-red-500 text-sm">{apiError}</p>}
            {/* Role Selector */}
            <div>
              <span className="text-sm font-medium text-gray-700">I am a...</span>
              <div className="grid grid-cols-3 gap-3 mt-2">
                {['student', 'society', 'admin'].map((role) => (
                  <label
                    key={role}
                    className={`relative flex items-center justify-center p-3 rounded-lg border-2 cursor-pointer transition-all
                      ${form.role === role
                        ? 'border-teal-500 bg-teal-100 text-teal-600'
                        : 'border-amber-200 text-gray-700 hover:border-amber-300 hover:text-teal-500'
                      }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role}
                      className="absolute h-0 w-0 opacity-0"
                      checked={form.role === role}
                      onChange={handleChange}
                    />
                    <span className="text-sm font-bold capitalize">{role}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Full Name */}
            <div>
              <Input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg bg-gray-100 border-2 border-transparent focus:border-teal-500 focus:ring-0 text-gray-800 placeholder-gray-400 transition-colors ${
                  errors.fullName ? 'border-red-500' : ''
                }`}
              />
              {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div>
              <Input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg bg-gray-100 border-2 border-transparent focus:border-teal-500 focus:ring-0 text-gray-800 placeholder-gray-400 transition-colors ${
                  errors.email ? 'border-red-500' : ''
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <Input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg bg-gray-100 border-2 border-transparent focus:border-teal-500 focus:ring-0 text-gray-800 placeholder-gray-400 transition-colors ${
                  errors.password ? 'border-red-500' : ''
                }`}
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <Input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg bg-gray-100 border-2 border-transparent focus:border-teal-500 focus:ring-0 text-gray-800 placeholder-gray-400 transition-colors ${
                  errors.confirmPassword ? 'border-red-500' : ''
                }`}
              />
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-bold text-white bg-teal-500 hover:bg-teal-600 transition-all"
            >
              Sign Up
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-teal-500 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default SignUpPage
