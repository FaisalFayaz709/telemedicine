import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 text-danger">401</h1>
      <h2 className="mb-4">Unauthorized Access</h2>
      <p className="lead mb-4">
        You don't have permission to access this page.
      </p>
      <Link to="/" className="btn btn-primary">
        Return to Home
      </Link>
    </div>
  );
};

export default Unauthorized; 