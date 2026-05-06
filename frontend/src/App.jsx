import { Route, Routes } from "react-router"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import Register from "./pages/Register"
import AuthLayout from "./pages/layouts/AuthLayout"
import ProtectedLayout from "./pages/layouts/ProtectedLayout"
import Profile from "./pages/Profile"
import Activate from "./pages/Acivate"


function App() {

  return (
    <Routes>
     
     <Route element={<ProtectedLayout/>}>
       <Route index element={<Dashboard />} />
       <Route path="profile" element={<Profile />} />
     </Route>

      <Route element={<AuthLayout/>}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="activate/:uid/:token" element={<Activate />} />
      </Route>
    </Routes>
  )
}

export default App
