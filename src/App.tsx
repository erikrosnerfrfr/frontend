import { useState } from 'react'
import { useSelector } from 'react-redux';
import { RootState } from './main';
import './App.css'
import React from 'react';
import LandingPage from './components/landingPage';
import HomePage from './components/homePage';
import UserManagement from './components/userManagementPage';
import { useNavigate, Route, Routes } from 'react-router-dom';

function App() {
  const loggedIn = useSelector((state: RootState) => state.auth.userID);
  const isAdmin = useSelector((state: RootState) => state.auth.userID == 'admin');


  if (loggedIn) {
    return (
      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          <Route 
            path="/userManagement"
            element={
              isAdmin ? <UserManagement /> : <HomePage />
            } 
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    );
  }
  return (
    <LandingPage/>
  )
}


export default App
