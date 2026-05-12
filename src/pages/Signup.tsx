import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup Successful");
      navigate("/login");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-orange-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="hidden md:flex flex-col justify-center bg-orange-500 text-white p-10">
          <h1 className="text-5xl font-extrabold mb-6">Join Us 🍕</h1>
          <p className="text-lg text-orange-100">
            Create your Foodies Fantasia account and enjoy tasty food delivered quickly.
          </p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/5787/5787016.png"
            alt="food"
            className="w-52 mt-10"
          />
        </div>

        <div className="p-8 md:p-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Signup</h2>
          <p className="text-gray-500 mb-8">Create your account</p>

          <form onSubmit={handleSignup}>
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
              placeholder="Create password"
              className="w-full border border-gray-300 rounded-xl p-4 mb-6"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold">
              Create Account
            </button>
          </form>

          <p className="text-center mt-8 text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-orange-500 font-bold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}