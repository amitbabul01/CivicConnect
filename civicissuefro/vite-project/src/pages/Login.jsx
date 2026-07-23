import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { loginUser } from "../redux/authSlice";

const loginSchema = z.object({
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak")
});

function Login() {

  const { isAuthenticated, user, loading, error } =
    useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema)
  });

  useEffect(() => {

    if (isAuthenticated) {

      if (user?.role === "admin") {
        navigate("/admin");
      }

      else if (user?.role === "superadmin") {
        navigate("/superadmin");
      }

      else {
        navigate("/home");
      }
    }

  }, [isAuthenticated, user, navigate]);

  const Submit = (data) => {
    dispatch(loginUser(data));
  };

  return (
    <>

      <div className="min-h-screen flex items-center justify-center bg-base-900">

        <div className="card w-96 bg-base-100 shadow-xl">

          <div className="card-body p-8">

            <h2 className="card-title justify-center text-3xl mb-6 text-center">
              Civic Login
            </h2>

            <form onSubmit={handleSubmit(Submit)}>

              {/* Email */}
              <div className="form-control mt-4">

                <label className="label">
                  <span className="label-text">
                    Email
                  </span>
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className={`input input-bordered focus:outline-none w-full ${
                    errors.emailId ? "input-error" : ""
                  }`}
                  {...register("emailId")}
                />

                {errors.emailId && (
                  <span className="text-error text-sm mt-1">
                    {errors.emailId.message}
                  </span>
                )}

              </div>

              {/* Password */}
              <div className="form-control mt-4">

                <label className="label">
                  <span className="label-text">
                    Password
                  </span>
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`input input-bordered focus:outline-none w-full pr-10 ${
                      errors.password ? "input-error" : ""
                    }`}
                    {...register("password")}
                  />

                  <button
                    type="button"
                    className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                  >

                    {showPassword ? (

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242"
                        />
                      </svg>

                    ) : (

                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5
                          c4.478 0 8.268 2.943 9.542 7
                          -1.274 4.057-5.064 7-9.542 7
                          -4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>

                    )}

                  </button>

                </div>

                {errors.password && (
                  <span className="text-error text-sm mt-1">
                    {errors.password.message}
                  </span>
                )}

              </div>

              {/* Error */}
              {error && (
                <p className="text-error text-center mt-3">
                  {error}
                </p>
              )}

              {/* Button */}
              <div className="form-control mt-8 flex justify-center">

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Login"}
                </button>

              </div>

            </form>

          </div>
        </div>
      </div>

    </>
  );
}

export default Login;