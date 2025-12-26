// import React from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { RootState } from '../store/configureStore'
// import { clearToken } from '../slices/authSlice'

// const HomePage: React.FC = () => {
//   const dispatch = useDispatch()
//   const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
  
//   if (!isAuthenticated) {
//     window.location.href = '/'
//     return null
//   }
  
//   const handleLogout = () => {
//     dispatch(clearToken())
//     window.location.href = '/'
//   }
  
//   return (
//     <div className="home-page">
//       <h1>Startseite</h1>
//       <p>Dies ist die private Seite für eingeloggte Benutzer.</p>
      
//       <button onClick={handleLogout} className="logout-button">
//         Logout
//       </button>
//     </div>
//   )
// }

// export default HomePage