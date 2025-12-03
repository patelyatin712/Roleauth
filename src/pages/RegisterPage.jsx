import { Field, Formik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { toast } from "react-toastify";
import { useState } from "react";
function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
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
    role: Yup.string().required("Select role"),
  });

  const handleLogin = async (values) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(values);

    localStorage.setItem("users", JSON.stringify(users));
    toast.success("User Register successfully");
    navigate("/login");
  };

  return (
    <>
      <>
        <Formik
          validationSchema={schema}
          initialValues={{ email: "", password: "", role: "user" }}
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
                  <span>Register</span>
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
                  <Field
                    name="role"
                    as="select"
                    onBlur={handleBlur}
                    className="form-control inp_text"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </Field>
                  <p className="error">
                    {errors.role && touched.role && errors.role}
                  </p>

                  <button className="btn" type="submit">
                    Register
                  </button>
                </form>
                <button
                  type="button"
                  className="btn"
                  onClick={() => navigate("/login")}
                >
                  Go back Login
                </button>
              </div>
            </div>
          )}
        </Formik>
      </>
    </>
  );
}
export default RegisterPage;
