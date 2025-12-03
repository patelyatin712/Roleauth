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
  const token = localStorage.getItem("accessToke");
  const user = JSON.parse(localStorage.getItem("loggedUser"))?.role;

  const redirectByRole = () => {
    if (user === "admin") return "/home";
    if (user === "user") return "/userhome";
    return "/login";
  };

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route
          path="/login"
          element={!token ? <Login /> : <Navigate to={redirectByRole()} />}
        />
        <Route
          path="/register"
          element={
            !token ? <RegisterPage /> : <Navigate to={redirectByRole()} />
          }
        />
        <Route element={<AuthGuard allowedRole="admin" />}>
          <Route path="/home" element={<Home />} />
        </Route>
        <Route element={<AuthGuard allowedRole="user" />}>
          <Route path="/userhome" element={<UserDashboard />} />
        </Route>
        <Route path="/login" element={<Navigate to={redirectByRole()} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
