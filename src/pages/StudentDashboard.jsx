import { useEffect, useState } from "react";

function StudentDashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8082/applications")
      .then(res => res.json())
      .then(data => setApplications(data));
  }, []);

  const applied = applications.length;
  const approved = applications.filter(a => a.status === "Approved").length;

  return (
    <div className="container mt-4">
      <h2>Student Dashboard</h2>

      <div className="row mb-4">
        <div className="col-md-3 card p-3 m-2">
          <h5>Applied Jobs</h5>
          <h3>{applied}</h3>
        </div>

        <div className="col-md-3 card p-3 m-2">
          <h5>Approved Jobs</h5>
          <h3>{approved}</h3>
        </div>
      </div>

      <h4>My Applications</h4>

      <table className="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Job</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>{app.studentName}</td>
              <td>{app.jobTitle}</td>
              <td>{app.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentDashboard;