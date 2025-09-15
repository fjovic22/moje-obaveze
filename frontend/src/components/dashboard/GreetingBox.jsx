import { useEffect, useState } from 'react';
import api from '../../axios';

function GreetingBox() {
  const [tasksToday, setTasksToday] = useState(0);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        await api.get('/sanctum/csrf-cookie');
        const res = await api.get('/dashboard-summary');
        setTasksToday(res.data.tasks_today ?? 0);
      } catch (err) {
        console.error('Greška u GreetingBox:', err);
      }
    };

    fetchSummary();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Dobro jutro.';
    if (hour < 18) return 'Dobar dan.';
    return 'Dobro veče.';
  };

  return (
    <div className="dashboard-box gradient-box">
      <h3>{getGreeting()}</h3>
      <p>Imate {tasksToday} zadatak{tasksToday !== 1 ? 'a' : ''} za danas.</p>
    </div>
  );
}

export default GreetingBox;
