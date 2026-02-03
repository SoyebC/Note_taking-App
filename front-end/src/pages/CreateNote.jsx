import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { NoteContext } from '../context/NoteContext'

function CreateNote() {
  const { createNotes, updateNotes, getNotes } = useContext(NoteContext)
  const navigate = useNavigate()
  const location = useLocation()
  const editNote = location.state?.note

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title || '')
      setContent(editNote.content || '')
    }
  }, [editNote])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return // Prevent double submission

    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content')
      return
    }

    const noteData = {
      title: title.trim(),
      content: content.trim()
    }

    setIsSubmitting(true)

    try {
      console.log('Submitting note:', noteData)

      if (editNote) {
        console.log('Updating note with ID:', editNote._id)
        await updateNotes(editNote._id, noteData)
        // Refresh after update
        await getNotes()
      } else {
        console.log('Creating new note')
        // createnotes already calls getnotes() internally
        await createNotes(noteData)
        console.log('Note created successfully')
      }

      // Navigate to home - notes are already refreshed
      navigate('/')
    } catch (error) {
      console.error('Error saving note:', error)
      console.error('Error response:', error.response)
      console.error('Error details:', error.response?.data)

      const errorMessage = error.response?.data?.message ||
        error.response?.data?.data ||
        error.message ||
        'Failed to save note. Please try again.'
      alert(`Error: ${errorMessage}`)
      setIsSubmitting(false) // Allow retry on error
    }
  }

  return (
    <div className="min-h-screen bg-gray-500 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-gray-600 rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            {editNote ? 'Edit Note' : 'Create Note'}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label htmlFor="title" className="block text-sm font-medium text-white mb-2">
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter note title"
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="content" className="block text-sm font-medium text-white mb-2">
                Content
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={10}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                placeholder="Enter note content"
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateNote
