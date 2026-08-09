import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (
      value.length <= 3 ||
      !value.includes("@") ||
      !value.includes(".")
    ) {
      setEmailError(
        "Make sure email is more than 3 characters and has @ and a ."
      );
    } else {
      setEmailError("");
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length <= 8) {
      setPasswordError(
        "Make sure password is more than 8 characters."
      );
    } else {
      setPasswordError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (emailError || passwordError || !email || !password) {
      return;
    }

    const confirmSignup = window.confirm(
      "Are you sure you want to sign up?"
    );

    if (confirmSignup) {
      window.alert("Successful signup!");
    } else {
      window.location.reload();
    }
  };

  const isValid =
    email &&
    password &&
    !emailError &&
    !passwordError;

  return (
    <div className="container">
      <form className="signup-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Example@email.com"
          />

          {emailError && (
            <p className="error">{emailError}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Your Password"
          />

          {passwordError && (
            <p className="error">{passwordError}</p>
          )}
        </div>

        {isValid && (
          <p className="success">All good to go</p>
        )}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;