import { useEffect, useState } from 'react';
import api from '../../axios';

function UpcomingExams() {
  const [exams, setExams] = useState([]);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await api.get('/tasks');
        const now = new Date().toISOString().split('T')[0];
        const filtered = res.data.filter(task =>
          task.type === 'exam' &&
          task.due_date.split(' ')[0] >= now
        );
        filtered.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
        setExams(filtered.slice(0, 3));
      } catch (err) {
        console.error('Greška pri dohvatu ispita:', err);
      }
    };

    fetchExams();
  }, []);

  return (
    <div className="dashboard-box">
      <h4>Predstojeći ispiti</h4>

      <div className="exam-list">
        {exams.length === 0 ? (
          <div className="exam-item empty">Nema zakazanih ispita.</div>
        ) : (
          exams.map((exam) => (
            <div key={exam.id} className="exam-item">
              <div className="exam-title">{exam.title}</div>
              <div className="exam-sub">
                {exam.subject?.name} – {formatDateTime(exam.due_date)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function formatDateTime(dateStr) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: '2-digit',
    }) + ' • ' + d.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'N/A';
  }
}

export default UpcomingExams;
