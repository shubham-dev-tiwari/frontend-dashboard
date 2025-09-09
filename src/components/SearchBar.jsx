import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchQuery } from '../store/categoriesSlice'

export default function SearchBar() {
  const dispatch = useDispatch()
  const q = useSelector(s => s.dashboard.searchQuery)

  return (
    <div className="p-3">
      <input
        value={q}
        onChange={e => dispatch(setSearchQuery(e.target.value))}
        placeholder="Search widgets by title or text..."
        className="w-full md:w-1/2 px-3 py-2 border rounded shadow-sm"
      />
    </div>
  )
}