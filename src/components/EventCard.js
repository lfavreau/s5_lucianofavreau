import { Link } from 'react-router-dom';

function formatDate(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-card__content">
        <span className="event-card__category">{event.category}</span>
        <h2>{event.name}</h2>
        <ul className="event-card__meta">
          <li>
            <strong>Fecha:</strong> {formatDate(event.date)}
          </li>
          <li>
            <strong>Lugar:</strong> {event.venue}
          </li>
        </ul>
      </div>
      <Link className="event-card__link" to={`/evento/${event.id}`}>
        Ver detalle
      </Link>
    </article>
  );
}

export default EventCard;
