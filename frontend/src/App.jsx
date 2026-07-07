import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Admin from './pages/Admin.jsx';
import AddHouse from './pages/AddHouse.jsx';
import './App.css';

function getHash() {
  return window.location.hash || '#/';
}

function App() {
  const [hash, setHash] = useState(getHash());

  useEffect(() => {
    const onHashChange = () => setHash(getHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const clean = hash.replace(/^#\/?/, '');
  const parts = clean.split('/').filter(Boolean);
  const path = parts[0];

  if (path === 'login') return <Login />;

  if (path === 'admin') {
    if (parts[1] === 'add') return <AddHouse mode="add" />;
    if (parts[1] === 'edit') return <AddHouse mode="edit" houseId={parts[2]} />;
    return <Admin />;
  }

  return <Home />;
}

export default App;
