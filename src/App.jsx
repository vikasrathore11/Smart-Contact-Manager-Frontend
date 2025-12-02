

import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import HomePage from './Component/HomePage';
import LoginPage from './Component/LoginPage';
import SignUpPage from './Component/SignUpPage';
import Dashboard from './Component/Dashoard';
import { useEffect, useState } from 'react';
import AddContact from './Component/AddContact';
import Contacts from './Component/Contacts';
import { TermsModal } from './Component/TermsModal';
import EditContactPage from './Component/EditContactPage';
import Success from './Component/Success';
import Profile from './Component/Profile';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const checkAuth = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/user/dashboard`, {
          method: "GET",
          credentials: "include",
        });
        setIsLoggedIn(res.ok);
      } catch (err) {
        setIsLoggedIn(false);
      }
      setLoading(false);
    };
    checkAuth();
  }, []);
  if (loading) return <p>Loading...</p>;

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
        <Route
          path='/signup'
          element={<SignUpPage setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/login" />} />
        <Route path='user/contacts/add' element={<AddContact />} />
        <Route path='user/contacts/modal' element={<TermsModal />} />
        <Route path="user/contacts/edit/:id" element={<EditContactPage />} />
          <Route path="user/EmailSuccess" element={<Success />} />
          <Route path="user/EmailError" element={<Error />} />
        <Route path='user/contacts' element={<Contacts />} />
          <Route path='/user/profile' element={<Profile />} />

    
      </Routes>
    </>
  );
}
export default App;

