import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import './App.css';
import Singup from './Singup';
import Forget from './Forget';
import Reset from './Reset';
import Login from './Login';

const App = () => {
  return (
    <BrowserRouter>
      <header className="nav">
        <div className="logo">MyApp</div>
        <nav>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
          <Link to="/forget">Forget</Link>
          <Link to="/reset">Reset</Link>
        </nav>
      </header>
      <main className="page">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Singup />} />
          <Route path="/reset" element={<Reset />} />
          <Route path="/forget" element={<Forget />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
};

export default App;