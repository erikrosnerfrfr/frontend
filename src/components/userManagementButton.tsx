import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/configureStore';
import { Link } from 'react-router-dom';

const AdminButton: React.FC = () => {
  const isAdmin = useSelector((state: RootState) => 
    state.auth.userID == 'admin'  // Beispiel: admin ist immer Admin
    // ODER: state.auth.isAdmin falls du das Feld hast
  );
  
  if (!isAdmin) {
    return null;  // Button nicht anzeigen für Nicht-Admins
  }
  
  return (
    <Link 
      to="/user-management" 
      id="OpenUserManagementPageButton"
      className="btn btn-outline-primary"
    >
      User Management
    </Link>
  );
};

export default AdminButton;