import { useEffect, useState } from 'react';
import EventCard from './EventCard';
import LoadingMessage from './LoadingMessage';
import ErrorMessage from './ErrorMessage';

function EventList() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchEvents() {
      setIsLoading(true);
      setError('');

      try {
        const response = await fetch('/api/events');

        if (!response.ok) {
          throw new Error('No fue posible cargar el listado de eventos.');
        }

        const data = await response.json();

        if (isMounted) {
          setEvents(data);
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError.message || 'Ocurrió un error al obtener los eventos.');
          setEvents([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <LoadingMessage message="Cargando eventos disponibles..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (events.length === 0) {
    return (
      <div className="status-message status-message--empty">
        <p>No hay eventos disponibles en este momento.</p>
      </div>
    );
  }

  return (
    <section className="events-section">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Agenda activa</p>
        <h1>Eventos disponibles</h1>
        <p>
          Revisa la programación del centro de eventos y entra a cada ficha para ver
          información detallada.
        </p>
      </div>

      <div className="events-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}

export default EventList;
