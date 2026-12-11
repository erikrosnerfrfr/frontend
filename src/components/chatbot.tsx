import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../main';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

interface User {
  userID: string;
  firstName: string;
  lastName: string;
  password: string;
  isAdministrator: boolean;
}

const UserManagementPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const token: string = useSelector((state: RootState) => state.auth.token);
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState<string>("");

  const baseUrl: string = import.meta.env.VITE_API_BASE_URL;
  const userUrl: string = baseUrl + "users";
  const apikey = import.meta.env.OPEN_API_KEY;

//   useEffect(() => {
//     fetchOpenAPIRequest();
//   }, []);

  const fetchOpenAPIRequest = async () => {
    if (!question) return;
    setLoading(true);
    setResponse("");
    const response: Response = await fetch("https://api.openai.com/v1/models", {
      method: 'POST',
      headers: {
        'Authorization: Bearer': apikey || '',
        'OpenAI-Organization: ':$ORGANIZATION_ID,
        'OpenAI-Project: ':$PROJECT_ID
      },
    });
    const data = await response.json();
    setLoading(false);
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
    <div id="ChatbotPage" className="min-h-screen bg-slate-50 px-6 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Dein Chatbot</h1>
      </div>

      <hr className="border-slate-200 mb-8" />
      <div id="ChatbotPageListComponent">
        <input value={question} onChange={e => setQuestion(e.target.value)}></input>
        <p></p>
      </div>

     
    </div>
  );
};

export default UserManagementPage;
