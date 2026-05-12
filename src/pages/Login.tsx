import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful");
      navigate("/");
    } catch (error: any) {
      alert(error.message);
    }
  };

  const googleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      alert("Google Login Successful");
      navigate("/");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-orange-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="hidden md:flex flex-col justify-center bg-orange-500 text-white p-10">
          <h1 className="text-5xl font-extrabold mb-6">Welcome Back 👋</h1>
          <p className="text-lg text-orange-100">
            Login to continue ordering delicious meals from Foodies Fantasia.
          </p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
            alt="food"
            className="w-48 mt-10"
          />
        </div>

        <div className="p-8 md:p-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Login</h2>
          <p className="text-gray-500 mb-8">Sign in to your account</p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-xl p-4 mb-5"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-xl p-4 mb-6"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold">
              Login
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[1px] bg-gray-300"></div>
            <span className="text-gray-400 text-sm">OR</span>
            <div className="flex-1 h-[1px] bg-gray-300"></div>
          </div>

          <button
            onClick={googleLogin}
            className="w-full border border-gray-300 py-4 rounded-xl font-semibold flex items-center justify-center gap-3"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
              alt="google"
              className="w-6 h-6"
            />
            Continue with Google
          </button>

          <p className="text-center mt-8 text-gray-600">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-orange-500 font-bold">
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}