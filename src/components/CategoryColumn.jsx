import React from 'react'
import WidgetCard from './WidgetCard'
import AddWidgetModal from './AddWidgetModal'

export default function CategoryColumn({ category, filteredWidgets }) {
  const widgetsToRender = filteredWidgets ?? category.widgets
  return (
    <div className="bg-slate-100/60 rounded p-3 flex flex-col gap-3 min-w-[260px]">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{category.name} <span className="text-xs text-slate-500">({category.widgets.length})</span></h3>
        <AddWidgetModal categoryId={category.id} />
      </div>
      <div className="flex flex-col gap-3">
        {widgetsToRender.length === 0 ? (
          <div className="text-sm text-slate-500">No widgets in this category.</div>
        ) : (
          widgetsToRender.map(w => <WidgetCard key={w.id} widget={w} categoryId={category.id} />)
        )}
      </div>
    </div>
  )
}