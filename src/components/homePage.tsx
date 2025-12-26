import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import { logout } from '../slices/authSlice';
import { connect } from 'react-redux';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/configureStore';
import AdminButton from './userManagementButton';


//const loggedIn = useSelector((state: RootState) => state.auth.userID);

interface PropsFromRedux {
  userID: string | null
  token: string | null
  logout: () => void
}

interface HomePageProps extends PropsFromRedux {}

class HomePage extends  Component<HomePageProps> {

    handleLogout = async () => {
        this.props.logout();
    };
  
    

  render() {
    return (
        <div id ="StartPage">
    <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Willkommen {this.props.userID}, du bist jetzt eingeloggt</h1>
      <h3>yippie</h3>
      <p> Und du kannst dich hoffentlich wieder ausloggen </p>
      <div className="card">

        <Button id = "LogoutButton" onClick={this.handleLogout}>
            abmelden
        </Button>
        <AdminButton/>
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

const mapStateToProps = (state: RootState) => ({
  userID: state.auth.userID,
  token: state.auth.token
});

const mapDispatchToProps = {
  logout
};

export default connect(
  mapStateToProps,
  mapDispatchToProps 
)(HomePage);
