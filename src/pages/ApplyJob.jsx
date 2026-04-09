import { useLocation } from "react-router-dom";

function ApplyJob() {
  const location = useLocation();
  const jobTitle = location.state?.jobTitle;

  const applyJob = () => {
    fetch("http://localhost:8082/applications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentName: "Vamsi",
        jobTitle: jobTitle,
      }),
    })
      .then(res => res.json())
      .then(() => alert("Applied Successfully!"))
      .catch(err => console.log(err));
  };

  return (
    <div className="container mt-4">
      <h2>Apply for Job</h2>
      <p><b>Job:</b> {jobTitle}</p>

      <button className="btn btn-primary" onClick={applyJob}>
        Confirm Apply
      </button>
    </div>
  );
}

export default ApplyJob;