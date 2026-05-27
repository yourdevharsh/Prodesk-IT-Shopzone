import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleGuestLogin = () => {
    login();
    navigate("/checkout");
  };

  return (
    <div className="login-container">
      <h2>Authentication</h2>
      <button onClick={handleGuestLogin} className="btn-primary">
        Login as Guest
      </button>
    </div>
  );
};

export default Login;
