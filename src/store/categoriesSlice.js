import { createSlice, nanoid } from '@reduxjs/toolkit'
import initialData from '../data/initialData'

const slice = createSlice({
  name: 'dashboard',
  initialState: {
    categories: initialData.categories,
    searchQuery: ''
  },
  reducers: {
    addWidget: {
      reducer(state, action) {
        const { categoryId, widget } = action.payload
        const cat = state.categories.find(c => c.id === categoryId)
        if (cat) cat.widgets.push(widget)
      },
      prepare(categoryId, title, text) {
        return {
          payload: {
            categoryId,
            widget: { id: nanoid(), title, text }
          }
        }
      }
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (cat) cat.widgets = cat.widgets.filter(w => w.id !== widgetId)
    },
    addCategory(state, action) {
      const { id, name } = action.payload
      state.categories.push({ id, name, widgets: [] })
    },
    removeWidgetFromCategory(state, action) {
      const { categoryId, widgetId } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (cat) cat.widgets = cat.widgets.filter(w => w.id !== widgetId)
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload
    }
  }
})

export const { addWidget, removeWidget, addCategory, removeWidgetFromCategory, setSearchQuery } = slice.actions
export default slice.reducer