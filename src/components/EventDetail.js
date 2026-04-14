import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Link, useParams } from 'react-router-dom';
import LoadingMessage from './LoadingMessage';
import ErrorMessage from './ErrorMessage';

const GET_EVENT_BY_ID = gql`
  query GetEventById($id: ID!) {
    event(id: $id) {
      id
      name
      date
      venue
      category
      organizer
      attendees
      description
    }
  }
`;

function formatDate(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

function EventDetail() {
  const { id } = useParams();
  const { data, loading, error } = useQuery(GET_EVENT_BY_ID, {
    variables: { id }
  });

  if (loading) {
    return <LoadingMessage message="Cargando detalle del evento..." />;
  }

  if (error) {
    return <ErrorMessage message={error.message} />;
  }

  if (!data?.event) {
    return (
      <section className="detail-section">
        <div className="status-message status-message--empty">
          <p>El evento solicitado no existe o ya no está disponible.</p>
        </div>
        <Link className="back-link" to="/">
          Volver al listado
        </Link>
      </section>
    );
  }

  const event = data.event;

  return (
    <section className="detail-section">
      <Link className="back-link" to="/">
        Volver al listado
      </Link>

      <article className="detail-card">
        <header className="detail-card__header">
          <span className="detail-card__category">{event.category}</span>
          <h1>{event.name}</h1>
          <p>{event.description}</p>
        </header>

        <div className="detail-card__grid">
          <div className="detail-card__item">
            <span>Fecha</span>
            <strong>{formatDate(event.date)}</strong>
          </div>
          <div className="detail-card__item">
            <span>Lugar</span>
            <strong>{event.venue}</strong>
          </div>
          <div className="detail-card__item">
            <span>Organizador</span>
            <strong>{event.organizer}</strong>
          </div>
          <div className="detail-card__item">
            <span>Asistentes confirmados</span>
            <strong>{event.attendees}</strong>
          </div>
        </div>
      </article>
    </section>
  );
}

export default EventDetail;
