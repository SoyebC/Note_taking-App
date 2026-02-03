import React from 'react'

function NoteCard({ title, content, onEdit, onDelete }) {
  return (
    <div className="bg-gray-700 rounded-lg shadow-md p-4 mb-4 border border-gray-200 hover:shadow-lg transition-shadow max-w-2xl mx-auto">
      <div className="mb-3">
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-white whitespace-pre-wrap wrap-break-words text-sm">{content}</p>
      </div>
      <div className="flex gap-3 pt-3 border-t border-gray-100">
        <button
          type="button"
          onClick={onEdit}
          className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors font-medium cursor-pointer"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="flex-1 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors font-medium cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default NoteCard

