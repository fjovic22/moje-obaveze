import { useEffect, useState } from 'react';
import api from '../axios';
import ClockHeader from '../components/dashboard/ClockHeader';
import GreetingBox from '../components/dashboard/GreetingBox';
import QuickAddTask from '../components/dashboard/QuickAddTask';
import TodaySchedule from '../components/dashboard/TodaySchedule';
import UpcomingExams from '../components/dashboard/UpcomingExams';
import FocusTimerBox from '../components/dashboard/FocusTimerBox';
import '../styles/dashboard.css';

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSummary = async () => {
    try {
      await api.get('/sanctum/csrf-cookie');
      const res = await api.get('/dashboard-summary');
      setSummary(res.data);
    } catch (err) {
      console.error('Greška prilikom dohvata summary:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="dashboard-layout">
      <div className="dashboard-left">
        <div className="dashboard-box"><ClockHeader /></div>
        <div className="dashboard-box gradient-box"><GreetingBox summary={summary} /></div>
        <div className="dashboard-box"><QuickAddTask /></div>
      </div>

      <div className="dashboard-right">
        <div className="dashboard-box"><TodaySchedule /></div>
        <div className="dashboard-box"><UpcomingExams /></div>
        <div className="dashboard-box gradient-box"><FocusTimerBox /></div>
      </div>
    </div>
  );
}

export default Dashboard;
