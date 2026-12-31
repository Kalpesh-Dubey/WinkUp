import { useState } from "react";
import { useNavigate } from "react-router-dom";
import brandingImage from "../assets/branding.webp";
import logo from "../assets/winkuplogo.webp";
import "../css/signup.css";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpassword, setCpassword] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showCpassword, setShowCpassword] = useState(false);
  return (
    <main className="main">
      <section className="branding">
        <div className="branding-visual">
          <img
            className="branding-image"
            src={brandingImage}
            alt="Friends connecting and sharing moments"
          />
          <div className="branding-content">
            <a href="/signup">
              <img src={logo} className="s-logo" alt="WinkUp-logo" />
            </a>
            <h1>
              <span>Post </span>it. Feel it. Live it.
            </h1>
            <p>Make new friends and share your moments.</p>
          </div>
        </div>
      </section>

      <section className="authentication">
        <img src={logo} className="s-logo" alt="WinkUp-logo" />
        <h2>Create your account</h2>
        <form
          className="signup-form"
          noValidate
          onSubmit={async (event) => {
            event.preventDefault();
            const newErrors = {};
            let isValid = true;
            if (name.trim() === "") {
              newErrors.name = "Name is required";
              isValid = false;
            } else if (name.trim().length > 30) {
              newErrors.name = "Name can't be more than 30 characters.";
              isValid = false;
            }
            //email validation
            if (email.trim() === "") {
              newErrors.email = "Email is required.";
              isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
              newErrors.email = "Email is invalid.";
              isValid = false;
            }
            // Password validation
            if (password === "") {
              newErrors.password = "Password is required.";
              isValid = false;
            } else if (password.length < 8) {
              newErrors.password =
                "Password must be at least 8 characters long.";
              isValid = false;
            }
            if (cpassword === "") {
              newErrors.cpassword = "Confirm Password is required.";
              isValid = false;
            } else if (password !== cpassword) {
              newErrors.cpassword = "The passwords do not match.";
              isValid = false;
            }
            setErrors(newErrors);
            if (!isValid) {
              return;
            }
            try {
              const response = await fetch("http://localhost:5000/signup", {
                method: "post",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  fullname: name.trim(),
                  email: email.trim(),
                  password: password,
                }),
              });
              const data = await response.json();

              if (response.status === 409) {
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  email: data.message,
                }));
              } else if (response.status === 201) {
                navigate("/login");
              } else {
                alert(data.message || "Something went wrong");
              }
            } catch (error) {
              alert("Unable to connect. Please try again.");
            }
          }}
        >
          <label htmlFor="name">Full name:</label>
          <div className="fname">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="user lucide lucide-user preview-icon"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  name: "",
                }));
              }}
            />
            {errors.name && (
              <p id="name-error" className="error-message">
                {errors.name}
              </p>
            )}
          </div>
          <label htmlFor="email">Email:</label>
          <div className="input-wrapper-e">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-mail preview-icon"
            >
              <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
              <rect x="2" y="4" width="20" height="16" rx="2" />
            </svg>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  email: "",
                }));
              }}
            />
            {errors.email && (
              <p id="email-error" className="error-message">
                {errors.email}
              </p>
            )}
          </div>
          <label htmlFor="password">Password:</label>
          <div className="input-wrapper-p">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-lock-keyhole preview-icon"
            >
              <circle cx="12" cy="16" r="1" />
              <rect x="3" y="10" width="18" height="12" rx="2" />
              <path d="M7 10V7a5 5 0 0 1 10 0v3" />
            </svg>

            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Create a password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  password: "",
                  cpassword: "",
                }));
              }}
            />
            {errors.password && (
              <p id="password-error" className="error-message">
                {errors.password}
              </p>
            )}
            <button
              type="button"
              className="password-toggle"
              onClick={() => {
                setShowPassword(!showPassword);
              }}
            >
              {!showPassword && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className=" eye-on lucide lucide-eye preview-icon "
                >
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
              {showPassword && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className=" eye-off lucide lucide-eye-off preview-icon"
                >
                  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                  <path d="m2 2 20 20" />
                </svg>
              )}
            </button>
          </div>
          <label htmlFor="cpassword">Confirm password:</label>
          <div className="input-wrapper-p">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-lock-keyhole preview-icon"
            >
              <circle cx="12" cy="16" r="1" />
              <rect x="3" y="10" width="18" height="12" rx="2" />
              <path d="M7 10V7a5 5 0 0 1 10 0v3" />
            </svg>
            <input
              type={showCpassword ? "text" : "password"}
              id="cpassword"
              placeholder="Confirm password"
              value={cpassword}
              onChange={(event) => {
                setCpassword(event.target.value);
                setErrors((prevErrors) => ({
                  ...prevErrors,
                  cpassword: "",
                }));
              }}
            />
            {errors.cpassword && (
              <p id="confirm-password-error" className="error-message">
                {errors.cpassword}
              </p>
            )}
            <button
              type="button"
              className="c-password-toggle"
              onClick={() => setShowCpassword(!showCpassword)}
            >
              {!showCpassword && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="c-eye-on lucide lucide-eye preview-icon"
                >
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
              {showCpassword && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className=" c-eye-off lucide lucide-eye-off preview-icon"
                >
                  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                  <path d="m2 2 20 20" />
                </svg>
              )}
            </button>
          </div>

          <button type="submit" className="btn">
            {" "}
            Sign Up{" "}
          </button>
        </form>

        <p className="s-para">
          Already have an account? <a href="/login">Log In</a>
        </p>
      </section>
    </main>
  );
}

export default Signup;
