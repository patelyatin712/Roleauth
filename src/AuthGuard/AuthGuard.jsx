import { Navigate, Outlet } from "react-router-dom";

const AuthGuard = ({ allowedRole }) => {
  debugger;
  const token = localStorage.getItem("accessToke");
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (allowedRole && user?.role != allowedRole) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default AuthGuard;
