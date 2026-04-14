import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h1>Página no encontrada</h1>
      <p>La ruta que intentas visitar no existe dentro de la aplicación.</p>
      <Link className="back-link" to="/">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NotFound;
