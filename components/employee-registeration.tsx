"use client";

import { useState, type FormEvent } from "react";
import { Upload } from "lucide-react";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

interface EmployeeRegErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [resumeName, setResumeName] = useState("");
  const [errors, setErrors] = useState<EmployeeRegErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setResumeName("");
    setErrors({});
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const next: EmployeeRegErrors = {};
    if (!firstName.trim() || !lastName.trim()) {
      next.name = "First and last name are required.";
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.replace(/\D/g, "").length < 7) {
      next.phone = "Please enter a valid phone number.";
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    onNext();
    setIsSubmitting(false);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employee Registration
      </h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Name Fields */}
        <div>
          <span className="block mb-2">Name</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              aria-label="First Name"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (errors.name)
                  setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            />
            <input
              type="text"
              aria-label="Last Name"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                if (errors.name)
                  setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            />
          </div>
          {errors.name && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="emp-reg-email" className="block mb-2">
            Email
          </label>
          <div className="flex">
            <input
              id="emp-reg-email"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email)
                  setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              className="flex-1 min-w-0 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            />
            <button
              type="button"
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444] shrink-0"
              onClick={() => {
                if (!EMAIL_REGEX.test(email.trim())) {
                  setErrors((prev) => ({
                    ...prev,
                    email: "Enter a valid email before requesting a demo OTP.",
                  }));
                  return;
                }
                setEmailOtpSent(true);
              }}
            >
              Get OTP
            </button>
          </div>
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.email}
            </p>
          )}
          {emailOtpSent && (
            <div className="mt-2 space-y-1">
              <input
                type="text"
                aria-label="Email OTP (Demo)"
                placeholder="Enter OTP (Demo)"
                className="w-44 bg-[#333333] rounded px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none"
              />
              <p className="text-xs text-blue-200">
                Demo mode: no real email OTP is sent without a backend.
              </p>
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label htmlFor="emp-reg-phone" className="block mb-2">
            Phone
          </label>
          <div className="flex">
            <input
              id="emp-reg-phone"
              type="tel"
              placeholder="Enter Phone No."
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone)
                  setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              className="flex-1 min-w-0 bg-[#333333] rounded-l px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            />
            <button
              type="button"
              className="bg-[#333333] rounded-r px-4 py-3 text-white hover:bg-[#444444] shrink-0"
              onClick={() => {
                if (phone.replace(/\D/g, "").length < 7) {
                  setErrors((prev) => ({
                    ...prev,
                    phone: "Enter a valid phone number before requesting a demo OTP.",
                  }));
                  return;
                }
                setPhoneOtpSent(true);
              }}
            >
              Get OTP
            </button>
          </div>
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.phone}
            </p>
          )}
          {phoneOtpSent && (
            <div className="mt-2 space-y-1">
              <input
                type="text"
                aria-label="Phone OTP (Demo)"
                placeholder="Enter OTP (Demo)"
                className="w-44 bg-[#333333] rounded px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none"
              />
              <p className="text-xs text-blue-200">
                Demo mode: no real SMS OTP is sent without a backend.
              </p>
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label htmlFor="emp-reg-resume" className="block mb-2">
            Upload Resume
          </label>
          <label
            htmlFor="emp-reg-resume"
            className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer"
          >
            <Upload className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate">
              {resumeName || "Upload your Resume"}
            </span>
            <input
              id="emp-reg-resume"
              type="file"
              className="sr-only"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                setResumeName(file ? file.name : "");
              }}
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-10 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 disabled:opacity-60"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2 rounded bg-[#333333] text-white hover:bg-[#444444]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
