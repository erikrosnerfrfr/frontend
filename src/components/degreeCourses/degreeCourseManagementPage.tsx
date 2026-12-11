import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../main';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import CreateDegreeCourseDialog from './createDegreeCourseDialog';
import UpdateDegreeCourseDialog from './updateDegreeCourseDialog';
import CreateDegreeCourseApplication from '../degreeCourseApplications/createDegreeCourseApplication';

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

  const baseUrl: string = import.meta.env.VITE_API_BASE_URL;
  const courseUrl: string = baseUrl + "degreeCourses";

  useEffect(() => {
    fetchCourses();
  }, []);

  const openDeleteModal = (course: DegreeCourse) => {
    setCourseToDelete(course);
    setShowDeleteModal(true);
  };

  const closeDeleteModal: () => void = () => {
    setShowDeleteModal(false);
    setCourseToDelete(null);
    setDeleting(false);
  };

  const fetchCourses = async () => {
    setLoading(true);
    const response = await fetch(courseUrl, {
      method: 'GET',
      headers: {
        'Authorization': token || '',
        'Content-Type': 'application/json'
      },
    });
    const data = await response.json();
    setCourses(data);
    setLoading(false);
  };

  const handleDeleteCourse = async (id: string) => {
    setLoading(true);
    const response = await fetch(courseUrl + '/' + id, {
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
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-slate-500">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-sm font-medium tracking-wide">DegreeCourse Management wird geladen...</p>
      </div>
    );
  }

  return (
    <div id="DegreeCourseManagementPage" className="min-h-screen bg-slate-50 px-6 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Studiengang-Management</h1>
        <p className="text-slate-500 text-sm mt-1">
          {courses.length} {courses.length === 1 ? 'Studiengang' : 'Studiengänge'} verfügbar
        </p>
      </div>

      {/* Create Button (nur für Admins) */}
      {isAdmin && (
        <div className="mb-6">
          <CreateDegreeCourseDialog createSuccess={fetchCourses} />
        </div>
      )}

      <hr className="border-slate-200 mb-8" />

      {/* Course List */}
      <div id="DegreeCourseManagementPageListComponent">
        <h5 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">
          Studiengangs-Liste
        </h5>

        {courses.length < 1 && (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400 gap-3">
            <svg className="w-12 h-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
            <p className="text-sm font-medium">Es gibt noch keine Kurse</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map(course => (
            <div
              className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 flex flex-col"
              key={course.id}
              id={`DegreeCourseItem${course.id}`}
            >
              {/* Card Header */}
              <div className="px-5 pt-5 pb-4 border-b border-slate-100">
                <div className="flex items-start gap-3">
                  {/* Icon / Kürzel-Badge */}
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs shrink-0 tracking-tight">
                    {course.shortName?.slice(0, 3) || '?'}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-800 leading-tight truncate">
                      <span>{course.shortName}: </span>
                      <span>{course.name}</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 truncate">{course.universityShortName} · {course.departmentShortName}</p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="px-5 py-4 flex-1 space-y-2.5 text-sm">
                <div className="flex items-start gap-2 text-slate-600">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21" />
                  </svg>
                  <div>
                    <span className="text-slate-400 font-medium">Universität: </span>
                    <span id="UniversityName">{course.universityName}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-slate-600">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                  </svg>
                  <div>
                    <span className="text-slate-400 font-medium">Fachbereich: </span>
                    <span id="DepartmentName">{course.departmentName}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-slate-600">
                  <svg className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                  <div>
                    <span className="text-slate-400 font-medium">Studiengang: </span>
                    <span id="Name">{course.name}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 pb-5 pt-3 flex flex-wrap gap-2 border-t border-slate-100">
                {isAdmin && (
                  <UpdateDegreeCourseDialog
                    id={course.id}
                    name={course.name}
                    shortName={course.shortName}
                    universityName={course.universityName}
                    universityShortName={course.universityShortName}
                    departmentName={course.departmentName}
                    departmentShortName={course.departmentShortName}
                    updateSuccess={fetchCourses}
                  />
                )}

                {isAdmin && (
                  <button
                    id={`DegreeCourseItemDeleteButton${course.id}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-colors duration-150"
                    onClick={() => openDeleteModal(course)}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                    Löschen
                  </button>
                )}

                <CreateDegreeCourseApplication
                  propCourseID={course.id}
                  propCourseName={course.name}
                  createSuccess={fetchCourses}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Modal */}
      <Modal
        id={`DeleteDialogDegreeCourse${courseToDelete?.id}`}
        show={showDeleteModal}
        onHide={closeDeleteModal}
        centered
      >
        {courseToDelete && (
          <div className="rounded-2xl overflow-hidden">
            <Modal.Header closeButton className="border-b border-slate-100 px-6 pt-5 pb-4">
              <Modal.Title>
                <span className="text-lg font-semibold text-slate-800">Studiengang löschen</span>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body className="px-6 py-5">
              <p className="text-slate-700 mb-1">
                Soll <span className="font-semibold">{courseToDelete.shortName}: {courseToDelete.name}</span> wirklich gelöscht werden?
              </p>
              <p className="text-sm text-slate-400">Diese Aktion ist nicht rückgängig zu machen.</p>

              {deleting && (
                <div className="flex flex-col items-center gap-3 mt-5 text-slate-500">
                  <div className="w-8 h-8 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
                  <p className="text-sm">Löschvorgang wird durchgeführt...</p>
                </div>
              )}
            </Modal.Body>

            <Modal.Footer className="border-t border-slate-100 px-6 pb-5 pt-4 flex gap-2 justify-end">
              <Button
                id="DeleteDialogCancelButton"
                variant="secondary"
                onClick={closeDeleteModal}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-100 text-slate-700 border-0 hover:bg-slate-200 transition-colors"
              >
                Abbrechen
              </Button>
              <Button
                id="DeleteDialogConfirmButton"
                variant="primary"
                onClick={() => handleDeleteCourse(courseToDelete.id)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-red-600 text-white border-0 hover:bg-red-700 transition-colors"
              >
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
