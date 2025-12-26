
// Das Skript wurde Von Ki generiert zum warm werden, testen, durchlesen //


import React, { Component } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

class SimpleModal extends Component {
  state = {
    showModal: false
  };

  handleShow = () => this.setState({ showModal: true });
  handleClose = () => this.setState({ showModal: false });

  render() {
    return (
      <div>
        <Button variant="primary" onClick={this.handleShow}>
          Öffne Modal
        </Button>

        <Modal show={this.state.showModal} onHide={this.handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Einfaches Modal</Modal.Title>
          </Modal.Header>
          
          <Modal.Body>
            <p>Hallo! Das Modal funktioniert!</p>
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={this.handleClose}>
              Schließen
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    );
  }
}

export default SimpleModal;

// Das Skript wurde Von Ki generiert zum warm werden, testen, durchlesen //
