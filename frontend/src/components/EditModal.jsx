import { useState } from 'react';
import api from '../axios';
import '../styles/editmodal.css';

function EditModal({ user, onClose, onUpdated }) {
  const [name, setName] = useState(user.name);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    try {
      setLoading(true);
      const res = await api.put('/profile', { name });
      setMessage('Uspešno ažurirano!');
      onUpdated(res.data.user);
      setTimeout(() => {
        setMessage('');
        onClose();
      }, 1000);
    } catch (err) {
      console.error(err);
      setMessage('Došlo je do greške pri ažuriranju.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Izmeni ime</h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {message && <p className="modal-message">{message}</p>}

        <div className="modal-buttons">
          <button onClick={onClose} className="btn-secondary">Otkaži</button>
          <button onClick={handleSave} className="btn-primary" disabled={loading}>
            {loading ? 'Čuvam...' : 'Sačuvaj'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditModal;
