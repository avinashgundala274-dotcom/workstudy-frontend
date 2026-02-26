import { Link } from "react-router-dom";

function Jobs() {

  const jobs = [
    { id: 1, title: "Library Assistant", hours: "10 hrs/week" },
    { id: 2, title: "Lab Assistant", hours: "8 hrs/week" }
  ];

  return (
    <div className="container mt-4">
      <h2>Available Jobs</h2>

      <div className="row">
        {jobs.map((job) => (
          <div className="col-md-4" key={job.id}>
            <div className="card p-3 shadow mb-3">
              <h5>{job.title}</h5>
              <p>{job.hours}</p>
              <Link className="btn btn-success" to="/apply">
                Apply
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;