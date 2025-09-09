import React from 'react'
import { useDispatch } from 'react-redux'
import { removeWidget } from '../store/categoriesSlice'

export default function WidgetCard({ widget, categoryId }) {
  const dispatch = useDispatch()
  return (
    <div className="bg-white rounded-lg shadow p-3 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <h4 className="font-semibold">{widget.title}</h4>
        <button
          onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}
          title="Remove widget"
          className="text-slate-400 hover:text-red-500"
        >✖</button>
      </div>
      <p className="text-sm text-slate-600">{widget.text}</p>
    </div>
  )
}