import React from 'react'
import Dashboard from './components/Dashboard'
import SearchBar from './components/SearchBar'
import CategoryManager from './components/CategoryManager'

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">FD</div>
            <div>
              <h1 className="text-lg font-bold">Frontend Trainee Dashboard</h1>
              <div className="text-sm text-slate-500">Dynamic categories & widgets (Redux Toolkit)</div>
            </div>
          </div>
          <div className="text-sm text-slate-600">Prototype</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4">
        <SearchBar />
        <div className="grid md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <Dashboard />
          </div>
          <aside className="space-y-4">
            <CategoryManager />
            <div className="p-3 border rounded bg-white shadow-sm">
              <h4 className="font-bold mb-2">How to use</h4>
              <ol className="text-sm list-decimal ml-5 space-y-1">
                <li>Click <span className="px-1 rounded bg-indigo-600 text-white text-xs">+ Add Widget</span> to add.</li>
                <li>Remove a widget using ✖ on the card.</li>
                <li>Or go to Category Manager and uncheck to remove a widget from that category.</li>
                <li>Search widgets using the search box.</li>
              </ol>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}