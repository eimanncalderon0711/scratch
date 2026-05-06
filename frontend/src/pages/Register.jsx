import React, { useState } from "react";
import { NavLink } from "react-router";
import axios from "axios";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!username) newErrors.username = "Username is required";
    if (username && username.length < 3)
      newErrors.username = "Username must be at least 3 characters long";
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    if (password && password.length < 8)
      newErrors.password = "Password must be at least 8 characters long";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    const response = await axios.post("http://127.0.0.1:8000/auth/users/", {
      username,
      email,
      password,
    });

    console.log(response);

    alert("Check your email for activation");
  };

  return (
    <div className="flex-1 flex justify-center items-center">
      <div className="card bg-base-300 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <fieldset className="fieldset">
            <label className="label">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setErrors((prev) => ({ ...prev, username: "" }));
              }}
              className={`input w-full ${errors.username ? "input-error" : ""}`}
              placeholder="Username"
            />

            {errors.username && (
              <p className="text-error">{errors.username}</p>
            )}

            <label className="label">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: "" }));
              }}
              className="input w-full"
              placeholder="Email"
            />
            {errors.email && <p className="text-error">{errors.email}</p>}

            <label className="label">Password</label>
            <div className="flex items-center relative">
              <input
                type={`${showPassword ? "password" : "text"}`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (e.target.value.length < 8) {
                    setErrors((prev) => ({
                      ...prev,
                      password: "Password must be at least 8 characters long",
                    }));
                  } else {
                    setErrors((prev) => ({ ...prev, password: "" }));
                  }
                }}
                className={`input w-full ${errors.password ? "input-error" : ""}`}
                placeholder="Password"
              />
              {!showPassword ? (
                <FaRegEyeSlash
                  size={16}
                  className="absolute right-8 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                />
              ) : (
                <FaRegEye
                  size={15}
                  className="absolute right-8 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                />
              )}
            </div>
            <div>
              {errors.password && <p className="text-error">{errors.password}</p>}
              <NavLink to={"/login"} className="link link-hover">
                Already have account?
              </NavLink>
            </div>
            <button className="btn btn-primary mt-4" onClick={handleRegister}>
              Register
            </button>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default Register;
