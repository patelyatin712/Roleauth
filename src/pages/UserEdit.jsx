import { Field, Formik } from "formik";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
function UserEdit({ userData, OnUpdated }) {
  const [showPassword, setShowPassword] = useState(false);

  const schema = Yup.object().shape({
    email: Yup.string()
      // .matches(
      //   /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      //   "Invalid email format"
      // )
      .required("Email is a required field"),
    // .email("Invalid email format"),
    password: Yup.string()
      .required("Password is a required field")
      .min(8, "Password must be at least 8 characters"),
  });

  return (
    <>
      <>
        <Formik
          validationSchema={schema}
          initialValues={{
            email: userData.email || "",
            password: userData.password || "",
            role: userData.role,
          }}
          onSubmit={(values) => {
            OnUpdated(userData, values);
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
                  <span>Edit</span>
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
                  <Field disabled={userData} name="role" as="select">
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </Field>
                  <p className="error">
                    {errors.role && touched.role && errors.role}
                  </p>
                  <button className="btn" type="submit">
                    Updated
                  </button>
                </form>
              </div>
            </div>
          )}
        </Formik>
      </>
    </>
  );
}
export default UserEdit;
