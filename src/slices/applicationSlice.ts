import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ApplicationState {
  showLoginDialog: boolean
  loginPending: boolean
  userID: string | null
  token: string | null
  isAdministrator: boolean
}

const initialState: ApplicationState = {
  showLoginDialog: false,
  loginPending: false,
  userID: null,
  token: null,
  isAdministrator: false
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Dialog anzeigen/verstecken
    showLoginDialog(state) {
      state.showLoginDialog = true
    },
    hideLoginDialog(state) {
      state.showLoginDialog = false
    },
    
    // Login-Prozess
    loginStart(state, action: PayloadAction<{userID: string, password: string}>) {
      state.loginPending = true
    },
    loginSuccess(state, action: PayloadAction<{userID: string, token: string, isAdministrator: boolean}>) {
      state.loginPending = false
      state.userID = action.payload.userID
      state.token = action.payload.token
      state.isAdministrator = action.payload.isAdministrator
      state.showLoginDialog = false
    },
    loginFailure(state) {
      state.loginPending = false
    },
    
    // Logout
    logout(state) {
      state.userID = null
      state.token = null
      state.isAdministrator = false
    }
  }
})

// Exportiere die Actions
export const {
  showLoginDialog,
  hideLoginDialog,
  loginStart,
  loginSuccess,
  loginFailure,
  logout
} = authSlice.actions

// Exportiere den Reducer
export default authSlice.reducer