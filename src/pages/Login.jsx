import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password.trim()) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);
  };

  return (
    <section className="w-full max-w-md px-1 py-5 sm:px-3 sm:py-8">
      <div className="mb-7 flex items-center justify-center gap-2.5">
        <svg
          aria-hidden="true"
          className="h-11 w-11"
          fill="none"
          viewBox="0 0 44 44"
        >
          <circle cx="22" cy="22" r="22" fill="#FF7B32" />
          <path
            d="M15.5 17.5h13v13h-13zM18 17.5v-2a4 4 0 0 1 8 0v2"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M18.5 22h7M18.5 25h5"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </svg>
        <span className="text-xl font-bold tracking-tight text-gray-900">
          E Spurt
        </span>
      </div>

      <header className="mb-7 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Welcome Back
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Please login to your account
        </p>
      </header>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="email">
          Email address
        </label>
        <input
          autoComplete="email"
          className="w-full rounded-xl border border-transparent bg-[#f4f6f8] px-5 py-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-300 focus:bg-white focus:ring-4 focus:ring-orange-100"
          id="email"
          name="email"
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
        />
        {errors.email && (
          <p className="text-xs text-red-600">{errors.email}</p>
        )}

        <div>
          <label className="sr-only" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              autoComplete="current-password"
              className="w-full rounded-xl border border-transparent bg-[#f4f6f8] px-5 py-4 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-300 focus:bg-white focus:ring-4 focus:ring-orange-100"
              id="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type={showPassword ? "text" : "password"}
            />
            <button
              className="absolute inset-y-0 right-0 flex items-center gap-1 px-4 text-xs text-gray-400 transition hover:text-gray-700"
              onClick={() => setShowPassword((prev) => !prev)}
              type="button"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && (
            <p className="mt-2 text-xs text-red-600">{errors.password}</p>
          )}
          <div className="mt-2 text-right">
            <button
              className="text-xs font-medium text-gray-400 transition hover:text-orange-600"
              type="button"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <button
          className="w-full rounded-xl bg-[#ff7b32] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#f36b22] focus:outline-none focus:ring-4 focus:ring-orange-200"
          type="submit"
          onClick={() => navigate('/dashboard')}
        >
          Login
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-gray-400">
        <span className="h-px flex-1 bg-gray-200" />
        <span>Or Login with</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <button
        className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-gray-200 px-4 py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-gray-100"
        type="button"
      >
        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6.1C12.3 13.1 17.6 9.5 24 9.5Z" transform="translate(0 5)" />
          <path fill="#4285F4" d="M46.1 24.5c0-1.6-.2-3.2-.5-4.7H24v9h12.4c-.5 2.9-2.2 5.4-4.8 7l7.5 5.8c4.4-4.1 7-10.1 7-17.1Z" transform="translate(0 0)" />
          <path fill="#FBBC05" d="M10.4 28.6a14.5 14.5 0 0 1 0-9.2l-7.8-6.1a24 24 0 0 0 0 21.4l7.8-6.1Z" transform="translate(0 5)" />
          <path fill="#34A853" d="M24 48c6.5 0 12-2.1 16-5.8l-7.5-5.8c-2.1 1.4-4.8 2.2-8.5 2.2-6.4 0-11.7-3.6-13.6-9.9l-7.8 6.1C6.5 42.6 14.6 48 24 48Z" transform="translate(0 -5)" />
        </svg>
        Continue with Google
      </button>

      <p className="mt-7 text-center text-xs text-gray-500">
        Don’t have an account?{" "}
        <button className="font-semibold text-[#ff7b32] hover:underline" type="button">
          Sign up
        </button>
      </p>
    </section>
  );
};

export default Login;