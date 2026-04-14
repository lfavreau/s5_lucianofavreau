function ErrorMessage({ message = 'Ocurrió un error inesperado.' }) {
  return (
    <div className="status-message status-message--error" role="alert">
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
