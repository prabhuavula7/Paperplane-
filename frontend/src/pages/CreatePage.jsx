import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Type, FileText, Save, X, CheckCircle, Loader2, Lightbulb, Zap, ArrowLeft } from 'lucide-react'
import apiService from '../services/api'

const CreatePage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('Please fill in both title and content')
      return
    }

    setIsSubmitting(true)
    try {
      console.log('Creating note:', formData)
      const newNote = await apiService.createNote({
        title: formData.title.trim(),
        content: formData.content.trim()
      })
      
      console.log('Note created successfully:', newNote)
      setShowSuccess(true)
      setTimeout(() => {
        navigate('/')
      }, 1500)
    } catch (error) {
      console.error('Failed to create note:', error)
      alert(`Failed to create note: ${error.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => {
    if (formData.title || formData.content) {
      if (window.confirm('Are you sure you want to cancel? Your changes will be lost.')) {
        navigate('/')
      }
    } else {
      navigate('/')
    }
  }

  if (showSuccess) {
    return (
      <div className="text-center py-20">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-green-500/20 to-green-600/20 rounded-full flex items-center justify-center animate-float">
          <CheckCircle size={48} className="text-green-500" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">Message Sent Successfully!</h3>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Redirecting you back to your messages...
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-6 mb-12">
        <div className="relative inline-block">
          <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-4">
            Create New Message
          </h1>
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-600 dark:from-purple-500 dark:to-purple-600 rounded-lg blur opacity-25 animate-glow"></div>
        </div>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Send your thoughts soaring with elegance. Let your creativity flow in this beautiful, modern interface.
        </p>
      </div>

      {/* Form Container */}
      <div className="card-modern" style={{ animationDelay: '0.2s' }}>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Title Input */}
          <div className="space-y-4">
            <label className="flex items-center space-x-3 text-xl font-semibold text-gray-900 dark:text-white">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-lg flex items-center justify-center">
                <Type size={20} className="text-orange-500 dark:text-purple-400" />
              </div>
              <span>Title</span>
            </label>
            <div className="relative group">
              <input
                type="text"
                name="title"
                placeholder="Enter a compelling title for your note..."
                className="input-modern text-lg focus-ring"
                value={formData.title}
                onChange={handleChange}
                maxLength={100}
                required
                disabled={isSubmitting}
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 dark:text-gray-300">Keep it concise and descriptive</span>
              <span className={`font-medium ${formData.title.length > 80 ? 'text-red-500' : 'text-gray-600 dark:text-gray-300'}`}>
                {formData.title.length}/100
              </span>
            </div>
          </div>

          {/* Content Input */}
          <div className="space-y-4">
            <label className="flex items-center space-x-3 text-xl font-semibold text-gray-900 dark:text-white">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-lg flex items-center justify-center">
                <FileText size={20} className="text-orange-500 dark:text-purple-400" />
              </div>
              <span>Content</span>
            </label>
            <div className="relative group">
              <textarea
                name="content"
                placeholder="Write your note content here... Let your ideas flow naturally and organize them with structure."
                className="textarea-modern text-lg min-h-[400px] focus-ring"
                value={formData.content}
                onChange={handleChange}
                maxLength={5000}
                required
                disabled={isSubmitting}
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600 dark:text-gray-300">Express your thoughts freely</span>
              <span className={`font-medium ${formData.content.length > 4000 ? 'text-red-500' : 'text-gray-600 dark:text-gray-300'}`}>
                {formData.content.length}/5000
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-end pt-8 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={handleCancel}
              className="btn-outline-modern flex-1 sm:flex-none group"
              disabled={isSubmitting}
            >
              <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              <span>Cancel</span>
            </button>
            <button
              type="submit"
              className="btn-primary-modern flex-1 sm:flex-none group"
              disabled={!formData.title.trim() || !formData.content.trim() || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Save size={20} className="group-hover:scale-110 transition-transform duration-300" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Tips Section */}
      <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="glass dark:glass-dark p-8 rounded-3xl">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-lg flex items-center justify-center mr-3">
              <Lightbulb size={20} className="text-orange-500 dark:text-purple-400" />
            </div>
            Writing Tips & Best Practices
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3 group">
                <div className="w-6 h-6 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform duration-300">
                  <Zap size={12} className="text-orange-500 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Clear Titles</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Use descriptive titles that make it easy to find your notes later.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 group">
                <div className="w-6 h-6 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform duration-300">
                  <Zap size={12} className="text-orange-500 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Structure Content</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Use bullet points, headings, and paragraphs to organize your thoughts.</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3 group">
                <div className="w-6 h-6 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform duration-300">
                  <Zap size={12} className="text-orange-500 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Keywords</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Include relevant keywords for better searchability across your notes.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 group">
                <div className="w-6 h-6 bg-gradient-to-r from-orange-500/20 to-orange-600/20 dark:from-purple-500/20 dark:to-purple-600/20 rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform duration-300">
                  <Zap size={12} className="text-orange-500 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Review & Edit</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Take a moment to review and refine your content before saving.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="mt-8 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <button
          onClick={() => navigate('/')}
          className="btn-outline-modern group"
          disabled={isSubmitting}
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
          <span>Back to Notes</span>
        </button>
      </div>
    </div>
  )
}

export default CreatePage