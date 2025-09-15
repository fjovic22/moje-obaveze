import { useState, useEffect } from 'react';
import api from '../axios';
import '../styles/tasks.css';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    due_date: '',
    due_time: '',
    subject_id: '',
    type: 'task',
  });
  const [subjects, setSubjects] = useState([]);
  const [message, setMessage] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await api.get('/subjects');
      setSubjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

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

      const due_datetime = `${form.due_date} ${form.due_time || '02:00'}`;

      await api.post('/tasks', {
        ...form,
        due_date: due_datetime,
      }, {
        headers: { 'X-XSRF-TOKEN': decodeURIComponent(csrf) },
      });

      setMessage('Zadatak dodat!');
      setForm({
        title: '',
        description: '',
        due_date: '',
        due_time: '',
        subject_id: '',
        type: 'task',
      });
      fetchTasks();
    } catch (err) {
      console.error(err);
      setMessage('Greška pri dodavanju zadatka.');
    }
  };

  const handleDelete = async (id) => {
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

      await api.delete(`/tasks/${id}`, {
        headers: { 'X-XSRF-TOKEN': decodeURIComponent(csrf) },
      });

      setMessage('Zadatak obrisan!');
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSubjects();
    fetchTasks();
  }, []);

  const getBadgeClass = (type) => {
    switch (type) {
      case 'task': return 'badge-task';
      case 'class': return 'badge-class';
      case 'exam': return 'badge-exam';
      case 'colloquium': return 'badge-colloquium';
      default: return 'badge-secondary';
    }
  };

  return (
    <div className="tasks-container">
      <form onSubmit={handleSubmit} className="task-form">
        <input name="title" placeholder="Naslov" value={form.title} onChange={handleChange} />
        <input name="description" placeholder="Opis" value={form.description} onChange={handleChange} />
        <input name="due_date" type="date" value={form.due_date} onChange={handleChange} />
        <input name="due_time" type="time" value={form.due_time} onChange={handleChange} />
        <select name="subject_id" value={form.subject_id} onChange={handleChange}>
          <option value="">Odaberi predmet</option>
          {subjects.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="task">Zadatak</option>
          <option value="class">Čas</option>
          <option value="exam">Ispit</option>
          <option value="colloquium">Kolokvijum</option>
        </select>
        <button type="submit">+ Dodaj zadatak</button>
      </form>

      {message && <div className="task-message">{message}</div>}

        <h4 className='task-list-title'>Lista taskova</h4>
      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task-card">
            <div>
              <strong>{task.title}</strong> – {task.description}<br />
              <small>{task.due_date} | Predmet: {task.subject?.name}</small>
            </div>
            <div className="task-controls">
              <span className={`badge ${getBadgeClass(task.type)}`}>{task.type}</span>
              <button onClick={() => handleDelete(task.id)}>Obriši</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;
