import React from 'react';
import { Link } from 'react-router-dom';

const OpenDegreeCourseManagementButton: React.FC = () => {
  
  return (
    <Link 
      to="/degreeCourseManagement" 
      id="OpenDegreeCourseManagementPageButton"
      className="btn btn-outline-primary"
    >
      DegreeCourse Management
    </Link>
  );
};

export default OpenDegreeCourseManagementButton;