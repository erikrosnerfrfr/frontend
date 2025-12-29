import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../main';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import CreateUserDialog from './createNewUserDialog';


// Typ für User
interface User {
  userID: string;
  firstName: string;
  lastName: string;
  password: string;
  isAdministrator: boolean;
}

const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const token = useSelector((state: RootState) => state.auth.token);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);
  
  // Beispiel-Daten (später von API)

   const openDeleteModal = (user: User) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };
  
  // Delete-Modal schließen
  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setUserToDelete(null);
    setDeleting(false);
  };

  const fetchUsers = async () => {
    setLoading(true);

    const response = await fetch('https://localhost:443/api/users', {
        method: 'GET',
        headers: { 
          'Authorization': token || '',
          'Content-Type': 'application/json'
        },
      });

  const data = await response.json();
  setUsers(data);
      setLoading(false);
  }
  
  // Button zum Erstellen eines Users
  const handleCreateUser = () => {
    alert('Hier wird später ein neuer User erstellt');
  };
  
  // Button zum Bearbeiten
  const handleEditUser = (userID: string) => {
    alert(`Bearbeiten von User: ${userID}`);
  };
  

  const handleDeleteUser = async (userID: string) => {
    
        setLoading(true);

        const response = await fetch('https://localhost:443/api/users/'+userID, {
            method: 'DELETE',
            headers: { 
            'Authorization': token || ''
            },
        });
        console.log(response);
        await fetchUsers();
        setLoading(false);
        closeDeleteModal();
  };
  
  if (loading) {
    return <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">User Management wird geladen...</p>
              </div>;
  }
  
  return (
    <div id="UserManagementPage">
      {/* Header mit Button zurück */}
      <div>
        <h1>User Management</h1>
        <Link 
          to="/home" 
          id="OpenStartPageButton"
          className="btn btn-secondary"
        >Zurück zur Startseite
        </Link>
      </div>
      
      {/* Create User Button */}
      <CreateUserDialog createSuccess={fetchUsers}/>
      
      {/* User Liste */}
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">User Liste</h5>
          
          <table className="table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Administrator</th>
                <th>Aktionen</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr 
                  key={user.userID}
                  id={`UserItem${user.userID}`}
                >
                  <td>{user.userID}</td>
                  <td>{user.firstName} {user.lastName}</td>
                  <td>{user.isAdministrator ? 'Ja' : 'Nein'}</td>
                  <td>
                    <button
                      id={`UserItemEditButton${user.userID}`}
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEditUser(user.userID)}
                    >Bearbeiten
                    </button>
                    
                    <button
                      id={`UserItemDeleteButton${user.userID}`}
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => openDeleteModal(user)}
                    >Löschen
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Info */}
      <div className="alert alert-info mt-4">
        <strong>IDs für die Tests:</strong>
        <ul className="mb-0">
          <li>Seite: <code>UserManagementPage</code></li>
          <li>Create Button: <code>UserManagementPageCreateUserButton</code></li>
          <li>User Items: <code>UserItem[userID]</code> (z.B. UserItemmanfred)</li>
          <li>Edit Buttons: <code>UserItemEditButton[userID]</code></li>
          <li>Delete Buttons: <code>UserItemDeleteButton[userID]</code></li>
        </ul>
      </div>

      <Modal id = "DeleteDiaglogUser" show={showDeleteModal} onHide={closeDeleteModal}>
        {userToDelete && (
          <div>
          <Modal.Header closeButton>
            <Modal.Title>User {userToDelete.firstName} ${userToDelete.lastName} wirklich löschen?</Modal.Title>
          </Modal.Header>
          
          <Modal.Body>
            <small>diese Aktion ist nicht rückgängig zu machen!</small>

             {deleting && (
              <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Lädt...</span>
                </div>
                <p className="mt-2">Löschvorgang wird durchgeführt...</p>
              </div>
            )}
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={closeDeleteModal}>
              Abbrechen
            </Button>
            <Button id ="PerformLoginButton" variant="primary" onClick={()=>handleDeleteUser(userToDelete.userID)}>
            Löschen
            </Button>
          </Modal.Footer>
            </div>
        )}
          
        </Modal>
    </div>
    
  );
};

export default UserManagementPage;