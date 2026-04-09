import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <span className="navbar-brand">WorkStudy Portal</span>

      <div className="ms-auto">
        <Link className="btn btn-light me-2" to="/student">Student</Link>
        <Link className="btn btn-light me-2" to="/admin">Admin</Link>
        <Link className="btn btn-light" to="/jobs">Jobs</Link>
      </div>
    </nav>
  );
}

export default Navbar;