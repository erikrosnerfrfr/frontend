import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/configureStore';
import { Link } from 'react-router-dom';

const AdminButton: React.FC = () => {
  const isAdmin: boolean = useSelector((state: RootState) => 
    state.auth.isAdministrator == true
  );
  
  if (!isAdmin) {
    return null;
  }
  
  return (
    <Link 
      to="/userManagement" 
      id="OpenUserManagementPageButton"
      className="btn btn-outline-primary"
      
    >
      User Management
    </Link>
  );
};

export default AdminButton;