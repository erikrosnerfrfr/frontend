import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import LoginDialog from './loginDialog';
import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import { useState } from 'react'

class LandingPage extends Component {

    state = {
        count: 0
    }

    handleCountIncrease = () => {
        this.setState(prevState => ({
            count: this.state.count + 1
        }));
    }
    
  

  render() {
    return (
        <div id ="LandingPage">
    <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Willkommen zu dieser kleinen Website</h1>
      <h3>mit Vite + React</h3>
      <p> drück gerne auf die buttons, um entweder den default-counter zu erhöhen </p>
      <p>oder um dich einzuloggen.</p>
      <div className="card">
        <button onClick={this.handleCountIncrease}>
          count is {this.state.count}
        </button>
        <LoginDialog />
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      {/* <div className="page-content" id="LandingPage" style={{ background: 'white' }}>

      <div>
          <button id="OpenLoginDialogButton" onClick={this.showLoginDialog} >
          Login
          </button>
      </div>
      </div> */}
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      </div>
  )
}
}


export default LandingPage
