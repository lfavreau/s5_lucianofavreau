function LoadingMessage({ message = 'Cargando información...' }) {
  return (
    <div className="status-message status-message--loading" role="status" aria-live="polite">
      <p>{message}</p>
    </div>
  );
}

export default LoadingMessage;
