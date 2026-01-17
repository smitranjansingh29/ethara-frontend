import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";
import { markAttendance, getAttendanceByEmployee } from "../api/attendanceApi";

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [records, setRecords] = useState([]);

  useEffect(() => {
    getEmployees().then((res) => setEmployees(res.data));
  }, []);

  const loadAttendance = async (id) => {
    setSelectedEmployee(id);
    const res = await getAttendanceByEmployee(id);
    setRecords(res.data);
  };

  const submitAttendance = async (status) => {
    await markAttendance({
      employeeId: selectedEmployee,
      date: new Date(),
      status,
    });
    loadAttendance(selectedEmployee);
  };

  return (
    <>
      <h3>Attendance</h3>

      <select
        className="form-select mb-3"
        onChange={(e) => loadAttendance(e.target.value)}
      >
        <option>Select Employee</option>
        {employees.map((e) => (
          <option key={e._id} value={e._id}>
            {e.fullName}
          </option>
        ))}
      </select>

      {selectedEmployee && (
        <>
          <button
            className="btn btn-success me-2"
            onClick={() => submitAttendance("Present")}
          >
            Present
          </button>
          <button
            className="btn btn-danger"
            onClick={() => submitAttendance("Absent")}
          >
            Absent
          </button>

          <table className="table mt-3">
            <thead>
              <tr>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r, i) => (
                <tr key={i}>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </>
  );
}
