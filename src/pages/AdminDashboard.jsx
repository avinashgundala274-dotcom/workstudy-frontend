import { useEffect, useState } from "react";

function AdminDashboard() {
  const [applications, setApplications] = useState([]);
  const [title, setTitle] = useState("");
  const [hours, setHours] = useState("");

  useEffect(() => {
    fetch("http://localhost:8082/applications")
      .then(res => res.json())
      .then(data => setApplications(data));
  }, []);

  // ✅ ADD JOB
  const addJob = () => {
    fetch("http://localhost:8082/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, hours }),
    })
      .then(() => {
        alert("Job Added!");
        setTitle("");
        setHours("");
      });
  };

  // ✅ UPDATE STATUS
  const updateStatus = (id, status) => {
    fetch(`http://localhost:8082/applications/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    })
      .then(() => {
        alert("Updated!");
        window.location.reload();
      });
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      {/* 🔥 ADD JOB FORM */}
      <div className="card p-3 mb-4">
        <h5>Add Job</h5>

        <input
          className="form-control mb-2"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Hours (e.g. 10 hrs/week)"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
        />

        <button className="btn btn-primary" onClick={addJob}>
          Add Job
        </button>
      </div>

      {/* 🔥 APPLICATION TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Job</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>{app.studentName}</td>
              <td>{app.jobTitle}</td>
              <td>{app.status}</td>
              <td>
                <button
                  className="btn btn-success btn-sm m-1"
                  onClick={() => updateStatus(app.id, "Approved")}
                >
                  Approve
                </button>

                <button
                  className="btn btn-danger btn-sm m-1"
                  onClick={() => updateStatus(app.id, "Rejected")}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;