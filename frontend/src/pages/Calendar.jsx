import React, { useState, useEffect } from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import api from '../axios';
import '../styles/calendar.css';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const typeColors = {
  task: '#0d6efd',
  class: '#198754',
  exam: '#dc3545',
  colloquium: '#ffc107',
};

function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [view, setView] = useState('month');

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      const events = res.data.map(task => ({
        id: task.id,
        title: `${task.title} (${task.subject?.name})`,
        start: new Date(task.due_date),
        end: new Date(task.due_date),
        type: task.type,
      }));
      setEvents(events);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const eventStyleGetter = (event) => {
    const backgroundColor = typeColors[event.type] || '#6c757d';
    return {
      style: {
        backgroundColor,
        borderRadius: '6px',
        opacity: 0.9,
        color: 'white',
        border: 'none',
        padding: '4px 8px',
      },
    };
  };

  return (
    <div className="calendar-container">
      <h2>Kalendar</h2>

      <div className="view-switch">
        <button onClick={() => setView('month')}>Mesec</button>
        <button onClick={() => setView('week')}>Nedelja</button>
        <button onClick={() => setView('day')}>Dan</button>
      </div>

      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        view={view}
        onView={(v) => setView(v)}
        style={{ height: 600, marginTop: 20 }}
        eventPropGetter={eventStyleGetter}
        messages={{
          month: 'Mesec',
          week: 'Nedelja',
          day: 'Dan',
        }}
      />
    </div>
  );
}

export default CalendarPage;
