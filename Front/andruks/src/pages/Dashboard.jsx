import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { Link, Navigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();

  // redirect to login if user is not authenticated
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="page">
      <Navbar />
      <div className="dashboard">
        <h2>Bienvenido, {user?.email}</h2>

        <div className="dashboard-cards">
          <div className="card">
            <h3>Planificador</h3>
            <p>Organiza tus actividades del día.</p>
            <Link to="/planner" className="btn">
              Ir al planificador
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
