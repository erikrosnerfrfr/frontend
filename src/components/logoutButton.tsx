import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import LoginDialog from './loginDialog';
import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import { useState } from 'react'
import { logout } from '../slices/authSlice';
import { connect } from 'react-redux';


interface DispatchProps {
  logout: () => void;
}



class HomePage extends Component {

    handleLogout = async () => {
        const logout  = this.props;
    };
  
    

  render() {
    return (
        <div id ="landingPage">
    <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Willkommen auf der Homepage, du bist jetzt eingeloggt</h1>
      <h1>yippie</h1>
      <p> Und du kannst dich hoffentlich wieder ausloggen </p>
      <div className="card">

        <Button id = "logoutButton" onClick={this.handleLogout}>
            abmelden
        </Button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      </div>
  )
}
}

const mapDispatchToProps: DispatchProps = {
  logout
};
export default connect(
  null,
  mapDispatchToProps 
)(HomePage);

//export default HomePage
