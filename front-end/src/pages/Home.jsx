import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { NoteContext } from "../context/NoteContext"
import NoteCard from '../components/NoteCard'

function Home() {
  const { notes, loading, deleteNotes, getNotes } = useContext(NoteContext)
  const navigate = useNavigate()

  // Refresh notes when component mounts
  useEffect(() => {
    getNotes()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Debug: log notes whenever they change
  useEffect(() => {
    console.log("Notes in Home component:", notes)
    console.log("Notes length:", notes?.length)
  }, [notes])

  const handleEdit = (note) => {
    // Navigate to create page with note data for editing
    navigate('/create', { state: { note } })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await deleteNotes(id)
    }
  }

  return (
    <div className="min-h-screen bg-gray-500">
      {/* Notes list section */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Loading notes...</p>
          </div>
        ) : notes && notes.length > 0 ? (
          <div className="space-y-4 w-full">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                title={note.title}
                content={note.content}
                onEdit={() => handleEdit(note)}
                onDelete={() => handleDelete(note._id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No notes yet. Create your first note!</p>
            <button
              onClick={() => navigate('/create')}
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors font-medium"
            >
              Create Note
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home

