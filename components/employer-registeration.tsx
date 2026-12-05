"use client";

import { useState, type FormEvent } from "react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

interface EmployerRegErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [authorized, setAuthorized] = useState<"yes" | "no" | null>(null);
  const [authDetails, setAuthDetails] = useState("");
  const [department, setDepartment] = useState("Human Resources");
  const [errors, setErrors] = useState<EmployerRegErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setAuthorized(null);
    setAuthDetails("");
    setDepartment("Human Resources");
    setErrors({});
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const next: EmployerRegErrors = {};
    if (!firstName.trim() || !lastName.trim()) {
      next.name = "First and last name are required.";
    }
    if (!company.trim()) {
      next.company = "Company name is required.";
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
    onSubmit();
    setIsSubmitting(false);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employer Registration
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

        {/* Company Field */}
        <div>
          <label htmlFor="emplr-company" className="block mb-2">
            Company
          </label>
          <input
            id="emplr-company"
            type="text"
            placeholder="Enter Company Name"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errors.company)
                setErrors((prev) => ({ ...prev, company: undefined }));
            }}
            className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
          />
          {errors.company && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.company}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="emplr-email" className="block mb-2">
            Email
          </label>
          <div className="flex">
            <input
              id="emplr-email"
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
          <label htmlFor="emplr-phone" className="block mb-2">
            Phone
          </label>
          <div className="flex">
            <input
              id="emplr-phone"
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

        {/* Authorization */}
        <div>
          <span className="block mb-2">Are you Authorized to Pay?</span>
          <div className="flex items-center space-x-6 mb-4">
            <div className="flex items-center">
              <input
                type="radio"
                id="auth-yes"
                name="authorized"
                className="mr-2"
                onChange={() => setAuthorized("yes")}
                checked={authorized === "yes"}
              />
              <label htmlFor="auth-yes">Yes</label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id="auth-no"
                name="authorized"
                className="mr-2"
                onChange={() => setAuthorized("no")}
                checked={authorized === "no"}
              />
              <label htmlFor="auth-no">No</label>
            </div>
          </div>
          {authorized === "yes" && (
            <input
              type="text"
              aria-label="Authorization Details"
              placeholder="Authorization Details"
              value={authDetails}
              onChange={(e) => setAuthDetails(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
          )}
        </div>

        {/* Department */}
        <div>
          <label htmlFor="emplr-dept" className="block mb-2">
            Department
          </label>
          <div className="relative">
            <select
              id="emplr-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
            >
              <option value="Human Resources">Human Resources</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Finance">Finance</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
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
