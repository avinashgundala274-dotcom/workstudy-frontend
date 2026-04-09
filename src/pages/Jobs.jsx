import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8082/jobs")   // ⚠️ your backend port
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Available Jobs</h2>

      <div className="row">
        {jobs.map((job) => (
          <div className="col-md-4" key={job.id}>
            <div className="card p-3 shadow mb-3">
              <h5>{job.title}</h5>
              <p>{job.hours}</p>

              <Link
                className="btn btn-success"
                to="/apply"
                state={{ jobTitle: job.title }}
              >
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