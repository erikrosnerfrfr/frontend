import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../main';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import CreateUserDialog from './createNewUserDialog';
import UpdateUserDialog from './updateUserDialog';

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

  const baseUrl: string = import.meta.env.VITE_API_BASE_URL;
  const userUrl: string = baseUrl + "users";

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
    const response: Response = await fetch(userUrl, {
      method: 'GET',
      headers: {
        'Authorization': token || '',
        'Content-Type': 'application/json'
      },
    });
    const data = await response.json();
    setUsers(data);
    setLoading(false);
  };

  const handleDeleteUser = async (userID: string) => {
    setLoading(true);
    const response: Response = await fetch(userUrl + '/' + userID, {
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
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 text-slate-500">
        <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-sm font-medium tracking-wide">User Management wird geladen...</p>
      </div>
    );
  }

  return (
    <div id="UserManagementPage" className="min-h-screen bg-slate-50 px-6 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">User Management</h1>
        <p className="text-slate-500 text-sm mt-1">{users.length} {users.length === 1 ? 'Nutzer' : 'Nutzer'} registriert</p>
      </div>

      {/* Create User */}
      <div className="mb-6">
        <CreateUserDialog createSuccess={fetchUsers} />
      </div>

      <hr className="border-slate-200 mb-8" />

      {/* User List */}
      <div id="UserManagementPageListComponent">
        <h5 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4">
          User Liste
        </h5>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {users.map(user => (
            <div
              className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 flex flex-col"
              key={user.userID}
              id={`UserItem${user.userID}`}
            >
              {/* Card Header */}
              <div className="px-5 pt-5 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 leading-tight">
                      <span id="FirstName">{user.firstName}</span>{' '}
                      <span id="LastName">{user.lastName}</span>
                    </p>
                    <span
                      id="IsAdministrator"
                      className={`inline-block mt-0.5 text-xs font-medium px-2 py-0.5 rounded-full ${
                        user.isAdministrator
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {user.isAdministrator ? 'Administrator' : 'Nutzer'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="px-5 py-4 flex-1">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <svg className="w-4 h-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                  <span className="font-medium text-slate-400">ID:</span>
                  <span id="UserID" className="font-mono text-xs text-slate-600 truncate">{user.userID}</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 pb-5 flex gap-2">
                <UpdateUserDialog
                  userID={user.userID}
                  firstName={user.firstName}
                  lastName={user.lastName}
                  isAdministrator={user.isAdministrator}
                  updateSuccess={fetchUsers}
                />
                <button
                  id={`UserItemDeleteButton${user.userID}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-colors duration-150"
                  onClick={() => openDeleteModal(user)}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                  Löschen
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Modal – Bootstrap Modal bleibt, nur inneres Styling mit Tailwind */}
      <Modal
        id={`DeleteDialogUser${userToDelete?.userID}`}
        show={showDeleteModal}
        onHide={closeDeleteModal}
        centered
      >
        {userToDelete && (
          <div className="rounded-2xl overflow-hidden">
            <Modal.Header closeButton className="border-b border-slate-100 px-6 pt-5 pb-4">
              <Modal.Title>
                <span className="text-lg font-semibold text-slate-800">
                  Nutzer löschen
                </span>
              </Modal.Title>
            </Modal.Header>

            <Modal.Body className="px-6 py-5">
              <p className="text-slate-700 mb-1">
                Soll <span className="font-semibold">{userToDelete.firstName} {userToDelete.lastName}</span> wirklich gelöscht werden?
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
                onClick={() => handleDeleteUser(userToDelete.userID)}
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

export default UserManagementPage;
