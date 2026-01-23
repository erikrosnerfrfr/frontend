import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../main';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import CreateUserDialog from './createNewUserDialog';
import UpdateUserDialog from './updateUserDialog';
import LogoutButton from './cleanLogoutButton';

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
  const token: string = useSelector((state: RootState) => state.auth.token);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

   const openDeleteModal = (user: User) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setUserToDelete(null);
    setDeleting(false);
  };

  const fetchUsers = async () => {
    setLoading(true);

    const response: Response = await fetch('https://localhost:443/api/users', {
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
  

  const handleDeleteUser = async (userID: string) => {
    
        setLoading(true);

        const response: Response = await fetch('https://localhost:443/api/users/'+userID, {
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
      <div>
        <h1>User Management</h1>
        <nav>
          <LogoutButton/>
          <Link 
          to="/home" 
          id="OpenStartPageButton"
          className="btn btn-secondary"
        >Zurück zur Startseite
        </Link>
        </nav>
        

      </div>
      
      <CreateUserDialog createSuccess={fetchUsers}/>
      
      <div id= "UserManagementPageListComponent" className="card">
        <div className="card-body">
          <h5 className="card-title">User Liste</h5>
          
          <table className="table">
            <thead>
              <tr>
                <th id="UserID">User ID</th>
                <th id="FirstName">Name</th>
                <th id="LastName">Nachname</th>
                <th id="IsAdministrator">Administrator</th>
                <th>Aktionen</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr 
                  key={user.userID}
                  id={`UserItem${user.userID}`}
                >
                  <td id = "UserID">{user.userID}</td>
                  <td id = "FirstName">{user.firstName}</td>
                  <td id = "LastName">{user.lastName}</td>
                  <td id = "IsAdministrator">{user.isAdministrator ? 'Ja' : 'Nein'}</td>
                  <td>
                    <UpdateUserDialog 
                    userID = {user.userID}
                    firstName = {user.firstName}
                    lastName = {user.lastName}
                    isAdministrator = {user.isAdministrator}
                    updateSuccess={fetchUsers}/>
                    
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

      <Modal id = {`DeleteDialogUser${userToDelete?.userID}`} show={showDeleteModal} onHide={closeDeleteModal}>
        {userToDelete && (
          <div>
          <Modal.Header closeButton>
            <Modal.Title>User {userToDelete.firstName} {userToDelete.lastName} wirklich löschen?</Modal.Title>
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
            <Button id= "DeleteDialogCancelButton" variant="secondary" onClick={closeDeleteModal}>
              Abbrechen
            </Button>
            <Button id ="DeleteDialogConfirmButton" variant="primary" onClick={()=>handleDeleteUser(userToDelete.userID)}>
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