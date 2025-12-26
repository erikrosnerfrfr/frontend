import { useState } from 'react'
import { useSelector } from 'react-redux';
import { RootState } from './main';
import './App.css'
import React from 'react';
import LandingPage from './components/landingPage';
import HomePage from './components/homePage';
import UserManagement from './components/userManagement';
import { useNavigate } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)
  const loggedIn = useSelector((state: RootState) => state.auth.userID);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (loggedIn) {
      navigate('/homePage');
    } else {
      navigate('/');
    }
  }, [loggedIn, navigate]);


  if (loggedIn) {
    return (
      <div>
      <HomePage/>
      </div>
      )
  }
  return (
    
    <LandingPage/>
  )
}


export default App
