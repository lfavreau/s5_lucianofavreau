import { graphql, http, HttpResponse } from 'msw';

const events = [
  {
    id: 'ev-101',
    name: 'Noche de Jazz',
    date: '2026-05-09',
    venue: 'Centro Cultural Alameda',
    category: 'Conciertos',
    organizer: 'Producciones Jazz',
    attendees: 200,
    description:
      'Una velada de jazz con bandas nacionales e invitados internacionales.'
  },
  {
    id: 'ev-102',
    name: 'Seminario de Innovación Educativa',
    date: '2026-05-16',
    venue: 'Univeridad Católica',
    category: 'Conferencias',
    organizer: 'Educa Futuro',
    attendees: 120,
    description:
      'Encuentro para discutir tendencias, tecnología y aprendizaje en la era de la información.'
  },
  {
    id: 'ev-103',
    name: 'Laboratorio de Fotografía Urbana',
    date: '2026-05-23',
    venue: 'GAM',
    category: 'Talleres',
    organizer: 'Colectivo Fotos',
    attendees: 25,
    description:
      'Taller de técnicas de composición, luz natural y narrativa visual en escenarios urbanos.'
  },
  {
    id: 'ev-104',
    name: 'Festival Sabores del Mundo',
    date: '2026-06-06',
    venue: 'Parque O Higgins',
    category: 'Festivales',
    organizer: 'Ruta Gastronómica Chile',
    attendees: 1000,
    description:
      'Festival al aire libre con cocina, degustaciones culturales de distintas regiones.'
  },
  {
    id: 'ev-105',
    name: 'Encuentro de Diseño Digital',
    date: '2026-06-20',
    venue: 'Costanera Center',
    category: 'Conferencias',
    organizer: 'Estudio Trama',
    attendees: 200,
    description:
      'Jornada dedicada a UX, interfaces y frontend.'
  }
];

const listEvents = events.map(({ id, name, date, venue, category }) => ({
  id,
  name,
  date,
  venue,
  category
}));

export const handlers = [
  http.get('/api/events', ({ request }) => {
    const url = new URL(request.url);
    const mode = url.searchParams.get('mode');

    if (mode === 'error') {
      return HttpResponse.json(
        { message: 'No fue posible obtener el listado de eventos.' },
        { status: 500 }
      );
    }

    if (mode === 'empty') {
      return HttpResponse.json([], { status: 200 });
    }

    return HttpResponse.json(listEvents, { status: 200 });
  }),
  graphql.query('GetEventById', ({ variables }) => {
    const { id } = variables;
    const event = events.find((item) => item.id === id);

    if (id === 'error') {
      return HttpResponse.json({
        errors: [{ message: 'No fue posible cargar el detalle del evento.' }]
      });
    }

    return HttpResponse.json({
      data: {
        event: event || null
      }
    });
  })
];
