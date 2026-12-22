
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
    name: Yup.string()
        .min(3, "Minimum 3 characters required")
        .required("Name is required"),

    email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

    password: Yup.string()
        .min(6, "Minimum 6 characters required")
        .required("Password is required")
});

export default function Controlled() {
    return (
        <div className="container mt-5">
            <div className="card shadow p-4 mx-auto" style={{ maxWidth: "450px" }}>
                <h2 className="text-center mb-4">Student Registration</h2>

                <Formik
                    initialValues={{ name: "", email: "", password: "" }}
                    validationSchema={validationSchema}
                    onSubmit={(values, { resetForm }) => {
                        alert("Registration Successful!");
                        console.log(values);
                        resetForm();
                    }}
                >
                    <Form>
                        <div className="mb-3">
                            <label className="form-label">Name</label>
                            <Field name="name" className="form-control" placeholder="Enter name" />
                            <ErrorMessage name="name" component="div" className="text-danger" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <Field name="email" type="email" className="form-control" placeholder="Enter email" />
                            <ErrorMessage name="email" component="div" className="text-danger" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <Field name="password" type="password" className="form-control" placeholder="Enter password" />
                            <ErrorMessage name="password" component="div" className="text-danger" />
                        </div>

                        <button type="submit" className="btn btn-success w-100">
                            Register
                        </button>
                    </Form>
                </Formik>
            </div>
        </div>
    );
}
