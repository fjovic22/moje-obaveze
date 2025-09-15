import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../axios';
import '../styles/login.css';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.get('/sanctum/csrf-cookie');

      const csrf = document.cookie
        .split('; ')
        .find(row => row.startsWith('XSRF-TOKEN='))
        ?.split('=')[1];

      if (!csrf) {
        setMessage('CSRF token nije pronađen');
        return;
      }

      await api.post('/login', form, {
        headers: {
          'X-XSRF-TOKEN': decodeURIComponent(csrf),
        },
      });

      const res = await api.get('/user');
      setMessage('Ulogovan kao: ' + res.data.name);
      navigate('/');
    } catch (err) {
      console.error(err);
      setMessage('Login nije uspeo');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <form onSubmit={handleSubmit}>
          <h2>Prijava</h2>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Lozinka"
            value={form.password}
            onChange={handleChange}
          />
          <button type="submit">Prijavi se</button>
        </form>
        {message && <div className="login-message">{message}</div>}
        <p className="login-register-link">
          Nemaš nalog? <Link to="/register">Registruj se</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
