function StudentDashboard() {
  return (
    <div className="container mt-4">
      
      <h2 className="mb-4">Student Dashboard</h2>

      {/* Summary Cards Section */}
      <div className="row">
        
        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow text-center">
            <h5>Total Work Hours</h5>
            <h3 className="text-primary">25 hrs</h3>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow text-center">
            <h5>Applied Jobs</h5>
            <h3 className="text-success">2</h3>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow text-center">
            <h5>Approved Jobs</h5>
            <h3 className="text-warning">1</h3>
          </div>
        </div>

      </div>

      {/* Work Hours Log Section */}
      <div className="mt-5">
        <h4 className="mb-3">Work Hours Log</h4>

        <table className="table table-bordered table-striped shadow">
          <thead className="table-primary">
            <tr>
              <th>Date</th>
              <th>Job Role</th>
              <th>Hours Worked</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Feb 20, 2026</td>
              <td>Library Assistant</td>
              <td>4 hrs</td>
            </tr>
            <tr>
              <td>Feb 21, 2026</td>
              <td>Library Assistant</td>
              <td>3 hrs</td>
            </tr>
            <tr>
              <td>Feb 22, 2026</td>
              <td>Lab Assistant</td>
              <td>5 hrs</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Feedback Section */}
      <div className="mt-5">
        <h4 className="mb-3">Performance Feedback</h4>
        <div className="card p-3 shadow">
          <p>
             <strong>Supervisor Feedback:</strong><br />
            Excellent punctuality and good communication skills.
            Keep up the consistent performance.
          </p>
        </div>
      </div>

    </div>
  );
}

export default StudentDashboard;