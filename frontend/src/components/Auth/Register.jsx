import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { addUser } from "../../store/userSlice";
import apiCall from "../../utils/axiosInstance";

const Register = () => {
  const [firstName, setFirstname] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!firstName.trim()) {
      setError("First name is required.");
      return;
    }
    if (firstName.trim().length < 2 || firstName.trim().length > 15 || !/^[a-zA-Z._]+$/.test(firstName.trim())) {
      setError("First name must be 2 to 15 characters and contain only letters, dots, and underscores.");
      return;
    }
    if (lastName && (lastName.trim().length > 15 || !/^[a-zA-Z._]+$/.test(lastName.trim()))) {
      setError("Last name must be at most 15 characters and contain only letters, dots, and underscores.");
      return;
    }
    if (!emailId.trim()) {
      setError("Email is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailId.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    if (password.length < 8 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      setError("Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a symbol.");
      return;
    }
    if (age !== "" && (!Number.isInteger(Number(age)) || Number(age) < 18 || Number(age) > 100)) {
      setError("Age must be a whole number between 18 and 100.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const res = await apiCall.post("/signup", {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        age: age ? Number(age) : undefined,
        gender: gender || undefined,
        emailId: emailId.trim().toLowerCase(),
        password,
      });
      dispatch(addUser(res.data.user));
      navigate("/");
    } catch (error) {
      setError(
        error.response?.data?.error ||
        (error.response ? "Registration failed. Please check your details." : "Could not connect to the server. Please try again."),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="partner-auth flex w-full items-center justify-center px-4 sm:px-6">
      <div className="card partner-panel max-w-xl">
        <div className="card-body p-6 sm:p-9">
          <div className="partner-auth-intro text-center mb-6">
            <h2 className="partner-heading">
              Create an Account
            </h2>
            <p className="text-base text-base-content/75 mt-2">
              Join the developer cluster in your area
            </p>
          </div>

          <form onSubmit={handleRegister} noValidate className="space-y-4">
            {/* Grid layout splitting name blocks cleanly across responsive breakpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* First Name Container */}
              <div className="form-control">
                <label htmlFor="firstName" className="label pt-0 pb-1.5 px-1">
                  <span className="label-text partner-label">
                    First Name *
                  </span>
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  spellCheck={false}
                  placeholder="John"
                  className="input partner-field w-full h-12 bg-base-100"
                  value={firstName}
                  onChange={(e) => setFirstname(e.target.value)}
                  disabled={loading}
                />
              </div>

              {/* Last Name Container */}
              <div className="form-control">
                <label htmlFor="lastName" className="label pt-0 pb-1.5 px-1">
                  <span className="label-text partner-label">
                    Last Name
                  </span>
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  spellCheck={false}
                  placeholder="Doe"
                  className="input partner-field w-full h-12 bg-base-100"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Email Input Field Block */}
            <div className="form-control">
              <label htmlFor="email" className="label pt-0 pb-1.5 px-1">
                <span className="label-text partner-label">
                  Email Address *
                </span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="john.doe@example.com…"
                className="input partner-field w-full h-12 bg-base-100"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* Password input Field Block */}
            <div className="form-control">
              <label htmlFor="password" className="label pt-0 pb-1.5 px-1">
                <span className="label-text partner-label">
                  Password *
                </span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 strong characters…"
                  className="input partner-field w-full h-12 bg-base-100 pr-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-base-content/60 hover:text-base-content"
                  disabled={loading}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8"/><path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 4.5 10 7a14 14 0 01-3.2 4.4M6.2 6.2A14.6 14.6 0 002 12c1 2.5 5 7 10 7 1.5 0 2.9-.4 4.1-1"/></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
              <p className="text-xs text-base-content/70 mt-1 px-1">Use 8+ characters with uppercase, lowercase, a number, and a symbol.</p>
            </div>

            {/* Split layout pairing age fields and gender selection row parameters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              {/* Age Numeric Controller Container */}
              <div className="form-control">
                <label htmlFor="age" className="label pt-0 pb-1.5 px-1">
                  <span className="label-text partner-label">
                    Age (18 - 100)
                  </span>
                </label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  placeholder="24"
                  min="18"
                  max="100"
                  className="input partner-field w-full h-12 bg-base-100"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  disabled={loading}
                />
              </div>

              {/* Gender Radio Inline Picker Buttons Container */}
              <div className="form-control partner-field h-12 justify-center bg-base-100 border px-4">
                <div className="flex justify-around gap-2">
                  <label htmlFor="gender-male" className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-base-content/80">
                    <input
                      id="gender-male"
                      type="radio"
                      name="gender"
                      className="radio radio-primary radio-sm"
                      value="male"
                      checked={gender === "male"}
                      onChange={(e) => setGender(e.target.value)}
                      disabled={loading}
                    />
                    Male
                  </label>

                  <label htmlFor="gender-female" className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-base-content/80">
                    <input
                      id="gender-female"
                      type="radio"
                      name="gender"
                      className="radio radio-primary radio-sm"
                      value="female"
                      checked={gender === "female"}
                      onChange={(e) => setGender(e.target.value)}
                      disabled={loading}
                    />
                    Female
                  </label>
                </div>
              </div>
            </div>

            {/* Error messaging block context */}
            {error && (
              <div className="alert alert-error bg-error/10 border-error/20 text-error text-sm rounded-xl py-2.5 px-4 flex items-start gap-2 animate-fadeIn" role="alert">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-5 w-5 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-medium leading-relaxed">{error}</span>
              </div>
            )}

            {/* Interactive action submission button triggers */}
            <div className="form-control pt-4">
              <button
                type="submit"
                className="btn btn-primary w-full h-12 text-base font-bold"
                disabled={loading}
              >
                {loading ? (
                  <span className="loading loading-spinner" aria-hidden="true"></span>
                ) : (
                  "Create Account"
                )}
              </button>
            </div>
          </form>

          {/* Login Pathway Redirect links text container block */}
          <div className="text-center mt-5 pt-5 border-t border-base-300 text-sm text-base-content/75">
            Already have an account?{" "}
            <Link
              to="/login"
              className="partner-link font-bold ml-1 underline underline-offset-4"
            >
              Log in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
