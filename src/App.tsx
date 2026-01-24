import { useState } from 'react'
import { useSelector } from 'react-redux';
import { RootState } from './main';
import './App.css'
import React from 'react';
import LandingPage from './components/landingPage';
import HomePage from './components/homePage';
import UserManagement from './components/users/userManagementPage';
import DegreeCourseManagement from './components/degreeCourses/degreeCourseManagementPage';
import DegreeCourseApplicationManagement from './components/degreeCourseApplications/degreeCourseApplicationManagementPage';
import { useNavigate, Route, Routes } from 'react-router-dom';
import AppNavbar from './components/simpleNav';
import NavBar from './components/navBar';

import NavDialog from './abnahme/abnahme';

function App() {
  const loggedIn = useSelector((state: RootState) => state.auth.userID);
  const isAdmin = useSelector((state: RootState) => state.auth.isAdministrator);


  if (loggedIn) {
    return (
      <div>
        <NavBar></NavBar>
        <div className="main-content-wrapper"> {/*Idee main-content-wrapper von Google Gemini!*/}
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          <Route 
            path="/userManagement"
            element={
              isAdmin ? <UserManagement /> : <HomePage />
            } 
          />

          <Route 
            path="/degreeCourseManagement"
            element={ <DegreeCourseManagement/>}
          />

          <Route 
            path="/degreeCourseApplicationManagement"
            element={ <DegreeCourseApplicationManagement/>}
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
        </div>
      </div>
    );
  }
  return (
    <LandingPage/>
  )
}


export default App
