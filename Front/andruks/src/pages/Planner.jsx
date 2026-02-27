import { useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import { useAuth } from "../context/AuthContext";

const Planner = () => {
  const { user } = useAuth();

  // protect route if not logged in
  if (!user) {
    return <Navigate to="/" replace />;
  }

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  const addTask = () => {
    if (!title || !time) return;

    const newTask = {
      id: Date.now(),
      title,
      time,
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setTime("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="page">
      <Navbar />

      <div className="planner">
        <h2>Planificador</h2>

        <div className="planner-form">
          <input
            type="text"
            placeholder="Actividad"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <button onClick={addTask}>Agregar</button>
        </div>

        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={deleteTask} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Planner;
