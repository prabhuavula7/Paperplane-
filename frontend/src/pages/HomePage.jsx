import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Search, X, BookOpen, Loader2, Sparkles, Lightbulb, Rocket, AlertCircle, Calendar, Eye } from 'lucide-react'
import apiService from '../services/api'

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [connectionStatus, setConnectionStatus] = useState('checking')
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  // Check backend connection and fetch notes once
  useEffect(() => {
    const initializePage = async () => {
      try {
        // Check connection first
        const response = await fetch('http://localhost:4000/api/notes')
        if (response.ok) {
          setConnectionStatus('connected')
          // Fetch notes immediately after connection is confirmed
          await fetchNotes()
        } else {
          setConnectionStatus('error')
        }
      } catch (err) {
        setConnectionStatus('disconnected')
        console.error('Backend connection failed:', err)
      }
    }
    
    initializePage()
  }, []) // Only run once on mount

  const fetchNotes = async () => {
    if (loading) return // Prevent multiple simultaneous requests
    
    setLoading(true)
    setError(null)
    try {
      const data = await apiService.getAllNotes()
      setNotes(data)
    } catch (err) {
      console.error('Failed to fetch notes:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleClearSearch = () => {
    setSearchTerm('')
  }

  const handleErrorRetry = () => {
    setError(null)
    console.log('Retrying to fetch notes...')
    fetchNotes()
  }

  const handleRefreshPage = () => {
    console.log('Refreshing page...')
    window.location.reload()
  }

  const handleRetryConnection = () => {
    setConnectionStatus('checking')
    // Re-run the connection check
    const checkConnection = async () => {
      try {
        const response = await fetch('http://localhost:4000/api/notes')
        if (response.ok) {
          setConnectionStatus('connected')
        } else {
          setConnectionStatus('error')
        }
      } catch (err) {
        setConnectionStatus('disconnected')
        console.error('Backend connection failed:', err)
      }
    }
    
    checkConnection()
  }

  const handleRefreshNotes = () => {
    console.log('Manually refreshing notes...')
    fetchNotes()
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
  }

  // Remove all toast-related useEffects
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getNoteIcon = (index) => {
    const icons = [Sparkles, Lightbulb, Rocket, BookOpen, Lightbulb, Rocket]
    return icons[index % icons.length]
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-full flex items-center justify-center animate-float">
          <AlertCircle size={48} className="text-red-500" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Error Loading Notes</h3>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-md mx-auto mb-8">
          {error}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={handleErrorRetry}
            className="btn-primary-modern group"
          >
            <span>Try Again</span>
          </button>
          <button 
            onClick={handleRefreshPage}
            className="btn-outline-modern group"
          >
            <span>Refresh Page</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="relative inline-block">
          <h1 className="text-6xl md:text-7xl font-bold text-gradient mb-4">
            Your PaperPlanes
          </h1>
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-600 dark:from-purple-500 dark:to-purple-600 rounded-lg blur opacity-25 animate-glow"></div>
        </div>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Send your thoughts soaring with elegance and style. Create, manage, and discover your ideas in a beautiful, modern interface.
        </p>
        
        {/* Stats */}
        <div className="flex justify-center items-center space-x-8 mt-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500 dark:text-purple-400">
              {loading ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : notes.length}
            </div>
            <div className="text-gray-600 dark:text-gray-300">Total Messages</div>
          </div>
          <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
          <div className="text-center">
            <button
              onClick={handleRetryConnection}
              className={`text-sm font-medium px-3 py-1 rounded-full transition-all duration-300 hover:scale-105 ${
                connectionStatus === 'connected' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  : connectionStatus === 'checking'
                  ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
              }`}
            >
              {connectionStatus === 'connected' ? '🟢 Connected' : 
               connectionStatus === 'checking' ? '🟡 Checking...' : '🔴 Disconnected'}
            </button>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Backend</div>
          </div>
          <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
          <div className="text-center">
            <button
              onClick={handleRefreshNotes}
              className="text-sm font-medium px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 transition-all duration-300 hover:scale-105"
              disabled={loading}
            >
              {loading ? '⏳' : '🔄'} Refresh
            </button>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Messages</div>
          </div>
          {searchTerm && (
            <>
              <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 dark:text-purple-400">{filteredNotes.length}</div>
                <div className="text-gray-600 dark:text-gray-300">Search Results</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Search and Create Section */}
      <div className="flex justify-center" style={{ animationDelay: '0.2s' }}>
        {/* Search Bar */}
        <div className="relative w-full max-w-lg group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={20} className={`transition-colors duration-300 ${
              searchTerm 
                ? 'text-orange-500 dark:text-purple-400' 
                : 'text-gray-500 group-focus-within:text-orange-500 dark:group-focus-within:text-orange-400'
            }`} />
          </div>
          <input
            type="text"
            placeholder="Search your messages..."
            className="input-modern pl-12 w-full focus-ring text-center sm:text-left text-base sm:text-lg"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {searchTerm && (
            <button
              onClick={handleClearSearch}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300"
            >
              <X size={20} />
            </button>
          )}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-200 to-orange-300 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-20">
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-full flex items-center justify-center animate-float">
            <Loader2 size={48} className="text-orange-500 dark:text-purple-400 animate-spin" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 animate-pulse-slow">
            Loading your messages...
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Please wait while we fetch your messages from the server.
          </p>
        </div>
      )}

      {/* Notes Grid */}
      {!loading && filteredNotes.length === 0 && notes.length > 0 ? (
        <div className="text-center py-20" style={{ animationDelay: '0.6s' }}>
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-full flex items-center justify-center animate-float">
            <Search size={48} className="text-orange-500 dark:text-purple-400" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            {searchTerm ? 'No messages found' : 'No messages available'}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-md mx-auto">
            {searchTerm 
              ? `No messages match "${searchTerm}". Try adjusting your search terms.`
              : 'Create your first message to get started.'
            }
          </p>
        </div>
      ) : !loading && (
        <>
          {searchTerm && (
            <div className="text-center mb-8" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Search Results for "{searchTerm}"
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Found {filteredNotes.length} message{filteredNotes.length !== 1 ? 's' : ''}
              </p>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8" style={{ animationDelay: '0.6s' }}>
            {filteredNotes.map((note, index) => {
              const IconComponent = getNoteIcon(index)
              return (
                <div 
                  key={note._id} 
                  className="card-modern group cursor-pointer"
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                  onClick={() => navigate(`/note/${note._id}`)}
                >
                  {/* Note Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent size={20} className="text-orange-500 dark:text-purple-400" />
                      </div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-purple-400 transition-colors duration-300 line-clamp-2">
                        {note.title}
                      </h2>
                    </div>
                  </div>
                  
                  {/* Note Content */}
                  <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-4 leading-relaxed">
                    {note.content}
                  </p>
                  
                  {/* Note Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                      <Calendar size={16} />
                      <span className="font-medium">{formatDate(note.createdAt)}</span>
                    </div>
                    
                    <Link 
                      to={`/note/${note._id}`} 
                      className="btn-outline-modern btn-sm group"
                    >
                      <Eye size={16} className="group-hover:scale-110 transition-transform duration-300" />
                      <span>View</span>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      {/* Empty State */}
      {!loading && notes.length === 0 && (
        <div className="text-center py-20" style={{ animationDelay: '0.6s' }}>
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-full flex items-center justify-center animate-float">
            <BookOpen size={48} className="text-orange-500 dark:text-purple-400" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">No messages yet</h3>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-md mx-auto mb-8">
            Start your journey by creating your first message. Send your thoughts soaring with elegance and style.
          </p>
          
          {/* Help Section */}
          <div className="glass dark:glass-dark p-6 rounded-2xl max-w-2xl mx-auto mb-8">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">🚀 How to Test CRUD Operations:</h4>
            <div className="text-left space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span><strong>Create:</strong> Click "New Note" button to add a note</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span><strong>Read:</strong> Notes automatically load from backend</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                <span><strong>Update:</strong> Click on any note to edit it</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                <span><strong>Delete:</strong> Use delete button in note details</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage