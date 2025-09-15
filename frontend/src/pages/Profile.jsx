import { useEffect, useState } from 'react';
import api from '../axios';
import '../styles/profile.css';

function Profile() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  const [showEdit, setShowEdit] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [editName, setEditName] = useState('');
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '' });

  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        await api.get('/sanctum/csrf-cookie');
        const userRes = await api.get('/user');
        const tasksRes = await api.get('/tasks');
        setUser(userRes.data);
        setEditName(userRes.data.name);
        setTasks(tasksRes.data);
      } catch (err) {
        console.error('Greška prilikom učitavanja podataka', err);
      }
    };

    fetchData();
  }, []);

  const today = new Date();
  const completed = tasks.filter(t => t.completed).length;
  const overdue = tasks.filter(t => !t.completed && new Date(t.due_date) < today).length;
  const inProgress = tasks.length - completed - overdue;

  const handleSaveName = async () => {
    try {
      await api.get('/sanctum/csrf-cookie');
      const res = await api.put('/profile', { name: editName });
      setUser(res.data.user);
      setMessage('Ime uspešno ažurirano');
      setTimeout(() => {
        setMessage('');
        setShowEdit(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      setMessage('Greška prilikom izmene imena');
    }
  };

  const handleSavePassword = async () => {
    try {
      await api.get('/sanctum/csrf-cookie'); // bitno za 419 fix
      await api.put('/profile/password', {
        current_password: passwordForm.current,
        new_password: passwordForm.new,
      });
      setMessage('Lozinka uspešno promenjena');
      setPasswordForm({ current: '', new: '' });
      setTimeout(() => {
        setMessage('');
        setShowPassword(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 422) {
        setMessage(err.response.data.message || 'Pogrešna trenutna lozinka');
      } else {
        setMessage('Greška pri promeni lozinke');
      }
    }
  };

  if (!user) return <div className="profile-wrapper"></div>;

  return (
    <div className="profile-wrapper">
      <h2 className="profile-title">Moj profil</h2>

      <div className="profile-card">
        <div className="profile-avatar">
          <img src="https://www.w3schools.com/howto/img_avatar.png" alt="avatar" />
        </div>
        <div className="profile-data">
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-box">
          <h3>{completed}</h3>
          <p>Završeno</p>
        </div>
        <div className="stat-box">
          <h3>{inProgress}</h3>
          <p>U toku</p>
        </div>
        <div className="stat-box">
          <h3>{overdue}</h3>
          <p>Zakasnelo</p>
        </div>
      </div>

      <div className="profile-actions">
        <button onClick={() => setShowEdit(true)}>Izmeni ime</button>
        <button onClick={() => setShowPassword(true)}>Promeni lozinku</button>
      </div>

      {showEdit && (
        <div className="profile-modal-overlay">
          <div className="profile-modal">
            <h3>Izmena imena</h3>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="modal-input"
            />
            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSaveName}>Sačuvaj</button>
              <button className="cancel-btn" onClick={() => setShowEdit(false)}>Otkaži</button>
            </div>
            {message && <p>{message}</p>}
          </div>
        </div>
      )}

      {showPassword && (
        <div className="profile-modal-overlay">
          <div className="profile-modal">
            <h3>Promena lozinke</h3>
            <input
              type="password"
              name="current"
              value={passwordForm.current}
              placeholder="Trenutna lozinka"
              className="modal-input"
              onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
            />
            <input
              type="password"
              name="new"
              value={passwordForm.new}
              placeholder="Nova lozinka"
              className="modal-input"
              onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
            />
            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSavePassword}>Sačuvaj</button>
              <button className="cancel-btn" onClick={() => setShowPassword(false)}>Otkaži</button>
            </div>
            {message && <p>{message}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
