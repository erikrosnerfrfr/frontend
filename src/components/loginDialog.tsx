import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
//import {BrowserRouter} from 'react-router-dom';

import { connect } from 'react-redux';
import { RootState } from '../store/configureStore';
import {
  loginStart,
  loginSuccess,
  loginFailure 
} from '../slices/authSlice';
// interface DispatchProps {
//   loginStart: (credentials: { userID: string, password: string }) => void;
//   loginSuccess: (payload: { user: string, token: string }) => void;
//   loginFailure: () => void;
  
// }
// const mapDispatchToProps = {
//   loginStart,
//   loginSuccess,
//   loginFailure,
//   // Wenn Sie die Modal-Steuerung auch in Redux übernehmen wollen:
//   // showLoginDialog,
//   // hideLoginDialog,
// };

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
  isLoading: boolean;
}

class LoginDialog extends Component<DispatchProps, LoginDialogState> {
  state = {
    showModal: false,
    userID: '',
    password: '',
    error: null as string | null, //TODO
    isLoading: false
  };

  resetUserData = () => {
    this.setState({ userID: '',
                    password: '' })
  }

  //react fortgeschritten folie 18
  LOGIN_URL = "https://localhost:443/api/authenticate";
    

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

  handleLogin = async () => {

    this.setState({isLoading: true});

  const credentials = {
    userID: this.state.userID,
    password: this.state.password
  };

  const { loginStart, loginSuccess, loginFailure } = this.props;

  loginStart(credentials); //informiert store

  const authHeader = 'Basic ' + btoa(credentials.userID + ':' + credentials.password);
  console.log(authHeader)

  try {

  const response = await fetch(this.LOGIN_URL, {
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

      // this.setState({ 
      //   token: tokenHeader || data.token || authHeader,
      //   error: null
      // });

      loginSuccess({ userID: credentials.userID, token: tokenHeader });
      this.setState({isLoading: false});
      
      this.handleClose();
    }
    else {
      const errorText = await response.text();
      console.error('Login fehlgeschlagen:', response.status, errorText);
      
      this.setState({ 
        error: `Login fehlgeschlagen: ${response.status} - ${errorText}`,
      });

      this.setState({isLoading: false});
      loginFailure();
    }

    
}catch(error: any) {
      console.error('Login fehlgeschlagen:', error);
    };
};

  render() {
    const { showModal, userID, password, error, isLoading } = this.state;
    return (
      <div id ="LoginDialogButtonAndDialog">
        <Button id = "OpenLoginDialogButton" variant="primary" onClick={this.handleShow}>
          Login
        </Button>

        <Modal id = "LoginDialog" show={this.state.showModal} onHide={this.handleClose}>
          
          <Modal.Header closeButton>
            <Modal.Title>Login</Modal.Title>
          </Modal.Header>
          
          <Modal.Body>
            {error && (
              <div className="alert alert-danger">
                <strong>Fehler!</strong> {error}
              </div>
            )}
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>UserID</Form.Label>
                <Form.Control id = "LoginDialogUserIDText"
                  type="text"
                  placeholder="UserID eingeben"
                  value={this.state.userID}
                  onChange={this.handleUserIDChange}
                  disabled={isLoading}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Passwort</Form.Label>
                <Form.Control id ="LoginDialogPasswordText"
                  type="password"
                  placeholder="Passwort"
                  value={this.state.password}
                  onChange={this.handlePasswordChange}
                  disabled={isLoading}
                />
              </Form.Group>
            </Form>

             {isLoading && (
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Login wird durchgeführt...</p>
              </div>
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={this.handleClose}>
              Abbrechen
            </Button>
            <Button id ="PerformLoginButton" variant="primary" onClick={this.handleLogin}>
              Login ausführen
            </Button>
          </Modal.Footer>
          
        </Modal>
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
)(LoginDialog);

//export default LoginDialog;