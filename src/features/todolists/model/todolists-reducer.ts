
import type {FilterValues, Todolist} from '@/app/App'
import { createAction, createReducer } from '@reduxjs/toolkit'

const initialState: Todolist[] = []

export const deleteTodolistAC = createAction<{id: string}>('delete_todolist')
export const createTodolistAC = createAction<{title: string, id: string}>('create_todolist')
export const changeTodolistTitleAC = createAction<{id: string, title: string}>('change_todolist_title')
export const changeTodolistFilterAC  = createAction<{id: string, filter: FilterValues}>('change_todolist_filter')


export const todolistsReducer = createReducer(initialState, (builder) => {
  builder
  .addCase(deleteTodolistAC, ((state, action) => {
    const index = state.findIndex(t=> t.id === action.payload.id)
    if(index !== -1) {
      state.splice(index, 1)
    }
  }))
  .addCase(createTodolistAC, ((state, action) => {
     const newTodolist: Todolist = {id: action.payload.id, title: action.payload.title, filter: 'all' as const}
     state.push(newTodolist)
  }))
  .addCase(changeTodolistTitleAC, ((state, action) => {
      const index = state.findIndex(t => t.id === action.payload.id)
      if(index !== -1) {
        state[index].title = action.payload.title
      }
  }))
  .addCase(changeTodolistFilterAC, ((state, action) => {
      const index = state.findIndex(t => t.id === action.payload.id)
      if(index !== -1) {
        state[index].filter = action.payload.filter
      }
  }))
  
})

