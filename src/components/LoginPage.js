import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "firebase/auth";

import React, { useState } from "react";
import AppLogo from "./AppLogo";
import { LogIn, UserPlus } from "lucide-react";

const LoginPage = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [animateExit, setAnimateExit] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // 🔥 LOGIN + SIGNUP
 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (isSignUp) {
      await createUserWithEmailAndPassword(auth, email, password);
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
  } catch (error) {
  alert(error.message);
  return;  // STOP login if Firebase rejects
}

setAnimateExit(true);
setTimeout(() => onLogin(), 1500);


  // Only runs when login SUCCESS
  setAnimateExit(true);
  setTimeout(() => onLogin(), 1500);
};


  // 🔥 FORGOT PASSWORD
  const handleForgotPassword = async () => {
    if (!email) {
      alert("Enter your email to reset password.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent! Check inbox or spam.");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className={`auth-scene ${animateExit ? "exit" : ""}`}>

      

      {/* Auth Card */}
      <div className={`auth-card ${isSignUp ? "slide-signup" : "slide-login"}`}>
        <div className="auth-header">
          <AppLogo />
          <h1>FlightDash {isSignUp ? "Sign Up" : "Login"}</h1>
          <p>Access your flight operations dashboard</p>
        </div>

        <div className="form-slider">

          {/* LOGIN FORM */}
          <form
            className={`auth-form ${!isSignUp ? "active" : ""}`}
            onSubmit={handleSubmit}
          >
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="user@airline.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              <LogIn className="icon" /> Sign In
            </button>

            {/* FORGOT PASSWORD */}
            <p className="switch-text" style={{ marginTop: "10px" }}>
              <span
                onClick={handleForgotPassword}
                style={{ cursor: "pointer", color: "#60a5fa" }}
              >
                Forgot Password?
              </span>
            </p>

            <p className="switch-text">
              Don’t have an account?{" "}
              <span onClick={() => setIsSignUp(true)}>Sign Up</span>
            </p>
          </form>

          {/* SIGNUP FORM */}
          <form
            className={`auth-form ${isSignUp ? "active" : ""}`}
            onSubmit={handleSubmit}
          >
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={isSignUp}
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="user@airline.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-success">
              <UserPlus className="icon" /> Create Account
            </button>

            <p className="switch-text">
              Already have an account?{" "}
              <span onClick={() => setIsSignUp(false)}>Sign In</span>
            </p>
          </form>

        </div>
      </div>
    </div>
  );
};

export default LoginPage;
