import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit, Save, X, Trash2, Calendar, Clock, Eye, FileText, Sparkles, Loader2, AlertCircle } from 'lucide-react'
import apiService from '../services/api'

const NoteDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({ title: '', content: '' })
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  // Fetch note data
  useEffect(() => {
    let isMounted = true;
    
    const fetchNote = async () => {
      try {
        setLoading(true)
        setError(null)
        console.log('Fetching note:', id)
        const noteData = await apiService.getNoteById(id)
        
        // Only update state if component is still mounted
        if (isMounted) {
          console.log('Note fetched successfully:', noteData)
          setNote(noteData)
          setEditData({ title: noteData.title, content: noteData.content })
        }
      } catch (err) {
        console.error('Failed to fetch note:', err)
        if (isMounted) {
          setError(err.message)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    if (id) {
      fetchNote()
    }

    // Cleanup function to prevent state updates on unmounted component
    return () => {
      isMounted = false;
    };
  }, [id])

  const handleEdit = () => {
    setIsEditing(true)
    setEditData({ title: note.title, content: note.content })
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditData({ title: note.title, content: note.content })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setEditData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async () => {
    if (!editData.title.trim() || !editData.content.trim()) {
      alert('Please fill in both title and content')
      return
    }

    setIsSubmitting(true)
    try {
      console.log('Updating note:', id, editData)
      const updatedNote = await apiService.updateNote(id, {
        title: editData.title.trim(),
        content: editData.content.trim()
      })
      console.log('Note updated successfully:', updatedNote)
      setNote(updatedNote)
      setEditData({ title: updatedNote.title, content: updatedNote.content })
      setIsEditing(false)
      alert('Note updated successfully!')
    } catch (error) {
      console.error('Failed to update note:', error)
      alert(`Failed to update note: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note? This action cannot be undone.')) {
      setIsDeleting(true)
      try {
        console.log('Deleting note:', id)
        await apiService.deleteNote(id)
        console.log('Note deleted successfully')
        alert('Note deleted successfully!')
        navigate('/')
      } catch (error) {
        console.error('Failed to delete note:', error)
        alert(`Failed to delete note: ${error.message}`)
        setIsDeleting(false)
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full flex items-center justify-center animate-float">
          <Loader2 size={48} className="text-primary animate-spin" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Loading message...</h3>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Please wait while we fetch your message from the server.
        </p>
        <div className="mt-6">
          <button 
            onClick={() => navigate('/')}
            className="btn-outline-modern"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Messages
          </button>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-full flex items-center justify-center">
          <AlertCircle size={48} className="text-red-500" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Error Loading Message</h3>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-md mx-auto mb-8">
          {error}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary-modern"
          >
            <Loader2 size={16} className="mr-2 animate-spin" />
            Retry
          </button>
          <button 
            onClick={() => navigate('/')}
            className="btn-outline-modern"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Messages
          </button>
        </div>
      </div>
    )
  }

  if (!note) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-gray-500/20 to-gray-600/20 rounded-full flex items-center justify-center">
          <AlertCircle size={48} className="text-gray-500" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Message Not Found</h3>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-md mx-auto mb-8">
          The message you're looking for doesn't exist or has been deleted.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary-modern"
          >
            <Loader2 size={16} className="mr-2 animate-spin" />
            Retry
          </button>
          <button 
            onClick={() => navigate('/')}
            className="btn-outline-modern"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Messages
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-6 animate-fade-in-up">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-4 animate-bounce-in">
            Message Details
          </h1>
          <p className="text-xl text-text-secondary">View and manage your message with elegance</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/')}
            className="btn-outline-modern group"
            disabled={isSubmitting || isDeleting}
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Back</span>
          </button>
          {!isEditing && (
            <button
              onClick={handleEdit}
              className="btn-primary-modern group"
              disabled={isSubmitting || isDeleting}
            >
              <Edit size={20} className="group-hover:scale-110 transition-transform duration-300" />
              <span>Edit</span>
            </button>
          )}
        </div>
      </div>

      {/* Note Content */}
      <div className="card-modern animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        {isEditing ? (
          // Edit Mode
          <div className="space-y-8">
            {/* Title Input */}
            <div className="space-y-4">
              <label className="flex items-center space-x-3 text-xl font-semibold text-text">
                <div className="w-8 h-8 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                  <FileText size={20} className="text-primary" />
                </div>
                <span>Title</span>
              </label>
              <div className="relative group">
                <input
                  type="text"
                  name="title"
                  placeholder="Enter note title..."
                  className="input-modern text-lg focus-ring"
                  value={editData.title}
                  onChange={handleChange}
                  maxLength={100}
                  required
                  disabled={isSubmitting}
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-text-secondary">Keep it concise and descriptive</span>
                <span className={`font-medium ${editData.title.length > 80 ? 'text-red-500' : 'text-text-secondary'}`}>
                  {editData.title.length}/100
                </span>
              </div>
            </div>

            {/* Content Input */}
            <div className="space-y-4">
              <label className="flex items-center space-x-3 text-xl font-semibold text-text">
                <div className="w-8 h-8 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                  <FileText size={20} className="text-primary" />
                </div>
                <span>Content</span>
              </label>
              <div className="relative group">
                <textarea
                  name="content"
                  placeholder="Write your note content here..."
                  className="textarea-modern text-lg min-h-[400px] focus-ring"
                  value={editData.content}
                  onChange={handleChange}
                  maxLength={5000}
                  required
                  disabled={isSubmitting}
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-text-secondary">Express your thoughts freely</span>
                <span className={`font-medium ${editData.content.length > 4000 ? 'text-red-500' : 'text-text-secondary'}`}>
                  {editData.content.length}/5000
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-end pt-8 border-t border-border/50">
              <button
                onClick={handleCancelEdit}
                className="btn-outline-modern flex-1 sm:flex-none group"
                disabled={isSubmitting}
              >
                <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                <span>Cancel</span>
              </button>
              <button
                onClick={handleSave}
                className="btn-primary-modern flex-1 sm:flex-none group"
                disabled={!editData.title.trim() || !editData.content.trim() || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          // View Mode
          <div className="space-y-8">
            {/* Note Header */}
            <div className="border-b border-border/50 pb-6">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                  <Sparkles size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="text-4xl font-bold text-text mb-4">{note.title}</h2>
                  <div className="flex flex-wrap gap-4 text-sm text-text-secondary">
                    <div className="flex items-center space-x-2">
                      <Calendar size={16} className="text-primary" />
                      <span className="font-medium">Created: {formatDate(note.createdAt)}</span>
                    </div>
                    {note.updatedAt !== note.createdAt && (
                      <div className="flex items-center space-x-2">
                        <Clock size={16} className="text-secondary" />
                        <span className="font-medium">Updated: {formatDate(note.updatedAt)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Note Content */}
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-wrap text-text leading-relaxed text-lg">
                {note.content}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-end pt-8 border-t border-border/50">
              <button
                onClick={handleDelete}
                className="btn-outline-modern flex-1 sm:flex-none group border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    <span>Delete Note</span>
                  </>
                )}
              </button>
              <button
                onClick={handleEdit}
                className="btn-primary-modern flex-1 sm:flex-none group"
                disabled={isSubmitting || isDeleting}
              >
                <Edit size={20} className="group-hover:scale-110 transition-transform duration-300" />
                <span>Edit Note</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="glass dark:glass-dark p-8 rounded-3xl">
          <h3 className="text-2xl font-semibold text-text mb-6 flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mr-3">
              <Eye size={20} className="text-primary" />
            </div>
            Quick Actions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/')}
              className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 transition-all duration-300 group text-left"
              disabled={isSubmitting || isDeleting}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                <ArrowLeft size={20} className="text-primary" />
              </div>
              <h4 className="font-semibold text-text mb-1">Back to Messages</h4>
              <p className="text-text-secondary text-sm">Return to your messages overview</p>
            </button>
            
            <button
              onClick={handleEdit}
              className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 transition-all duration-300 group text-left"
              disabled={isSubmitting || isDeleting}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                <Edit size={20} className="text-primary" />
              </div>
              <h4 className="font-semibold text-text mb-1">Edit Message</h4>
              <p className="text-text-secondary text-sm">Modify this message's content</p>
            </button>
            
            <button
              onClick={() => navigate('/create')}
              className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 transition-all duration-300 group text-left"
              disabled={isSubmitting || isDeleting}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                <FileText size={20} className="text-primary" />
              </div>
              <h4 className="font-semibold text-text mb-1">Create New</h4>
              <p className="text-text-secondary text-sm">Start a fresh message</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage