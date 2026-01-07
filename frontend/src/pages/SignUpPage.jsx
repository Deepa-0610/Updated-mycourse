import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import AiPattern from "../assets/gradinet.jpg";
import API_BASE_URL from "../lib/api";

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { login } = useAuth();
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: username, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      // After successful signup, login the user with the received data
      login(data, false); // Assuming login context function handles the user object and token
      navigate('/dashboard');
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`h-screen w-full flex flex-col md:flex-row ${isDarkMode ? 'bg-[#191C20]' : 'bg-white'} font-sans overflow-hidden relative`}>
      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className={`fixed top-4 right-4 z-50 p-3 rounded-full transition-all duration-300 ${
          isDarkMode
            ? 'bg-white text-black hover:bg-gray-100'
            : 'bg-black text-white hover:bg-gray-800'
        }`}
      >
        {isDarkMode ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </button>
      {/* Left Side - Hero Section */}
      <div className="flex-1 flex flex-col  items-center p-6 md:p-1">
        <div className="max-w-[600px] flex flex-col justify-center text-center md:text-left">
          <img
            src="upto.png"
            alt="UptoSkills Logo"
            className="w-[260px] md:w-[200px]  object-contain mb-6 mx-auto md:mx-0"
          />

          <h1
            className="text-[clamp(36px,6vw,80px)] font-extrabold leading-tight bg-clip-text text-transparent"
            style={{
              backgroundImage: `url(${AiPattern})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            AI Learning
          </h1>
          <h1 className={`font-extrabold tracking-[0.96px] text-[clamp(28px,4vw,64px)] leading-tight ${
            isDarkMode ? 'text-white' : 'text-black'
          }`}>
            Platform
          </h1>

          <p className={`font-medium text-[clamp(14px,1vw,20px)] max-w-[500px] mt-3 leading-6 mx-auto md:mx-0 ${
            isDarkMode ? 'text-[#7A7575]' : 'text-[#5E5858]'
          }`}>
            Unlock the future of education with AI-powered courses designed to
            accelerate your learning journey.
          </p>
        </div>

        <div className="w-full mt-8">
          <img
            src="signupimg.png"
            alt="AI Learning Illustration"
            className="w-[480px] h-[500px] object-contain mx-auto block"
          />
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-full max-w-[600px] h-200 flex items-center justify-center p-6 md:p-10">
        <div className={`w-full max-w-[500px] p-6 md:p-8 rounded-[20px] shadow-[4px_4px_38.7px_-4px_rgba(110,110,110,0.30)] ${
          isDarkMode
            ? 'bg-[#191C20] border border-[rgba(232,232,232,0.20)]'
            : 'bg-white border border-[#E8E8E8]'
        }`}>
          {/* Form Header */}
          <div className="mb-6 md:mb-8 text-center">
            <h2 className={`text-[32px] md:text-[40px] font-bold leading-tight mb-2 ${
              isDarkMode ? 'text-white' : 'text-black'
            }`}>
              Join Us Today!
            </h2>
            <p className={`text-[16px] md:text-[20px] font-medium leading-[26px] md:leading-[28px] ${
              isDarkMode ? 'text-[#7A7575]' : 'text-[#5E5858]'
            }`}>
              Create your account for an enhanced experience at your fingertips.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 md:gap-8">
            {/* Email Address */}
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className={`text-[16px] md:text-[18px] font-medium ${
                isDarkMode ? 'text-white' : 'text-[#0D0D0D]'
              }`}>
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email here"
                className={`h-[50px] md:h-[50px] px-4 rounded-[12px] border border-[#B3B3B3] text-[16px] md:text-[18px] font-medium focus:outline-none focus:border-cyan-400 transition-colors ${
                  isDarkMode
                    ? 'bg-[#171A21] text-white placeholder:text-[#7A7575]'
                    : 'bg-white text-[#0D0D0D] placeholder:text-[#5E5858]'
                }`}
                required
              />
            </div>

            {/* Username */}
            <div className="flex flex-col gap-1">
              <label htmlFor="username" className={`text-[16px] md:text-[18px] font-medium ${
                isDarkMode ? 'text-white' : 'text-[#0D0D0D]'
              }`}>
                Choose a Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username here"
                className={`h-[50px] md:h-[48px] px-4 rounded-[12px] border border-[#B3B3B3] text-[16px] md:text-[18px] font-medium focus:outline-none focus:border-cyan-400 transition-colors ${
                  isDarkMode
                    ? 'bg-[#171A21] text-white placeholder:text-[#7A7575]'
                    : 'bg-white text-[#0D0D0D] placeholder:text-[#5E5858]'
                }`}
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className={`text-[16px] md:text-[18px] font-medium ${
                isDarkMode ? 'text-white' : 'text-[#0D0D0D]'
              }`}>
                Create a Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  className={`h-[50px] md:h-[48px] w-full px-4 pr-12 rounded-[12px] border border-[#B3B3B3] text-[16px] md:text-[18px] font-medium focus:outline-none focus:border-cyan-400 transition-colors ${
                    isDarkMode
                      ? 'bg-[#171A21] text-white placeholder:text-white'
                      : 'bg-white text-[#0D0D0D] placeholder:text-[#0D0D0D]'
                  }`}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-gray-100 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-6 h-5 text-[#757575]" />
                  ) : (
                    <Eye className="w-6 h-5 text-[#757575]" />
                  )}
                </button>
              </div>

              {/* Password Requirement */}
              <div className="flex items-center gap-3 pt-2">
                <Lock className="w-6 h-6 text-[#0D0D0D] opacity-40" />
                <span className={`text-[14px] md:text-[16px] font-medium ${
                  isDarkMode ? 'text-white' : 'text-[#0D0D0D]'
                }`}>
                  Minimum 8 characters required
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 mt-2">
              <button
                type="submit"
                disabled={loading}
                className={`h-[44px] rounded-[12px] bg-gradient-to-r from-cyan-400 to-blue-600 text-white text-[16px] md:text-[18px] font-semibold transition-all duration-200 transform hover:scale-[1.02] ${
                  loading ? "opacity-60 cursor-not-allowed" : "hover:from-cyan-500 hover:to-blue-700"
                }`}
              >
                {loading ? "Signing Up..." : "Sign Up"}
              </button>

              <button
                type="button"
                className="h-[44px] rounded-[12px] border border-[#B3B3B3] bg-[#FCFCFC] flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors"
              >
                <img
                  src="/AI_Tutor_New_UI/Signup_login_page/google_icon.svg"
                  alt="Sign in with Google"
                  className="w-6 h-6 object-contain"
                />
                <span className="text-black text-[16px] md:text-[18px] font-semibold">
                  Sign in with Google
                </span>
              </button>

              <button
                type="button"
                className="h-[44px] rounded-[12px] border border-[#B3B3B3] bg-[#FCFCFC] flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors"
              >
                <img
                  src="/AI_Tutor_New_UI/Signup_login_page/apple_icon.svg"
                  alt="Sign in with Apple"
                  className="w-6 h-6 object-contain"
                />
                <span className="text-black text-[16px] md:text-[18px] font-semibold">
                  Sign in with Apple
                </span>
              </button>

              <p className="text-center text-[16px] md:text-[18px] font-medium mt-2">
                <span className={`opacity-70 ${
                  isDarkMode ? 'text-white' : 'text-[#1A1A1A]'
                }`}>
                  Already have an account?{" "}
                </span>
                <Link to="/login" className="text-[#FF6D34] hover:underline transition-all">
                  Log In!
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
