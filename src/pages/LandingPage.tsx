// import React from 'react'
// import LoginDialog from '../components/loginDialog.tsx'
// import { useSelector } from 'react-redux'
// import { RootState } from '../store/configureStore.tsx'

// const LandingPage: React.FC = () => {
//   const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
  
//   if (isAuthenticated) {
//     window.location.href = '/home'
//     return null
//   }
  
//   return (
//     <div className="landing-page">
//       <h1>Landing Page</h1>
//       <p>Hier ist die Landing Page.</p>
      
//       <div>
//         <LoginDialog />
//       </div>
//     </div>
//   )
// }

// export default LandingPage