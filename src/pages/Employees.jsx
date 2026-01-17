import { useEffect, useState } from "react";
import { getEmployees, addEmployee, deleteEmployee } from "../api/employeeApi";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    employeeId: "",
    fullName: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        setLoading(true);
        const res = await getEmployees();
        setEmployees(res.data);
      } catch (err) {
        console.error("Failed to load employees", err);
      } finally {
        setLoading(false);
      }
    };

    loadEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addEmployee(form);
    setForm({
      employeeId: "",
      fullName: "",
      email: "",
      department: "",
    });

    const res = await getEmployees();
    setEmployees(res.data);
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    const res = await getEmployees();
    setEmployees(res.data);
  };

  if (loading) return <Loader />;

  return (
    <>
      <h3>Employees</h3>

      <form className="card p-3 mb-4" onSubmit={handleSubmit}>
        <div className="row g-2">
          <input
            className="form-control col"
            placeholder="Employee ID"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            required
          />
          <input
            className="form-control col"
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
          />
          <input
            className="form-control col"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            className="form-control col"
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />
          <button className="btn btn-primary col">Add</button>
        </div>
      </form>

      {employees.length === 0 ? (
        <EmptyState message="No employees found" />
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {employees.map((e) => (
              <tr key={e._id}>
                <td>{e.employeeId}</td>
                <td>{e.fullName}</td>
                <td>{e.email}</td>
                <td>{e.department}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(e._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
