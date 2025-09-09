import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeWidgetFromCategory } from '../store/categoriesSlice'

export default function CategoryManager() {
  const categories = useSelector(s => s.dashboard.categories)
  const dispatch = useDispatch()
  return (
    <div className="p-3 border rounded bg-white shadow-sm">
      <h4 className="font-bold mb-2">Category Manager</h4>
      <p className="text-sm text-slate-600 mb-3">Uncheck a widget to remove it from that category.</p>
      <div className="space-y-4">
        {categories.map(cat => (
          <div key={cat.id}>
            <div className="font-semibold">{cat.name}</div>
            {cat.widgets.length === 0 ? (
              <div className="text-sm text-slate-500 ml-2">No widgets</div>
            ) : (
              <div className="ml-2 mt-2 space-y-1">
                {cat.widgets.map(w => (
                  <label key={w.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={true} onChange={() => dispatch(removeWidgetFromCategory({ categoryId: cat.id, widgetId: w.id }))} />
                    <span>{w.title}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}