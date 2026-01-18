import { createAction, createReducer } from "@reduxjs/toolkit"

const initialState = {
  themeMode: 'light' as ThemeMode,
}

export const changeThemeModeAC = createAction<ThemeMode>('CHANGE_THEME_MODE')
 
export const appReducer = createReducer(initialState, builder => {
  builder
      .addCase(changeThemeModeAC, (state, action) => {
       state.themeMode = action.payload
      })
})
 
export type ThemeMode = 'dark' | 'light'