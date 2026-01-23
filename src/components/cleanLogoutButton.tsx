import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import { logout } from '../slices/authSlice';
import { connect } from 'react-redux';




interface PropsFromRedux {
  logout: () => void
}
interface DispatchProps extends PropsFromRedux{}



class HomePage extends Component <DispatchProps> {

    handleLogout = async () => {
            this.props.logout();
        };
  
    

  render() {
    return (
      <Button id = "logoutButton" onClick={this.handleLogout}>
            logout
        </Button>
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
