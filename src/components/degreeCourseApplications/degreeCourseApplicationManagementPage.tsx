import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../main';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';


interface DegreeCourseApplication {
    id: string;
    applicantUserID: string;
    degreeCourseID: string;
    targetPeriodYear: string;
    targetPeriodShortName: string;
}

const DegreeCourseApplicationManagementPage: React.FC = () => {
  const [applications, setApplications]: [DegreeCourseApplication[], React.Dispatch<React.SetStateAction<DegreeCourseApplication[]>>] = useState<DegreeCourseApplication[]>([]);
  const [loading, setLoading]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(true);
  const token: string = useSelector((state: RootState) => state.auth.token);
  const isAdmin: boolean = useSelector((state: RootState) => state.auth.isAdministrator);

  const [showDeleteModal, setShowDeleteModal]: [boolean, React.Dispatch<React.SetStateAction<boolean>>] = useState(false);
  const [applicationToDelete, setApplicationToDelete] = useState<DegreeCourseApplication | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

   const openDeleteModal: (application: DegreeCourseApplication) => void = (application: DegreeCourseApplication) => {
    setApplicationToDelete(application);
    setShowDeleteModal(true);
  };
  
  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setApplicationToDelete(null);
    setDeleting(false);
  };

  const fetchApplications = async () => {
    setLoading(true);

    let route : string = "https://localhost:443/api/degreeCourseApplications";
    if(!isAdmin == true) {route += "/myApplications"}

    const response: Response = await fetch(route, {
        method: 'GET',
        headers: { 
          'Authorization': token || ''
        },
      });

  const data = await response.json();
  setApplications(data);
      setLoading(false);
  }
  

  const handleDeleteCourse: (id: string) => Promise <void> = async (id: string) => {
    
        setLoading(true);

        const response: Response = await fetch('https://localhost:443/api/degreeCourseApplications/'+id, {
            method: 'DELETE',
            headers: { 
            'Authorization': token || ''
            },
        });
        console.log(response);
        await fetchApplications();
        setLoading(false);
        closeDeleteModal();
  };
  
  if (loading) {
    return <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">DegreeCourseApplication Management wird geladen...</p>
              </div>;
  }
  
  return (
    <div id="DegreeCourseApplicationManagementPage">
      <div>
        <h1>DegreeCourse Management</h1>
        <Link 
          to="/home" 
          id="OpenStartPageButton"
          className="btn btn-secondary"
        >Zurück zur Startseite
        </Link>
      </div>
       
      <div id= "DegreeCourseApplicationManagementPageListComponent" className="card">
        <div className="card-body">
          <h5 className="card-title">Studiengangs-Liste</h5>
          
          <table className="table">
            <thead>
              <tr>
                <th id="ApplicantUserID">User</th>
                <th id="DegreeCourseID">Studiengang</th>
                <th id="TargetPeriodYear">Bewerbungsjahr</th>
                <th id="TargetPeriodShortName">Bewerbungssemester</th>
                <th>Aktionen</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(application => (
                <tr 
                  key={application.id}
                  id={`DegreeCourseApplicationItem${application.id}`}
                >
                  <td id = "ApplicantUserID">{application.applicantUserID}</td>
                  <td id = "DegreeCourseID">{application.degreeCourseID}</td>
                  <td id = "TargetPeriodYear">{application.targetPeriodYear}</td>
                  <th id = "TargetPeriodShortName">{application.targetPeriodShortName}</th>
                  <td>
                    
                    <button
                      id={`DegreeCourseApplicationItemDeleteButton${application.id}`}
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => openDeleteModal(application)}
                    >Löschen
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal id = {`DeleteDialogDegreeCourseApplication${applicationToDelete?.id}`} show={showDeleteModal} onHide={closeDeleteModal}>
        {applicationToDelete && (
          <div>
          <Modal.Header closeButton>
            <Modal.Title>Bewerbung von {applicationToDelete.applicantUserID} zum Studiengang {applicationToDelete.degreeCourseID} wirklich löschen?</Modal.Title>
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
            <Button id ="DeleteDialogConfirmButton" variant="primary" onClick={()=>handleDeleteCourse(applicationToDelete.id)}>
            Löschen
            </Button>
          </Modal.Footer>
            </div>
        )}
          
        </Modal>
    </div>
    
  );
};

export default DegreeCourseApplicationManagementPage;