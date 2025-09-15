import { useEffect, useState } from 'react';
import api from '../../axios';

function UpcomingTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/upcoming-tasks');
        setTasks(res.data);
      } catch (err) {
        console.error('Greška pri dohvatu zadataka:', err);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="dashboard-box">
      <h4>Predstojeći zadaci</h4>
      <ul>
        {tasks.length === 0 ? (
          <p>Nema predstojećih zadataka.</p>
        ) : (
          tasks.map((task) => (
            <li key={task.id}>
              {task.title} – {new Date(task.due_date).toLocaleString([], {
                hour: '2-digit',
                minute: '2-digit',
                day: '2-digit',
                month: '2-digit',
              })}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default UpcomingTasks;
