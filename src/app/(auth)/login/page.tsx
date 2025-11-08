"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-50 relative overflow-hidden">
      {/* Background behind the card */}
      <div className="absolute inset-0 flex items-end justify-end opacity-30 translate-y-10 sm:translate-y-65">
        <Image
          src="/assets/login-bg.png"
          alt="Background map"
          width={1800}
          height={800}
          className="object-cover w-full h-auto pointer-events-none select-none"
          priority
        />
      </div>

      {/* Login Card */}
      <div className="relative z-10 bg-white rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.5)] w-full max-w-md mx-4 flex flex-col items-center overflow-hidden">
        {/* Subtle background inside card bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-44 overflow-hidden">
          <Image
            src="/assets/login-bg.png"
            alt="Form background map"
            fill
            className="object-cover opacity-10"
          />
        </div>

        {/* Inner form content */}
        <div className="relative z-10 w-full px-10 py-8 sm:py-15 flex flex-col items-center">
          {/* Logo and Title */}
          <div className="flex flex-col items-center mb-10">
            <Image
              src="/assets/fuber-logo.png"
              alt="Fuber Logo"
              width={90}
              height={90}
              className="mb-5"
            />
            <h1 className="text-2xl sm:text-[1.7rem] font-bold text-[#001f3f] text-center leading-tight">
              Welcome to the Admin Portal
            </h1>
          </div>

          <form className="w-full space-y-6">
            <div>
              <label className="block text-base font-medium text-gray-800 mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#001f3f]/30 focus:border-[#001f3f]"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-base font-medium text-gray-800 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[#001f3f]/30 focus:border-[#001f3f]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-[#001f3f]"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-left text-sm sm:text-base">
              <span className="text-gray-600">
                Forgot password?{" "}
                <a
                  href="#"
                  className="text-[#001f3f] font-semibold hover:underline"
                >
                  Click here
                </a>
              </span>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#001f3f] hover:bg-[#002b5c] text-white font-semibold py-2.5 sm:py-3 rounded-md text-base transition-all duration-300"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
