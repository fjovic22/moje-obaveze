import { useEffect, useState } from 'react';
import api from '../../axios';
import '../../styles/quickAddTask.css';

function QuickAddTask({ onTaskAdded }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [type, setType] = useState('task');
  const [message, setMessage] = useState('');
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getBadgeClass = (type) => {
    switch (type) {
      case 'task': return 'badge-task';
      case 'class': return 'badge-class';
      case 'exam': return 'badge-exam';
      case 'colloquium': return 'badge-colloquium';
      default: return 'badge-secondary';
    }
  };

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const res = await api.get('/subjects');
        setSubjects(res.data);
        if (res.data.length > 0) {
          setSelectedSubject(res.data[0].id);
        }
      } catch (err) {
        console.error('Greška pri dohvatu predmeta:', err);
      }
    };

    fetchSubjects();
    fetchTasks();
  }, []);

  const handleSubmit = async () => {
    if (!title || !dueDate || !selectedSubject || !type) {
      alert('Popuni sva polja!');
      return;
    }

    try {
      const csrf = document.cookie
        .split('; ')
        .find(row => row.startsWith('XSRF-TOKEN='))
        ?.split('=')[1];

      if (!csrf) {
        setMessage('CSRF token nije pronađen');
        return;
      }

      await api.post('/tasks', {
        title,
        description: '',
        due_date: dueDate,
        subject_id: selectedSubject,
        type,
      }, {
        headers: { 'X-XSRF-TOKEN': decodeURIComponent(csrf) },
      });

      setTitle('');
      setDueDate('');
      setType('task');
      setMessage('Zadatak dodat!');
      fetchTasks();
      if (typeof onTaskAdded === 'function') onTaskAdded();
    } catch (err) {
      console.error('Greška pri dodavanju zadatka:', err);
      setMessage('Greška pri dodavanju zadatka.');
    }
  };

  const setToday = () => {
    const today = new Date().toISOString().split('T')[0];
    setDueDate(today);
  };

  const setTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDueDate(tomorrow.toISOString().split('T')[0]);
  };

  return (
    <div className="dashboard-box">
      <div className="quickadd-box">
        <div className="quickadd-input-wrapper">
          <input
            type="text"
            placeholder="Brzo dodaj zadatak..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={handleSubmit}>+</button>
        </div>

        <div className="quickadd-options">
          <select value={selectedSubject} onChange={(e) => setSelectedSubject(e.target.value)} className="chip">
            {subjects.length === 0 ? (
              <option value="">Nema predmeta</option>
            ) : (
              subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))
            )}
          </select>

          <button className="chip" onClick={setToday}>Danas</button>
          <button className="chip" onClick={setTomorrow}>Sutra</button>

          <input
            type="datetime-local"
            className="chip date-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <select value={type} onChange={(e) => setType(e.target.value)} className="chip">
            <option value="task">Zadatak</option>
            <option value="exam">Ispit</option>
            <option value="class">Predavanje</option>
            <option value="colloquium">Kolokvijum</option>
          </select>
        </div>

        {message && <p className="message">{message}</p>}

        <div className="task-list-2">
          {tasks.map(task => (
            <div key={task.id} className="task-card">
              <div>
                <strong>{task.title}</strong> – {task.description}<br />
                <small>{task.due_date} | Predmet: {task.subject?.name}</small>
              </div>
              <div className="task-controls">
                <span className={`badge ${getBadgeClass(task.type)}`}>{task.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuickAddTask;
