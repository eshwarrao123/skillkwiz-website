"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Play, Eye, EyeOff } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ThankYouDialog, { type ThankYouDetail } from "@/components/thank-you-dialog";

type AuthMode = "signin" | "signup";
type UserRole = "employee" | "employer";

interface AuthErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginSection() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [userType, setUserType] = useState<UserRole>("employee");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const [thankYouDetails, setThankYouDetails] = useState<ThankYouDetail[]>([]);
  const [thankYouMode, setThankYouMode] = useState<AuthMode>("signin");

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setErrors({});
    setInfoMessage(null);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const validate = (): AuthErrors => {
    const nextErrors: AuthErrors = {};
    if (mode === "signup" && fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setInfoMessage(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const details: ThankYouDetail[] =
      mode === "signup"
        ? [
            { label: "Full Name", value: fullName.trim() },
            { label: "Email", value: email.trim() },
            {
              label: "Account Type",
              value: userType === "employee" ? "Employee" : "Employer",
            },
          ]
        : [{ label: "Email", value: email.trim() }];

    setThankYouMode(mode);
    setThankYouDetails(details);
    setThankYouOpen(true);
    setPassword("");
    setConfirmPassword("");
    setIsSubmitting(false);
  };

  return (
    <section id="auth-section" className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Light corporate technology illustration & overview video trigger */}
          <div className="w-full md:w-1/2 relative min-h-[280px] md:min-h-[460px] bg-[#eef5ff] flex flex-col justify-between p-6 sm:p-8 overflow-hidden">
            <Image
              src="/images/homepage/4.png"
              alt="SkillKwiz enterprise assessment technology network"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-90"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/45 to-white/80"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-[#00418d]/10 text-[#00418d] text-xs font-semibold tracking-wide uppercase mb-3">
                Verified Skill Platform
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#042578] leading-snug">
                Verified Skills,
                <br />
                Simplified Hiring
              </h2>
              <p className="mt-2 text-sm text-slate-700 max-w-sm">
                Authenticate candidate capabilities in secure testing centers
                and review verified skill reports faster.
              </p>
            </div>

            <div className="relative z-10 pt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                aria-label="Play SkillKwiz overview video"
                className="w-14 h-14 rounded-full bg-white/95 hover:bg-white shadow-md border border-slate-200 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
              >
                <Play className="w-6 h-6 text-[#00418d] ml-0.5" />
              </button>
              <span className="text-sm font-semibold text-[#042578]">
                Watch Platform Overview
              </span>
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-6 sm:p-8 flex items-center">
            <div className="w-full">
              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="grid grid-cols-2 gap-2 p-1 bg-[#042578]/70 rounded-lg mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signin"}
                  onClick={() => switchMode("signin")}
                  className={`py-2 px-4 rounded-md text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signup"}
                  onClick={() => switchMode("signup")}
                  className={`py-2 px-4 rounded-md text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-1">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create a SkillKwiz Demo Account"}
              </h2>
              <p className="text-xs text-blue-100 mb-5">
                {mode === "signin"
                  ? "Enter your details below (frontend demo)."
                  : "Fill in your details to preview registration (frontend demo)."}
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === "signup" && (
                  <>
                    {/* User Type */}
                    <div>
                      <span className="block text-sm text-white mb-1.5 font-medium">
                        Account Type
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          aria-pressed={userType === "employee"}
                          onClick={() => setUserType("employee")}
                          className={`py-2 px-3 rounded-md text-sm font-medium border transition-colors ${
                            userType === "employee"
                              ? "bg-[#f6c648] text-[#042578] border-[#f6c648]"
                              : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                          }`}
                        >
                          Employee
                        </button>
                        <button
                          type="button"
                          aria-pressed={userType === "employer"}
                          onClick={() => setUserType("employer")}
                          className={`py-2 px-3 rounded-md text-sm font-medium border transition-colors ${
                            userType === "employer"
                              ? "bg-[#f6c648] text-[#042578] border-[#f6c648]"
                              : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                          }`}
                        >
                          Employer
                        </button>
                      </div>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="auth-fullname"
                        className="block text-sm text-white mb-1 font-medium"
                      >
                        Full Name
                      </label>
                      <input
                        id="auth-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName)
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "auth-fullname-error" : undefined
                        }
                        className="w-full bg-gray-100 text-gray-900 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                      {errors.fullName && (
                        <p
                          id="auth-fullname-error"
                          role="alert"
                          className="mt-1 text-xs text-yellow-300"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                  </>
                )}

                {/* Email */}
                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-sm text-white mb-1 font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="Email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "auth-email-error" : undefined
                    }
                    className="w-full bg-gray-100 text-gray-900 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                  {errors.email && (
                    <p
                      id="auth-email-error"
                      role="alert"
                      className="mt-1 text-xs text-yellow-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-sm text-white mb-1 font-medium"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password)
                          setErrors((prev) => ({ ...prev, password: undefined }));
                      }}
                      placeholder="Password"
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={
                        errors.password ? "auth-password-error" : undefined
                      }
                      className="w-full bg-gray-100 text-gray-900 p-3 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-600 hover:text-gray-900"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      id="auth-password-error"
                      role="alert"
                      className="mt-1 text-xs text-yellow-300"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password (Sign Up) */}
                {mode === "signup" && (
                  <div>
                    <label
                      htmlFor="auth-confirm-password"
                      className="block text-sm text-white mb-1 font-medium"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        id="auth-confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (errors.confirmPassword)
                            setErrors((prev) => ({
                              ...prev,
                              confirmPassword: undefined,
                            }));
                        }}
                        placeholder="Confirm password"
                        aria-invalid={Boolean(errors.confirmPassword)}
                        aria-describedby={
                          errors.confirmPassword
                            ? "auth-confirm-password-error"
                            : undefined
                        }
                        className="w-full bg-gray-100 text-gray-900 p-3 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-600 hover:text-gray-900"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p
                        id="auth-confirm-password-error"
                        role="alert"
                        className="mt-1 text-xs text-yellow-300"
                      >
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>
                )}

                {mode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label
                      htmlFor="auth-remember"
                      className="flex items-center text-white cursor-pointer"
                    >
                      <input
                        id="auth-remember"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 mr-2"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setInfoMessage(
                          "Password reset is disabled in this frontend demo (no backend connected)."
                        )
                      }
                      className="text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                {infoMessage && (
                  <p
                    role="status"
                    className="text-xs text-blue-100 bg-white/10 border border-white/20 rounded px-3 py-2"
                  >
                    {infoMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all disabled:opacity-60"
                >
                  {mode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                <p className="text-center text-sm text-blue-100">
                  {mode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="text-yellow-300 font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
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
                        className="text-yellow-300 font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>

                {mode === "signin" && (
                  <div className="text-center text-white pt-1">
                    <p className="mb-2 text-sm">— Or Login with —</p>
                    <div className="flex justify-center space-x-4">
                      <button
                        type="button"
                        aria-label="Google login (demo unavailable)"
                        onClick={() =>
                          setInfoMessage(
                            "Google OAuth requires an authentication backend (frontend demo only)."
                          )
                        }
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Image
                          src="/images/homepage/google 1.svg"
                          alt="Google"
                          width={20}
                          height={20}
                        />
                      </button>
                      <button
                        type="button"
                        aria-label="Apple login (demo unavailable)"
                        onClick={() =>
                          setInfoMessage(
                            "Apple OAuth requires an authentication backend (frontend demo only)."
                          )
                        }
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <Image
                          src="/images/homepage/Vector.svg"
                          alt="Apple"
                          width={18}
                          height={20}
                        />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Video Dialog */}
      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="max-w-3xl p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-[#00418d]">
              SkillKwiz Overview
            </DialogTitle>
          </DialogHeader>
          <video
            className="w-full aspect-video rounded-lg bg-black"
            controls
            preload="metadata"
            playsInline
            poster="/images/aboutpage/about-video-poster.jpg"
          >
            <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </DialogContent>
      </Dialog>

      {/* Demo Confirmation Dialog */}
      <ThankYouDialog
        open={thankYouOpen}
        onOpenChange={setThankYouOpen}
        title={
          thankYouMode === "signup"
            ? "Thank You for Signing Up!"
            : "Thank You for Signing In!"
        }
        message={
          thankYouMode === "signup"
            ? "Your demo registration details passed frontend validation."
            : "Your demo sign-in details passed frontend validation."
        }
        details={thankYouDetails}
        demoNote="Frontend demonstration only: no real user account was created, no password was stored, and no backend API was called."
      />
    </section>
  );
}
