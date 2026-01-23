import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import { logout } from '../slices/authSlice';
import { connect } from 'react-redux';
import { RootState } from '../store/configureStore';
import AdminButton from './userManagementButton';
import OpenDegreeCourseManagementButton from './degreeCourses/degreeCourseManagementButton';
import OpenDegreeCourseApplicationManagementButton from './degreeCourseApplications/degreeCourseApplicationManagementButton';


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
      <h1>Willkommen, {this.props.userID}.</h1>
      <h1>Du bist jetzt eingeloggt.</h1>

      <div className="card">

        <nav>
          <Button id = "LogoutButton" onClick={this.handleLogout}>
              abmelden
          </Button>
          <AdminButton/>
          <OpenDegreeCourseManagementButton/>
          <OpenDegreeCourseApplicationManagementButton/>
        </nav>
      </div>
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
