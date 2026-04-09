import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="container mt-5 text-center">
      <h2>Login</h2>

      <button
        className="btn btn-primary m-2"
        onClick={() => navigate("/student")}
      >
        Login as Student
      </button>

      <button
        className="btn btn-dark m-2"
        onClick={() => navigate("/admin")}
      >
        Login as Admin
      </button>
    </div>
  );
}

export default Login;