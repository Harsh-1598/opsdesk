import { useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import IncidentPage from './pages/IncidentPage.jsx';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const login = (value) => { localStorage.setItem('token', value); setToken(value); };
  const logout = () => { localStorage.removeItem('token'); setToken(null); };

  if (!token) return <main><AuthPage onLogin={login} /></main>;

  return (
    <main>
      <header>
        <Link to="/"><h1>OpsDesk</h1></Link>
        <button onClick={logout}>Log out</button>
      </header>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/incidents/:id" element={<IncidentPage />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </main>
  );
}
