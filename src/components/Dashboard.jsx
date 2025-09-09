import React from 'react'
import { useSelector } from 'react-redux'
import CategoryColumn from './CategoryColumn'

export default function Dashboard() {
  const categories = useSelector(s => s.dashboard.categories)
  const q = useSelector(s => s.dashboard.searchQuery).trim().toLowerCase()
  const categoriesToRender = categories.map(cat => {
    if (!q) return { ...cat, filtered: null }
    const filtered = cat.widgets.filter(w =>
      w.title.toLowerCase().includes(q) || (w.text || '').toLowerCase().includes(q)
    )
    return { ...cat, filtered }
  })
  return (
    <div className="p-4">
      <div className="flex gap-4 overflow-x-auto pb-4">
        {categoriesToRender.map(cat => (
          <div key={cat.id} className="w-full max-w-sm">
            <CategoryColumn category={cat} filteredWidgets={cat.filtered} />
          </div>
        ))}
      </div>
    </div>
  )
}