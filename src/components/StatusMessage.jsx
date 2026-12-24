export const LoadingSpinner = ({ message = 'Loading social feed...' }) => {
  return (
    <div className="status-box" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
};

export const ErrorBanner = ({ message, onRetry }) => {
  return (
    <div className="status-box error-box" role="alert">
      <h3>Unable to load content</h3>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
};
