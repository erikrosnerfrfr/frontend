import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../main';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import CreateDegreeCourseDialog from './createDegreeCourseDialog';
import UpdateDegreeCourseDialog from './updateDegreeCourseDialog';

import createDegreeCourseApplication from '../degreeCourseApplications/createDegreeCourseApplication';
import CreateDegreeCourseApplication from '../degreeCourseApplications/createDegreeCourseApplication';


// Typ für User
interface DegreeCourse {
    name: string;
    shortName: string;
    universityName: string;
    universityShortName: string;
    departmentName: string;
    departmentShortName: string;
    id: string;
}

const DegreeCourseManagementPage: React.FC = () => {
  const [courses, setCourses] = useState<DegreeCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const token: string = useSelector((state: RootState) => state.auth.token);
  const isAdmin: boolean = useSelector((state: RootState) => state.auth.isAdministrator);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState<DegreeCourse | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

   const openDeleteModal = (course: DegreeCourse) => {
    setCourseToDelete(course);
    setShowDeleteModal(true);
  };
  
  // Delete-Modal schließen
  const closeDeleteModal: () => void = () => {
    setShowDeleteModal(false);
    setCourseToDelete(null);
    setDeleting(false);
  };

  const fetchCourses = async () => {
    setLoading(true);

    const response = await fetch('https://localhost:443/api/degreeCourses', {
        method: 'GET',
        headers: { 
          'Authorization': token || '',
          'Content-Type': 'application/json'
        },
      });

  const data = await response.json();
  setCourses(data);
      setLoading(false);
  }
  

  const handleDeleteCourse = async (id: string) => {
    
        setLoading(true);

        const response = await fetch('https://localhost:443/api/degreeCourses/'+id, {
            method: 'DELETE',
            headers: { 
            'Authorization': token || ''
            },
        });
        console.log(response);
        await fetchCourses();
        setLoading(false);
        closeDeleteModal();
  };
  
  if (loading) {
    return <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">DegreeCourse Management wird geladen...</p>
              </div>;
  }
  
  return (
    <div id="DegreeCourseManagementPage">
      <div>
        <h1>DegreeCourse Management</h1>
        <Link 
          to="/home" 
          id="OpenStartPageButton"
          className="btn btn-secondary"
        >Zurück zur Startseite
        </Link>
      </div>

      {isAdmin && <CreateDegreeCourseDialog createSuccess={fetchCourses}/>}
       
      <div id= "DegreeCourseManagementPageListComponent" className="card">
        <div className="card-body">
          <h5 className="card-title">Studiengangs-Liste</h5>
          
          <table className="table">
            <thead>
              <tr>
                <th id="UniversityName">Universität</th>
                <th id="DepartmentName">Fachbereich</th>
                <th id="Name">Studiengang</th>
                <th>Aktionen</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr 
                  key={course.id}
                  id={`DegreeCourseItem${course.id}`}
                >
                  <td id = "UniversityName">{course.universityName}</td>
                  <td id = "DepartmentName">{course.departmentName}</td>
                  <td id = "Name">{course.name}</td>
                  <td>
                    {isAdmin &&
                        <UpdateDegreeCourseDialog 
                        id = {course.id}
                        name = {course.name}
                        shortName={course.shortName}
                        universityName={course.universityName}
                        universityShortName={course.universityShortName}
                        departmentName={course.departmentName}
                        departmentShortName={course.departmentShortName}
                        updateSuccess={fetchCourses}/>
                    }
                    
                    {isAdmin && <button
                      id={`DegreeCourseItemDeleteButton${course.id}`}
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => openDeleteModal(course)}
                    >Löschen
                    </button>}

                    <CreateDegreeCourseApplication  propCourseID={course.id}
                                                    createSuccess={fetchCourses}
                                                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal id = {`DeleteDialogDegreeCourse${courseToDelete?.id}`} show={showDeleteModal} onHide={closeDeleteModal}>
        {courseToDelete && (
          <div>
          <Modal.Header closeButton>
            <Modal.Title>Studiengang {courseToDelete.shortName}: {courseToDelete.name} wirklich löschen?</Modal.Title>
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
            <Button id ="DeleteDialogConfirmButton" variant="primary" onClick={()=>handleDeleteCourse(courseToDelete.id)}>
            Löschen
            </Button>
          </Modal.Footer>
            </div>
        )}
          
        </Modal>
    </div>
    
  );
};

export default DegreeCourseManagementPage;