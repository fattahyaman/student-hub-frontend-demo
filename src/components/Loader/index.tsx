import Spinner from 'react-bootstrap/Spinner';

const Loader = () => {
  return (
    <div className="d-flex align-items-center gap-2 p-3 text-muted">
      <Spinner animation="border" size="sm" />
      <span>Loading…</span>
    </div>
  );
};
export default Loader;
