import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  showLoginDialog: boolean
  loginPending: boolean
  userID: string | null
  token: string | null
}

const initialState: AuthState = { //TODO isAdministrator hinzufügen
  showLoginDialog: false,
  loginPending: false,
  userID: null,
  token: null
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
    loginSuccess(state, action: PayloadAction<{userID: string, token: string}>) {
      state.loginPending = false
      state.userID = action.payload.userID
      state.token = action.payload.token
      state.showLoginDialog = false
    },
    loginFailure(state) {
      state.loginPending = false
    },
    
    // Logout
    logout(state) {
      state.userID = null
      state.token = null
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