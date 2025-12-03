import { Formik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../store/loginSlice";
import { roleDashboardMap } from "./RoleBaseDashboard";
function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const schema = Yup.object().shape({
    email: Yup.string()
      // .matches(
      //   /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      //   "Invalid email format"
      // )
      .required("Email or user name is a required field"),
    // .email("Invalid email format"),
    password: Yup.string()
      .required("Password is a required field")
      .min(8, "Password must be at least 8 characters"),
  });

  const handleLogin = (values) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === values.email.toLowerCase() &&
        u.password === values.password
    );

    if (found) {
      // localStorage.setItem("loggedUser", JSON.stringify(found));
      // localStorage.setItem("accessToke", "123");
      dispatch(
        setUser({
          user: found,
          token: "123",
        })
      );
      toast.success("User Loged in successfully");
      const role = found.role.toLowerCase();
      const route = roleDashboardMap[role];
      navigate(route);
    } else {
      toast.error("Invalid username and password");
    }
  };

  return (
    <>
      <Formik
        validationSchema={schema}
        initialValues={{ email: "", password: "" }}
        onSubmit={(values) => {
          handleLogin(values);
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => (
          <div className="login">
            <div className="form">
              <form noValidate onSubmit={handleSubmit}>
                <span>Login</span>
                <input
                  type="email"
                  name="email"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  placeholder="Enter email id / username"
                  className="form-control inp_text"
                  id="email"
                />
                <p className="error">
                  {errors.email && touched.email && errors.email}
                </p>
                {/* <span>Password</span> */}
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.password}
                  placeholder="Enter password"
                  className="form-control"
                />
                <span>
                  {" "}
                  <button
                    className="password-containe"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </span>

                <p className="error">
                  {errors.password && touched.password && errors.password}
                </p>
                <button type="submit" className="btn">
                  Login
                </button>
              </form>
              <button className="btn" onClick={() => navigate("/register")}>
                Regsiter
              </button>
            </div>
          </div>
        )}
      </Formik>
    </>
  );
}
export default Login;
