import { useEffect, useState } from 'react';
import api from '../axios';
import '../styles/subjects.css';

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const fetchSubjects = async () => {
    try {
      await api.get('/sanctum/csrf-cookie');
      const res = await api.get('/subjects');
      setSubjects(res.data);
    } catch (err) {
      console.error(err);
      setMessage('Greška pri dohvatanju predmeta');
    }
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

      await api.post('/subjects', { name }, {
        headers: {
          'X-XSRF-TOKEN': decodeURIComponent(csrf),
        },
      });

      setName('');
      setMessage('Uspešno dodat predmet!');
      fetchSubjects();
    } catch (err) {
      console.error(err);
      setMessage('Greška prilikom dodavanja predmeta.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.get('/sanctum/csrf-cookie');

      const csrf = document.cookie
        .split('; ')
        .find(row => row.startsWith('XSRF-TOKEN='))
        ?.split('=')[1];

      if (!csrf) return;

      await api.delete(`/subjects/${id}`, {
        headers: {
          'X-XSRF-TOKEN': decodeURIComponent(csrf),
        },
      });

      fetchSubjects();
      setMessage('Uspešno obrisan predmet!');
    } catch (err) {
      console.error(err);
      setMessage('Greška prilikom brisanja.');
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  return (
    <div className="subjects-container">
      <form onSubmit={handleSubmit} className="subject-form">
        <input
          type="text"
          placeholder="Naziv predmeta"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">+ Dodaj predmet</button>
      </form>

      {message && <div className="subject-message">{message}</div>}

      <div className="subject-list">
        {subjects.map((s) => (
          <div key={s.id} className="subject-card">
            <span>{s.name}</span>
            <button onClick={() => handleDelete(s.id)}>Obriši</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Subjects;
