import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must have at least 3 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must have at least 6 characters")
    .required("Password is required")
});

export default function StudentForm() {
  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        password: ""
      }}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
        alert("Registration Successful!");
        console.log(values);
        resetForm();
      }}
    >
      <Form>
        <h2>Student Registration</h2>

        {/* Name */}
        <div>
          <label>Name</label>

          <Field
            name="name"
            type="text"
            placeholder="Enter your name"
          />

          <ErrorMessage
            name="name"
            component="div"
          />
        </div>

        <br />

        {/* Email */}
        <div>
          <label>Email</label>

          <Field
            name="email"
            type="email"
            placeholder="Enter your email"
          />

          <ErrorMessage
            name="email"
            component="div"
          />
        </div>

        <br />

        {/* Password */}
        <div>
          <label>Password</label>

          <Field
            name="password"
            type="password"
            placeholder="Enter your password"
          />

          <ErrorMessage
            name="password"
            component="div"
          />
        </div>

        <br />

        <button type="submit">
          Register
        </button>
      </Form>
    </Formik>
  );
}