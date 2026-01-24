import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../main';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import UpdateUserDialog from '../users/updateUserDialog';
import { Card, CardFooter } from 'react-bootstrap';

interface User {
  userID: string;
  firstName: string;
  lastName: string;
  password: string;
  isAdministrator: boolean;
}

const CurrentUserProfile: React.FC = () => {
  const [users, setUsers] = useState<User>();
  const [loading, setLoading] = useState(true);
  const token: string = useSelector((state: RootState) => state.auth.token);
  const userID: string = useSelector((state: RootState) => state.auth.userID);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);

    const response: Response = await fetch('https://localhost:443/api/publicUsers/'+ userID, {
        method: 'GET',
        headers: { 
          'Authorization': token || '',
          'Content-Type': 'application/json'
        },
      });

  const data = await response.json();
  console.log(data);
  
  setUsers(data);
  setLoading(false);
  console.log(users[0].userID)
  }
  

  
  if (loading) {
    return <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Profil wird geladen...</p>
              </div>;
  }
  
  return (
    <div id="CurrentUserProfile">
      
      <div id= "CurrentUserProfilePageListComponent">
          
          <div className="row">
    <div 
      className="col-12 col-md-6 col-lg-4 mb-3" 
      key={users.userID}
      id={`UserItem${users.userID}`}
    >
      
              <h2> Dein Profil</h2> 
       
            <div><strong>UserID:</strong> <span id="UserID">{users.userID}</span></div>
          
          
            <div><strong>Vorname:</strong> <span id="FirstName">{users.firstName}</span></div>
         
            <div><strong>Nachname:</strong> <span id="LastName">{users.lastName}</span></div>
         
            <div><strong>Status:</strong> 
            <span id="IsAdministrator" className={`ms-1 badge ${users.isAdministrator ? 'bg-primary' : 'bg-secondary'}`}>
              {users.isAdministrator ? 'Administrator' : 'Nutzer'}
            </span></div>
          
          <UpdateUserDialog 
            userID={users.userID}
            firstName={users.firstName}
            lastName={users.lastName}
            isAdministrator={users.isAdministrator}
            updateSuccess={fetchUsers}
          />
    </div>
</div>
      </div>
    </div>
    
  );
};

export default CurrentUserProfile;