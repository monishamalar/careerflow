import { useState } from "react";
import App from "./App.jsx";
import api from "./services/api";

export default function Root() {
  const [register, setRegister] = useState(false);
  const [error, setError] = useState("");
  if (localStorage.getItem("token")) return <App />;

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(register ? "/auth/register" : "/auth/login", Object.fromEntries(new FormData(e.target)));
      localStorage.setItem("token", data.token);
      window.location.reload();
    } catch (err) {
      setError(err.response?.data?.message || "Cannot reach the server.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{register ? "Create your JobTrack account" : "Log in to JobTrack"}</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={submit}>
          {register && <><label>Full name</label><input name="name" required /></>}
          <label>Email</label><input name="email" type="email" required />
          <label>Password</label><input name="password" type="password" minLength={8} required />
          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={() => { setRegister(!register); setError(""); }}>
              {register ? "I have an account" : "Create account"}
            </button>
            <button className="primary-button">{register ? "Register" : "Log in"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
