import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { getSchoolData } from "../../services/schoolService";

function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const school = getSchoolData();

    if (!school) {
      alert("No school registered yet");
      return;
    }

    if (
      username === school.username &&
      password === school.password
    ) {
      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur p-8 shadow-2xl">

        <h1 className="text-3xl font-bold">
          Login
        </h1>

        <p className="mt-2 text-slate-400">
          Access your school dashboard.
        </p>

        <div className="mt-8 space-y-4">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="w-full p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full p-3 rounded-lg bg-slate-950 border border-slate-700 focus:outline-none focus:border-blue-500"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-500 transition-all p-3 rounded-xl font-semibold"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;