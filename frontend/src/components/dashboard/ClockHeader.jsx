import { useEffect, useState } from 'react';

function ClockHeader() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const formatDate = (date) =>
    date.toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="dashboard-box">
      <h2 style={{ fontSize: '32px' }}>{formatTime(time)}</h2>
      <p style={{ color: '#6b7280' }}>{formatDate(time)}</p>
    </div>
  );
}

export default ClockHeader;
