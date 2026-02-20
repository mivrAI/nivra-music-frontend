import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { registerApi, loginApi, GoogleLoginApi } from "../services/allAPI";
import { jwtDecode } from "jwt-decode";
import { GoogleLogin } from "@react-oauth/google";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  // Register Function
  const handleRegister = async () => {
    const { username, email, password } = userData;

    if (!username || !email || !password) {
      toast.error("Please fill all fields!");
      return;
    }

    const result = await registerApi({ username, email, password });
    if (result?.status === 200) {
      toast.success("Registration Successful! Please Login.");
      setIsLogin(true);
      setUserData({ username: "", email: "", password: "" });
    } else if (result?.status === 409) {
      toast.warning("User already exists. Please login.");
    } else {
      toast.error("Registration failed. Try again.");
    }
  };

  // Login Function
  const handleLogin = async () => {
    const { email, password } = userData;

    if (!email || !password) {
      toast.error("Please fill all fields!");
      return;
    }

    const result = await loginApi({ email, password });
    if (result?.status === 200) {
      toast.success("Login Successful!");
      localStorage.setItem("existingUser", JSON.stringify(result.data.existingUser));
      localStorage.setItem("token", result.data.token);

      setTimeout(() => {
        if (result.data.existingUser.email === "admin@gmail.com") {
          navigate("/adminhome");
        } else {
          navigate("/");
        }
      }, 1500);
    } else {
      toast.error("Invalid credentials or user not found!");
    }
  };

  // Google Login Function
  const handleGoogleLogin = async (credentialResponse) => {
    const details = jwtDecode(credentialResponse.credential);

    const result = await GoogleLoginApi({
      username: details.username,
      email: details.email,
      password: "Gpass",
      profile: details.picture,
    });

    if (result?.status === 200) {
      toast.success("Google Login Successful!");
      sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser));
      sessionStorage.setItem("token", result.data.token);
      navigate("/");
    } else {
      toast.error("Google login failed!");
    }
  };

  // Animation Variants
  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen  px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={variants}
          className="glass w-full max-w-md p-8 rounded-2xl shadow-lg bg-white/10 backdrop-blur-md"
        >
          {/* Title */}
          <h2 className="text-3xl font-bold text-center text-white mb-6">
            {isLogin ? "Welcome Back 👋" : "Join Nivra Music 🎶"}
          </h2>

          {/* Form */}
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              isLogin ? handleLogin() : handleRegister();
            }}
          >
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-white">
                  Full Name
                </label>
                <input
                  type="text"
                  value={userData.username}
                  onChange={(e) =>
                    setUserData({ ...userData, username: e.target.value })
                  }
                  className="w-full mt-1 px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-teal-400 focus:outline-none text-white"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-white">
                Email
              </label>
              <input
                type="email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
                className="w-full mt-1 px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-teal-400 focus:outline-none text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white">
                Password
              </label>
              <input
                type="password"
                value={userData.password}
                onChange={(e) =>
                  setUserData({ ...userData, password: e.target.value })
                }
                className="w-full mt-1 px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-teal-400 focus:outline-none text-white"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full py-2 px-4 bg-teal-500 hover:bg-teal-600 transition rounded-lg text-white font-semibold"
            >
              {isLogin ? "Login" : "Register"}
            </motion.button>
          </form>

          {/* Toggle Login/Register */}
          <p className="text-center text-teal-200 mt-6">
            {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-orange-400 font-medium hover:underline"
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>

          {/* Google Login Button (Simple Placeholder) */}
          <div className='mb-5 mt-3'>
                <GoogleLogin width={'400px'}
                  onSuccess={credentialResponse => {
                    console.log(credentialResponse);
                    handleGoogleLogin(credentialResponse);
                  }}
                  onError={() => {
                    toast.error('Login Failed');
                  }}
                />
                </div>

          {/* Back to Home */}
          <div className="text-center mt-4">
            <Link to={"/"}>
              <button className="text-teal-200 hover:text-teal-300 transition">
                ← Back to Home
              </button>
            </Link>
          </div>
        </motion.div>
        <ToastContainer theme="colored" position="top-center" autoClose={2000} />
      </div>
    </>
  );
};

export default Auth;
