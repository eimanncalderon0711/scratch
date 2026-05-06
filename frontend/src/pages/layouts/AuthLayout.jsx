import React from "react";
import { Navigate, NavLink, Outlet } from "react-router";

const AuthLayout = () => {
  const token = localStorage.getItem("token");

  if (token) {
    return <Navigate to={"/"} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <div className="navbar bg-base-200 text-primary-content flex justify-between">
          <button className="btn btn-ghost text-xl text-primary">daisyUI</button>
          <div className="flex gap-5 mr-5">
            <NavLink
              to="/login"
              className={({ isActive }) => (isActive ? "text-white" : "text-primary")}
            >
              Login
            </NavLink>
            <NavLink
              to="/register"
              className={({ isActive }) => (isActive ? "text-white" : "text-primary")}
            >
              Register
            </NavLink>
          </div>
        </div>
      </header>
      <main className="flex-1 flex">
        <Outlet />
      </main>
      <footer
        className="bg-base-200 text-black
      "
      >
        Footer
      </footer>
    </div>
  );
};

export default AuthLayout;
