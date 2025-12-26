import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

import { connect } from 'react-redux';
import { 
  loginStart,
  loginSuccess,
  loginFailure 
} from '../slices/authSlice';

interface DispatchProps {
  loginStart: (credentials: { userID: string, password: string }) => void;
  loginSuccess: (payload: { userID: string, token: string }) => void;
  loginFailure: () => void;
}

interface LoginDialogState {
  showModal: boolean;
  userID: string;
  password: string;
  error: string | null;
}

class UserManagement extends Component<DispatchProps, LoginDialogState> {
  state = {
    showModal: false,
    userID: '',
    password: '',
    error: null
  };

  resetUserData = () => {
    this.setState({ userID: '',
                    password: '' })
  }

  //react fortgeschritten folie 18
  USER_URL = "https://localhost:443/api/users";
    

  handleShow = () => {
    this.setState({ showModal: true });
  };

  handleClose = () => {
    this.setState({ showModal: false });
  };

  handleUserIDChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ userID: e.target.value });
  };

  handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ password: e.target.value });
  };

  handleShowUserManagement = async () => {

  const credentials = {
    userID: this.state.userID,
    password: this.state.password
  };

  const { loginStart, loginSuccess, loginFailure } = this.props;

  loginStart(credentials); //informiert store

  const authHeader = 'Basic ' + btoa(credentials.userID + ':' + credentials.password);
  console.log(authHeader)

  try {

  const response = await fetch(this.USER_URL, {
    method: 'GET',
    headers: { 'Authorization': authHeader},
  });

    console.log('Response Status:', response.status);
    console.log('Response OK?', response.ok);

    if(response.ok) {
       const tokenHeader = response.headers.get('Authorization');
       console.log(tokenHeader);

      const data = await response.json();
      console.log('data in json:', data);

      loginSuccess({ userID: credentials.userID, token: tokenHeader });
      
      this.handleClose();
    }
    else {
      const errorText = await response.text();
      console.error('Login fehlgeschlagen:', response.status, errorText);
      
      this.setState({ 
        error: `Login fehlgeschlagen: ${response.status} - ${errorText}`,
      });
      loginFailure();
    }

    
}catch(error: any) {
      console.error('Login fehlgeschlagen:', error);
    };
};

  render() {
    return (
      <div id ="UserManagement">
        <Button id = "OpenUserManagementPageButton" variant="primary" onClick={this.handleShow}>
          Zum User-Management
        </Button>

        <div>
          
          
        </div>
      </div>
    );
  }
}



// type WelcomeProps = {
//   name: string
// }

// function Welcome(props: WelcomeProps) {
//   return <h1>Welcome, {props.name}</h1>
// }

// function header2() {
//   return <div>
//     <Welcome name ="toni"/>
//   </div>
// }

const mapDispatchToProps: DispatchProps = {
  loginStart,
  loginSuccess,
  loginFailure,
};

export default connect(
  null, // Kein State (mapStateToProps)
  mapDispatchToProps // Die Actions, die wir injizieren wollen
)(UserManagement);

//export default LoginDialog;