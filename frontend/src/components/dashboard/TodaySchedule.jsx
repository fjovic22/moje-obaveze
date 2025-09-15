import { useEffect, useState } from 'react';
import api from '../../axios';

function TodaySchedule() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTodayTasks = async () => {
      try {
        const res = await api.get('/tasks');
        const today = new Date().toISOString().split('T')[0];
        const filtered = res.data.filter(task => task.due_date.split(" ")[0] === today);
        setTasks(filtered);
      } catch (err) {
        console.error('Greška pri dohvatu današnjih zadataka:', err);
      }
    };

    fetchTodayTasks();
  }, []);

  return (
    <div className="dashboard-box">
      <h4>Današnji raspored</h4>
      <div className="today-schedule-list">
        {tasks.length === 0 ? (
          <div className="today-item empty">Nema zakazanih stavki za danas.</div>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="today-card">
              <div className="today-time">{formatTime(task.due_date)}</div>
              <div className="today-details">
                <div className="today-title">{task.title}</div>
                {task.subject && (
                  <div className="today-subject">{task.subject.name}</div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function formatTime(dateStr) {
  try {
    const date = new Date(dateStr);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'N/A';
  }
}

export default TodaySchedule;
