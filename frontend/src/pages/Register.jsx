import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../axios';
import '../styles/register.css';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // dodato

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

      await api.post('/register', form, {
        headers: {
          'X-XSRF-TOKEN': decodeURIComponent(csrf),
        },
      });

      const res = await api.get('/user');
      setMessage('Uspešna registracija: ' + res.data.name);
      navigate('/subjects');
    } catch (error) {
      console.error(error);
      setMessage('Greška: ' + (error.response?.data?.message || 'Došlo je do greške'));
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2>Registracija</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Ime"
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Lozinka"
            onChange={handleChange}
          />
          <button type="submit">Registruj se</button>
        </form>
        {message && <div className="register-message">{message}</div>}
        <p className="register-login-link">
          Već imaš nalog? <Link to="/app-login">Prijavi se</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
