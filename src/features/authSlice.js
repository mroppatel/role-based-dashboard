import { createSlice } from '@reduxjs/toolkit'

const tokenFromStorage = localStorage.getItem('token') || null
const userFromStorage = JSON.parse(localStorage.getItem('user') || 'null')

const initialState = {
  token: tokenFromStorage,
  user: userFromStorage,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token
      state.user = action.payload.user
      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('user', JSON.stringify(action.payload.user))
    },
    logout: (state) => {
      state.token = null
      state.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
  }
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
