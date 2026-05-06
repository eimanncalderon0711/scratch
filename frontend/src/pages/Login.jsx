import axios from "axios";
import React, { useState } from "react";
import { Navigate, NavLink, useNavigate } from "react-router";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useToast } from "../context/ToastProvider";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { addToast } = useToast(); 

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8000/auth/token/login/",
        {
          username,
          password,
        }
      );

      localStorage.setItem("token", String(response.data.auth_token));

      // ✅ success toast (short)
      addToast("Login successful!", "success", 1500);

      navigate("/");
    } catch (error) {
      // ✅ error toast (longer)
      if (error.response?.status === 400) {
        addToast("Invalid username or password", "error", 2000);
      } else {
        addToast("Server error. Try again later.", "error", 2000);
      }
    }
  };

  return (
    <div className="flex-1 flex justify-center items-center">
      <div className="card bg-base-200 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <fieldset className="fieldset">
            <label className="label">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input"
              placeholder="Username"
            />

            <label className="label">Password</label>
            <div className="relative items-center justify-center">
              <input
                type={`${showPassword ? "text" : "password"}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="Password"
              />
              {!showPassword ? (
                <FaRegEye
                  size={15}
                  className="cursor-pointer absolute right-8 top-1/2 -translate-y-1/2"
                  onClick={() => setShowPassword((prev) => !prev)}
                />
              ) : (
                <FaRegEyeSlash
                  size={15}
                  className="cursor-pointer absolute right-8 top-1/2 -translate-y-1/2"
                  onClick={() => setShowPassword((prev) => !prev)}
                />
              )}
            </div>

            <div>
              <NavLink to={"/register"} className="link link-hover">
                Dont have account?
              </NavLink>
            </div>
            <button className="btn btn-primary mt-4" onClick={handleLogin}>
              Login
            </button>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default Login;
