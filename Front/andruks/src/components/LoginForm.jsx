import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // The backend API should already be running (e.g. at http://localhost:3000).
    // Replace the URL below with the actual endpoint from your Nest server.
    try {
      const resp = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!resp.ok) {
        let errMsg = "Credenciales inválidas";
        try {
          const txt = await resp.text();
          if (txt) errMsg = txt;
        } catch {}
        throw new Error(errMsg);
      }

      const data = await resp.json();
      // assuming the API returns an object with user info
      login(data.user?.email || email);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert(`Error al iniciar sesión: ${err.message}`);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Iniciar Sesión</h2>

      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Entrar</button>
      <small style={{ color: "#555" }}>
        Usa las credenciales de prueba:
        <br />
        <strong>user@example.com</strong> / <strong>secret</strong>
      </small>
    </form>
  );
};

export default LoginForm;
