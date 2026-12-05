"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [infoNote, setInfoNote] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const switchMode = (nextMode: "signin" | "signup") => {
    setMode(nextMode);
    setErrors({});
    setInfoNote(null);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (mode === "signup" && fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (mode === "signup" && password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (mode === "signup") {
      if (!confirmPassword) {
        nextErrors.confirmPassword = "Please confirm your password.";
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    onLogin(userType);
    setIsSubmitting(false);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        {mode === "signin" ? "Login" : "Sign Up"}
      </h1>
      <p className="text-center text-gray-200 mb-6 text-sm">
        {mode === "signin"
          ? "Sign in to access your demo account"
          : "Create a demo profile to preview the SkillKwiz portal"}
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            aria-pressed={userType === "employee"}
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center py-3 px-4 rounded-md text-white transition-colors ${
              userType === "employee"
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            Employee
          </button>
          <button
            type="button"
            aria-pressed={userType === "employer"}
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center py-3 px-4 rounded-md text-white transition-colors ${
              userType === "employer"
                ? "bg-gradient-to-r from-blue-500 to-blue-600"
                : "bg-gradient-to-r from-gray-500/80 to-gray-600/80"
            }`}
          >
            Employer
          </button>
        </div>

        {/* Full Name (Sign Up) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="services-fullname" className="block mb-2">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <User className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="services-fullname"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName)
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.fullName)}
                className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            {errors.fullName && (
              <p role="alert" className="mt-1 text-xs text-yellow-300">
                {errors.fullName}
              </p>
            )}
          </div>
        )}

        {/* Email Field */}
        <div>
          <label htmlFor="services-email" className="block mb-2">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="services-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email)
                  setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="Enter your email"
              aria-invalid={Boolean(errors.email)}
              className="w-full bg-[#333333] rounded pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="services-password" className="block mb-2">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
            <input
              id="services-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password)
                  setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              placeholder="Enter your password"
              aria-invalid={Boolean(errors.password)}
              className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center pr-3"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
          {errors.password && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.password}
            </p>
          )}
        </div>

        {/* Confirm Password (Sign Up) */}
        {mode === "signup" && (
          <div>
            <label htmlFor="services-confirm-password" className="block mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <input
                id="services-confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword)
                    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                }}
                placeholder="Confirm your password"
                aria-invalid={Boolean(errors.confirmPassword)}
                className="w-full bg-[#333333] rounded pl-10 pr-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="button"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute inset-y-0 right-0 flex items-center pr-3"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-400" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p role="alert" className="mt-1 text-xs text-yellow-300">
                {errors.confirmPassword}
              </p>
            )}
          </div>
        )}

        {/* Forgot Password */}
        {mode === "signin" && (
          <div className="text-right">
            <button
              type="button"
              onClick={() =>
                setInfoNote(
                  "Password reset is disabled in this frontend demo (no backend connected)."
                )
              }
              className="text-blue-300 hover:text-blue-200 text-sm underline-offset-2 hover:underline"
            >
              Forgot Password?
            </button>
          </div>
        )}

        {infoNote && (
          <p
            role="status"
            className="text-xs text-blue-100 bg-white/10 rounded px-3 py-2"
          >
            {infoNote}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium disabled:opacity-60"
        >
          {mode === "signin" ? "Login" : "Sign Up (Demo)"}
        </button>

        {/* Toggle Sign Up / Sign In */}
        <div className="text-center mt-4">
          <p className="text-gray-200 text-sm">
            {mode === "signin" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className="text-blue-300 hover:text-blue-200 font-semibold underline-offset-2 hover:underline"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className="text-blue-300 hover:text-blue-200 font-semibold underline-offset-2 hover:underline"
                >
                  Login
                </button>
              </>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
