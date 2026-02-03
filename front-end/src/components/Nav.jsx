import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Nav() {
  const location = useLocation()

  return (
    <nav className="bg-linear-to-r from-gray-800 to-gray-700 shadow-lg mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-orange-500 p-2 rounded-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </div>
              <span className="text-white text-2xl font-bold">NotesApp</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/'
                ? 'bg-green-500 text-white'
                : 'text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
            >
              Home
            </Link>
            <Link
              to="/create"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/create'
                ? 'bg-orange-500 text-white'
                : 'text-gray-300 hover:bg-gray-600 hover:text-white'
                }`}
            >
              Create Note
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Nav
