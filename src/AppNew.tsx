// import React from 'react'
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import LandingPage from './pages/LandingPage'
// import HomePage from './pages/homePage'
// import { useSelector } from 'react-redux'
// import { RootState } from './store/configureStore'

// function App() {
//   const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
  
//   return (
//     <Router>
//       <div className="App">
//         <Routes>
//           <Route path="/" element={<LandingPage />} />
//           <Route 
//             path="/home" 
//             element={
//               isAuthenticated ? <HomePage /> : <Navigate to="/" replace />
//             } 
//           />
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       </div>
//     </Router>
//   )
// }

// export default App