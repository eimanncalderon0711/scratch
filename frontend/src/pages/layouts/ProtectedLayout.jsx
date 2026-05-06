import axios from "axios";
import React from "react";
import { Navigate, NavLink, Outlet, useNavigate } from "react-router";

const ProtectedLayout = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  if (!token) {
    return <Navigate to={"login"} />;
  }

  const handleLogout = async () => {

    await axios.post('http://localhost:8000/auth/token/logout/', {}, {
        headers: { 'Authorization': `Token ${token} ` }
    })

    localStorage.clear();

    navigate('/login');
  }


  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <div className="navbar bg-base-200 text-primary-content flex justify-between">
          <button className="btn btn-ghost text-xl">daisyUI</button>
          <div className="flex gap-5 mr-5 items-center">
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "text-white font-bold" : " font-bold")}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/profile"
              className={({ isActive }) => (isActive ? "text-white font-bold" : " font-bold")}
            >
              Profile
            </NavLink>

            <button className="btn btn-error" onClick={handleLogout}>
                Logout
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 flex">
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedLayout;
