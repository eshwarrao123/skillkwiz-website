"use client";

import { useState, type FormEvent } from "react";
import { Upload } from "lucide-react";
import ThankYouDialog from "@/components/thank-you-dialog";

interface AssessmentRequestErrors {
  candidateName?: string;
  candidateEmail?: string;
  candidatePhone?: string;
  resume?: string;
  skills?: string;
  authorized?: string;
}

const availableSkills = ["C++", "Python", "Java", "SQL", "React", "TypeScript"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmployerAssessmentRequest() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [candidateEmail, setCandidateEmail] = useState("");
  const [candidatePhone, setCandidatePhone] = useState("");
  const [candidateIdType, setCandidateIdType] = useState("PAN Card");
  const [resumeFileName, setResumeFileName] = useState("");
  const [jobFamily, setJobFamily] = useState("IT");
  const [skillsFamily, setSkillsFamily] = useState("Programming Languages");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [costDepartment, setCostDepartment] = useState("HR");
  const [costTeam, setCostTeam] = useState("Talent Acquisition");
  const [costUnit, setCostUnit] = useState("TA-BU1");
  const [creditCard, setCreditCard] = useState("ICICI Card");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [errors, setErrors] = useState<AssessmentRequestErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [thankYouOpen, setThankYouOpen] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) => {
      const next = prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill];
      if (next.length > 0 && errors.skills) {
        setErrors((e) => ({ ...e, skills: undefined }));
      }
      return next;
    });
  };

  const validate = (): AssessmentRequestErrors => {
    const next: AssessmentRequestErrors = {};
    if (!firstName.trim() || !lastName.trim()) {
      next.candidateName = "Candidate first and last name are required.";
    }
    if (!candidateEmail.trim()) {
      next.candidateEmail = "Candidate email is required.";
    } else if (!EMAIL_REGEX.test(candidateEmail.trim())) {
      next.candidateEmail = "Please enter a valid candidate email address.";
    }
    if (candidatePhone.replace(/\D/g, "").length < 7) {
      next.candidatePhone = "Please enter a valid candidate phone number.";
    }
    if (!resumeFileName) {
      next.resume = "Please upload a candidate resume file (.pdf, .doc, .docx).";
    }
    if (selectedSkills.length === 0) {
      next.skills = "Please select at least one skill to assess.";
    }
    if (!isAuthorized) {
      next.authorized = "Please confirm the demo authorization checkbox below.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setThankYouOpen(true);
    setIsSubmitting(false);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Employer Skill
      </h1>
      <h2 className="text-3xl font-semibold text-center mb-6">
        Assessment Request
      </h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Candidate Name */}
        <div>
          <span className="block mb-2">Candidate Name</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              aria-label="Candidate First Name"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (errors.candidateName)
                  setErrors((prev) => ({ ...prev, candidateName: undefined }));
              }}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            />
            <input
              type="text"
              aria-label="Candidate Last Name"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                if (errors.candidateName)
                  setErrors((prev) => ({ ...prev, candidateName: undefined }));
              }}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            />
          </div>
          {errors.candidateName && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.candidateName}
            </p>
          )}
        </div>

        {/* Candidate Email */}
        <div>
          <label htmlFor="req-candidate-email" className="block mb-2">
            Candidate Email
          </label>
          <input
            id="req-candidate-email"
            type="email"
            placeholder="Enter Email"
            value={candidateEmail}
            onChange={(e) => {
              setCandidateEmail(e.target.value);
              if (errors.candidateEmail)
                setErrors((prev) => ({ ...prev, candidateEmail: undefined }));
            }}
            className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
          />
          {errors.candidateEmail && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.candidateEmail}
            </p>
          )}
        </div>

        {/* Candidate Phone */}
        <div>
          <label htmlFor="req-candidate-phone" className="block mb-2">
            Candidate Phone
          </label>
          <input
            id="req-candidate-phone"
            type="tel"
            placeholder="Enter Phone No."
            value={candidatePhone}
            onChange={(e) => {
              setCandidatePhone(e.target.value);
              if (errors.candidatePhone)
                setErrors((prev) => ({ ...prev, candidatePhone: undefined }));
            }}
            className="w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
          />
          {errors.candidatePhone && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.candidatePhone}
            </p>
          )}
        </div>

        {/* Candidate ID */}
        <div>
          <label htmlFor="req-candidate-id" className="block mb-2">
            Candidate ID
          </label>
          <div className="relative">
            <select
              id="req-candidate-id"
              value={candidateIdType}
              onChange={(e) => setCandidateIdType(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
            >
              <option value="PAN Card">PAN Card</option>
              <option value="Aadhar Card">Aadhar Card</option>
              <option value="Voter ID">Voter ID</option>
              <option value="Passport">Passport</option>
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

        {/* Upload Resume */}
        <div>
          <label htmlFor="req-resume" className="block mb-2">
            Upload Resume <span className="text-red-400">*</span>
          </label>
          <label
            htmlFor="req-resume"
            className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer"
          >
            <Upload className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate">
              {resumeFileName || "Upload Candidate Resume (.pdf, .doc, .docx)"}
            </span>
            <input
              id="req-resume"
              type="file"
              className="sr-only"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                setResumeFileName(file ? file.name : "");
                if (file && errors.resume) {
                  setErrors((prev) => ({ ...prev, resume: undefined }));
                }
              }}
            />
          </label>
          {errors.resume && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.resume}
            </p>
          )}
        </div>

        {/* Skills */}
        <div>
          <span className="block mb-2">Skills</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <select
                aria-label="Job Family"
                value={jobFamily}
                onChange={(e) => setJobFamily(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="IT">IT</option>
                <option value="Accounting">Accounting</option>
                <option value="Finance">Finance</option>
                <option value="Law">Law</option>
                <option value="Pharmacy">Pharmacy</option>
                <option value="Architecture">Architecture</option>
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
            <div className="relative">
              <select
                aria-label="Skills Family"
                value={skillsFamily}
                onChange={(e) => setSkillsFamily(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="Programming Languages">
                  Programming Languages
                </option>
                <option value="Frameworks">Frameworks</option>
                <option value="Databases">Databases</option>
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

          <div className="bg-[#333333] rounded p-4">
            <div className="flex flex-wrap gap-2">
              {availableSkills.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      active
                        ? "bg-white text-black font-medium"
                        : "bg-[#4a4a4a] text-gray-200 hover:bg-[#5a5a5a]"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
          {errors.skills && (
            <p role="alert" className="mt-1 text-xs text-yellow-300">
              {errors.skills}
            </p>
          )}
        </div>

        {/* Cost Unit */}
        <div>
          <span className="block mb-2">Cost Unit</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <select
                aria-label="Cost Department"
                value={costDepartment}
                onChange={(e) => setCostDepartment(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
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
            <div className="relative">
              <select
                aria-label="Cost Team"
                value={costTeam}
                onChange={(e) => setCostTeam(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
              >
                <option value="Talent Acquisition">Talent Acquisition</option>
                <option value="Recruitment">Recruitment</option>
                <option value="Staffing">Staffing</option>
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

          <div className="relative mb-4">
            <select
              aria-label="Business Unit Code"
              value={costUnit}
              onChange={(e) => setCostUnit(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
            >
              <option value="TA-BU1">TA-BU1</option>
              <option value="TA-BU2">TA-BU2</option>
              <option value="TA-BU3">TA-BU3</option>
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

        {/* Credit Cards */}
        <div>
          <label htmlFor="req-credit-card" className="block mb-2">
            Credit Cards
          </label>
          <div className="relative">
            <select
              id="req-credit-card"
              value={creditCard}
              onChange={(e) => setCreditCard(e.target.value)}
              className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none"
            >
              <option value="ICICI Card">ICICI Card</option>
              <option value="HDFC Card">HDFC Card</option>
              <option value="SBI Card">SBI Card</option>
              <option value="Axis Card">Axis Card</option>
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

        {/* Authorization Text + Checkbox */}
        <div className="bg-[#2d5184]/60 rounded-lg p-4">
          <label
            htmlFor="req-auth-confirm"
            className="flex items-start gap-3 text-sm cursor-pointer"
          >
            <input
              id="req-auth-confirm"
              type="checkbox"
              checked={isAuthorized}
              onChange={(e) => {
                setIsAuthorized(e.target.checked);
                if (e.target.checked && errors.authorized) {
                  setErrors((prev) => ({ ...prev, authorized: undefined }));
                }
              }}
              className="mt-1 h-4 w-4 shrink-0"
            />
            <span>
              I authorize Delos Infosystems Private Limited to debit the credit
              card account stated above for US $40 as payment for conducting the
              skill assessment of specified job candidate (demo only—no payment
              will be processed).
            </span>
          </label>
          {errors.authorized && (
            <p role="alert" className="mt-2 text-xs text-yellow-300">
              {errors.authorized}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-12 py-3 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium disabled:opacity-60"
          >
            Submit Assessment Request
          </button>
        </div>
      </form>

      <ThankYouDialog
        open={thankYouOpen}
        onOpenChange={setThankYouOpen}
        title="Thank You! Request Submitted"
        message="Your employer skill assessment request passed frontend validation."
        details={[
          {
            label: "Candidate",
            value: `${firstName.trim()} ${lastName.trim()}`,
          },
          { label: "Candidate Email", value: candidateEmail.trim() },
          { label: "Skills Selected", value: selectedSkills.join(", ") },
          { label: "Cost Unit", value: `${costDepartment} / ${costUnit}` },
        ]}
        demoNote="Frontend demonstration only: no payment was charged and no request was sent to an external server."
      />
    </div>
  );
}
