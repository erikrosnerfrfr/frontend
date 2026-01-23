import React from 'react';
import { Link } from 'react-router-dom';

const OpenDegreeCourseManagementPageButton: React.FC = () => {
  
  return (
    <Link 
      to="/degreeCourseApplicationManagement" 
      id="OpenDegreeCourseApplicationManagementPageButton"
      className="btn btn-outline-primary"
    >
      DegreeCourseApplication Management
    </Link>
  );
};

export default OpenDegreeCourseManagementPageButton;