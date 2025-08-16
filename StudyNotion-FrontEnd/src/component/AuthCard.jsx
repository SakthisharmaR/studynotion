import React from "react";
import Login_img from "../img/Login_img.png"
import { Link } from "react-router-dom";

import { FaEnvelope, FaLock, FaGoogle, FaFacebook, FaApple } from "react-icons/fa";

const LoginPage = () => {
  return (
    <div className="flex min-h-screen       items-center justify-center bg-gradient-to-br from-[#CCCCFF] via-[#A3A3CC] to-[#5C5C99] p-6">
      <div className="bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl w-[900px] flex overflow-hidden border border-white/30">
        
        <div className="flex-1 p-10 flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold text-[#292966] mb-8">Welcome Back!!</h2>

          <div className="mb-4 transition-all">
            <div className="flex items-center border border-[#A3A3CC] bg-white/40 rounded-full px-4 py-3 shadow-sm hover:shadow-md transition">
              <FaEnvelope className="text-[#5C5C99] mr-3" />
              <input
                type="email"
                placeholder="email@gmail.com"
                className="flex-1 outline-none bg-transparent text-[#292966] placeholder-gray-600"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex items-center border border-[#A3A3CC] bg-white/40 rounded-full px-4 py-3 shadow-sm hover:shadow-md transition">
              <FaLock className="text-[#5C5C99] mr-3" />
              <input
                type="password"
                placeholder="Enter your password"
                className="flex-1 outline-none bg-transparent text-[#292966] placeholder-gray-600"
              />
            </div>
          </div>
          
          <div className="text-right text-sm text-[#5C5C99] mb-6 cursor-pointer hover:underline">
            Forgot Password?
          </div>
          
          <button className="bg-gradient-to-r from-[#5C5C99] to-[#292966] hover:from-[#292966] hover:to-[#5C5C99] text-white w-full py-3 rounded-full mb-6 shadow-lg hover:shadow-xl transition">
            Login
          </button>
         
          <div className="flex items-center mb-6">
            <span className="flex-1 h-px bg-gray-300"></span>
            <span className="px-3 text-gray-600 text-sm">or</span>
            <span className="flex-1 h-px bg-gray-300"></span>
          </div>
          
          <div className="flex justify-center space-x-6 mb-6">
            <FaGoogle className="text-red-500 text-2xl cursor-pointer hover:scale-110 transition" />
            <FaFacebook className="text-blue-600 text-2xl cursor-pointer hover:scale-110 transition" />
            <FaApple className="text-black text-2xl cursor-pointer hover:scale-110 transition" />
          </div>

          <div className="text-center text-sm text-gray-700">
            Don’t have an account?{" "}
            <span className="text-[#292966] font-semibold cursor-pointer hover:underline">
             <Link to="/signup">Sign up</Link>
            </span>
          </div>
        </div>

        <div className="flex-1 bg-gradient-to-b from-[#A3A3CC] to-[#5C5C99] flex items-center justify-center relative">
          <img
            src={Login_img}
            alt="Person using laptop"
            className="w-80 object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
