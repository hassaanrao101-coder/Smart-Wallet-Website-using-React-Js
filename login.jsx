import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleLastNameChange = (e) => {
    const value = e.target.value.replace(/[^A-Za-z]/g, "");
    setLastName(value);
    setErrors((prev) => ({ ...prev, lastName: "" }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({ ...prev, password: "" }));
  };

  const handleLogin = () => {
    const newErrors = {};

    if (!lastName) newErrors.lastName = "Last name is required.";
    if (!password) newErrors.password = "Password is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const matchedUser = users.find(
      (u) => u.lastname === lastName && u.password === password
    );

    if (matchedUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
      navigate("/Camera");
    } else {
      setErrors({ general: "Incorrect last name or password." });
    }
  };


  return (
    <div className="bg-purple-800 flex items-center justify-center min-h-screen">
      <div className="w-[450px] bg-white rounded-xl shadow-md mt-20 p-6">
        <h1 className="text-4xl font-bold text-center mb-6">Log in</h1>

        <div>
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={handleLastNameChange}
            className="w-full p-2 bg-gray-100 text-gray-900 rounded-md border border-gray-300"
          />
          {errors.lastName && (
            <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
          )}
        </div>

        <div className="mt-4">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={handlePasswordChange}
            className="w-full p-2 bg-gray-100 text-gray-900 rounded-md border border-gray-300"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

      
        {errors.general && (
          <p className="text-red-500 text-sm mt-3 text-center">
            {errors.general}
          </p>
        )}

        <button
          onClick={handleLogin}
          className="bg-blue-400 text-white w-full h-12 rounded-md mt-6"
        >
          Log in
        </button>

        <div className="flex justify-center mt-4 text-sm">
          <p>Don't have an account?</p>
          <Link to="/signup" className="ml-1 text-blue-600 hover:underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
