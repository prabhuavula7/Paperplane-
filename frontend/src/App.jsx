import React, { useState } from 'react'
import { Route, Routes, Link } from 'react-router-dom'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import NoteDetailPage from './pages/NoteDetailPage'
import { Sun, Moon, Menu, X, Plus, Home, Send } from 'lucide-react'
import './index.css'

const AppContent = () => {
  const { isDark, toggleTheme } = useTheme()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMenuToggle = () => {
    const newState = !isMobileMenuOpen
    setIsMobileMenuOpen(newState)
  }

  const handleThemeToggle = () => {
    toggleTheme()
  }

  return (
    <div className={`min-h-screen bg-gradient-radial transition-all duration-1000 ${
      isDark ? 'dark' : ''
    }`}>
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-conic rounded-full opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-conic rounded-full opacity-20 animate-float" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-conic rounded-full opacity-10 animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="nav-glass sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => {
                  handleMenuToggle()
                }}
                className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 dark:from-purple-500 dark:to-purple-600 rounded-xl flex items-center justify-center shadow-lg animate-glow">
                  <Send className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-gradient">PaperPlane</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link 
                to="/" 
                className="flex items-center space-x-2 px-4 py-2 rounded-xl hover:bg-white/10 transition-all duration-300 group"
              >
                <Home size={20} className="text-orange-500 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-gray-700 dark:text-gray-200">Home</span>
              </Link>
              <Link 
                to="/create" 
                className="flex items-center space-x-2 px-4 py-2 rounded-xl hover:bg-white/10 transition-all duration-300 group"
              >
                <Plus size={20} className="text-orange-500 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-gray-700 dark:text-gray-200">Create</span>
              </Link>
            </div>

            {/* Theme Toggle & Create Button */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => {
                  handleThemeToggle()
                }}
                className="p-3 rounded-xl hover:bg-white/10 transition-all duration-300 group"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun size={20} className="text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
                ) : (
                  <Moon size={20} className="text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                )}
              </button>
              
              <Link 
                to="/create" 
                className="btn-primary-modern btn-nowrap btn-flex hidden sm:flex"
              >
                <Plus size={20} />
                <span>New Message</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden glass dark:glass-dark border-b border-white/20 animate-fade-in-down">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-2">
              <Link 
                to="/" 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Home size={20} className="text-orange-500 dark:text-purple-400" />
                <span className="font-medium text-gray-700 dark:text-gray-200">Home</span>
              </Link>
              <Link 
                to="/create" 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Plus size={20} className="text-orange-500 dark:text-purple-400" />
                <span className="font-medium text-gray-700 dark:text-gray-200">Create Message</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/note/:id" element={<NoteDetailPage />} />
        </Routes>
      </main>

      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-40 lg:hidden">
        <Link 
          to="/create" 
          className="w-14 h-14 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center shadow-glow-strong-light dark:shadow-glow-strong-dark hover:scale-110 transition-all duration-300 animate-bounce-in"
        >
          <Plus size={24} className="text-white" />
        </Link>
      </div>
    </div>
  )
}

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App