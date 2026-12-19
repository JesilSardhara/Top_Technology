
import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { Link } from "react-router-dom";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignUp(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(result.user, {
        displayName: name,
      });

      setMessage(`Account created for ${name}`);
    } catch (error) {
      setMessage(
        error.code === "auth/email-already-in-use"
          ? "This email is already registered"
          : error.message
      );
    }
  }

  return (
    <div className="auth-container">
      <h1>Sign Up</h1>

      <form onSubmit={handleSignUp}>
        <input placeholder="Full Name" value={name}
          onChange={(e) => setName(e.target.value)} required />

        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />

        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} required />

        <input type="password" placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)} required />

        <button type="submit">Create Account</button>
      </form>

      <p>{message}</p>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </div>
  );
}

export default SignUp;
