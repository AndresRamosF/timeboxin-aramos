import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";

const Login = () => {
  const { user } = useAuth();
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="page login-page">
      <LoginForm />
    </div>
  );
};

export default Login;
