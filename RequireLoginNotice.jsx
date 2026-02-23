import { Link } from "react-router-dom";

const RequireLoginNotice = ({ message }) => {
  return (
    <div className="alert alert-warning text-center mb-4">
      {message}
      <div className="mt-2">
        <Link to="/login" className="btn btn-danger btn-sm me-2">
          Login
        </Link>
        <Link to="/register" className="btn btn-outline-danger btn-sm">
          Register
        </Link>
      </div>
    </div>
  );
};

export default RequireLoginNotice;
