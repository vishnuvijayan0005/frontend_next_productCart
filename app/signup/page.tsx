'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../utils/baseUrl";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false); 
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); 
  const RegisterSchema = Yup.object({
   name: Yup.string()
  .required("Username is required")
  .matches(
    /^[A-Za-z][A-Za-z ]*$/, 
    "Username must start with a letter and contain only letters and spaces"
  )
  .test(
    "min-letters",
    "Username must contain at least 3 letters",
    (value) => {
      if (!value) return false;
      const lettersCount = value.replace(/[^A-Za-z]/g, "").length;
      return lettersCount >= 3;
    }
  ),
    email: Yup.string()
      .required("Email is required")
      .matches(
        /^[^\s@]+@[^\s@]{3,}\.[A-Za-z]{2,}(\.[A-Za-z]{2,})?$/,
        "Email must be in a valid format (e.g., user@example.com)"
      ),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter")
      .matches(/[a-z]/, "Must contain at least one lowercase letter")
      .matches(/[0-9]/, "Must contain at least one number")
      .required("Password is required"),
    confirmpassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
          <p className="mt-2 text-sm text-gray-500">Sign up to get started</p>
        </div>

        <Formik
          initialValues={{
            name: "",
            email: "",
            password: "",
            confirmpassword: "",
          }}
          validationSchema={RegisterSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const result = await api.post("/login/user", values);
              router.push("/login");
              toast.success(result.data.message, { position: "top-right" });
            } catch (error: any) {
              alert(error.response?.data?.message || "Something went wrong");
            }
            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-5">
              {/* NAME */}
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Field
                  name="name"
                  placeholder="Full Name"
                  className="mt-1 w-full rounded-lg border px-4 py-2.5 text-sm"
                />
                <ErrorMessage
                  name="name"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="text-sm font-medium">Email</label>
                <Field
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border px-4 py-2.5 text-sm"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* PASSWORD */}
              <div className="relative">
                <label className="text-sm font-medium">Password</label>
                <Field
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-lg border px-4 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-10 text-sm text-gray-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="relative">
                <label className="text-sm font-medium">Confirm Password</label>
                <Field
                  name="confirmpassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-lg border px-4 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-10 text-sm text-gray-600"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
                <ErrorMessage
                  name="confirmpassword"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                {isSubmitting ? "Creating..." : "Create Account"}
              </button>
            </Form>
          )}
        </Formik>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/login")}
            className="text-indigo-600 font-medium"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
