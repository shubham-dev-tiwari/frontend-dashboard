import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addWidget } from '../store/categoriesSlice'

export default function AddWidgetModal({ categoryId }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  function submit(e) {
    e.preventDefault()
    if (!title.trim()) return
    dispatch(addWidget(categoryId, title.trim(), text.trim()))
    setTitle('')
    setText('')
    setOpen(false)
  }

  return (
    <div>
      <button onClick={() => setOpen(true)} className="text-xs px-2 py-1 bg-indigo-600 text-white rounded">+ Add Widget</button>
      {open && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <form onSubmit={submit} className="relative bg-white rounded p-5 w-full max-w-md shadow-lg">
            <h3 className="font-bold mb-2">Add widget to category</h3>
            <label className="block text-sm">Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)} className="w-full border p-2 rounded mb-3" required />
            <label className="block text-sm">Text</label>
            <textarea value={text} onChange={e => setText(e.target.value)} className="w-full border p-2 rounded mb-3" rows={4} />
            <div className="flex justify-end gap-2">
              <button type="button" className="px-3 py-1 border rounded" onClick={() => setOpen(false)}>Cancel</button>
              <button type="submit" className="px-3 py-1 bg-indigo-600 text-white rounded">Add</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}