import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          HRMS Lite
        </Link>
        <div>
          <NavLink className="btn btn-outline-light me-2" to="/">
            Dashboard
          </NavLink>
          <NavLink className="btn btn-outline-light me-2" to="/employees">
            Employees
          </NavLink>
          <NavLink className="btn btn-outline-light" to="/attendance">
            Attendance
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
