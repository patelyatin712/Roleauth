import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import RegisterPage from "./pages/RegisterPage";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/Home";
import { ToastContainer } from "react-toastify";
import UserDashboard from "./pages/UserDashboard";
import UserEdit from "./pages/UserEdit";
import AuthGuard from "./AuthGuard/AuthGuard";

function App() {
  const [count, setCount] = useState(0);
  const token = localStorage.getItem("accessToke");
  return (
    <>
      <ToastContainer />
      {/* <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/useredit/:name" element={<UserEdit />} />
      </Routes> */}

      <Routes>
        <Route
          path="/login"
          element={token ? <Navigate to="/home" /> : <Login />}
        />
        <Route
          path="/register"
          element={token ? <Navigate to="/home" /> : <RegisterPage />}
        />
        <Route element={<AuthGuard />}>
          <Route path="/home" element={<Home />} />
          <Route path="/useredit/:name" element={<UserEdit />} />
        </Route>
        <Route
          path="/"
          element={token ? <Navigate to="/home" /> : <Navigate to="/login" />}
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
