"use client";

import { useState, type FormEvent } from "react";
import { Info, Calendar, Clock } from "lucide-react";
import ThankYouDialog from "@/components/thank-you-dialog";

interface ScheduleErrors {
  zipCode?: string;
  testingCentre?: string;
  date?: string;
  time?: string;
}

const companies = [
  { id: "microsoft", label: "Microsoft" },
  { id: "google", label: "Google" },
  { id: "amazon", label: "Amazon" },
  { id: "meta", label: "Meta" },
];

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState<string>("India");
  const [zipCode, setZipCode] = useState<string>("");
  const [testingCentre, setTestingCentre] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [hour, setHour] = useState<string>("");
  const [minute, setMinute] = useState<string>("");
  const [period, setPeriod] = useState<string>("AM");
  const [errors, setErrors] = useState<ScheduleErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [thankYouOpen, setThankYouOpen] = useState(false);

  const selectedCompanyLabel =
    companies.find((c) => c.id === selectedCompany)?.label ?? "Microsoft";

  const validate = (): ScheduleErrors => {
    const next: ScheduleErrors = {};
    if (!zipCode) {
      next.zipCode = "Please select a zip code.";
    }
    if (!testingCentre) {
      next.testingCentre = "Please select a testing centre.";
    }
    const m = Number(month);
    const d = Number(day);
    const y = Number(year);
    if (!month.trim() || !day.trim() || !year.trim()) {
      next.date = "Please enter a complete date (MM / DD / YYYY).";
    } else if (
      Number.isNaN(m) ||
      Number.isNaN(d) ||
      Number.isNaN(y) ||
      m < 1 ||
      m > 12 ||
      d < 1 ||
      d > 31 ||
      y < 2025 ||
      y > 2035
    ) {
      next.date = "Please enter a valid date (MM 1–12, DD 1–31, YYYY 2025–2035).";
    }

    const h = Number(hour);
    const min = Number(minute);
    if (!hour.trim() || !minute.trim()) {
      next.time = "Please enter a valid time (HH / MM).";
    } else if (
      Number.isNaN(h) ||
      Number.isNaN(min) ||
      h < 1 ||
      h > 12 ||
      min < 0 ||
      min > 59
    ) {
      next.time = "Please enter a valid 12-hour time (HH 1–12, MM 00–59).";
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
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        {/* Message */}
        <p className="text-center text-lg">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one. You can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {companies.map((company) => (
            <button
              key={company.id}
              type="button"
              aria-pressed={selectedCompany === company.id}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] transition-colors ${
                selectedCompany === company.id
                  ? "border-2 border-green-500"
                  : "border-2 border-transparent"
              }`}
              onClick={() => setSelectedCompany(company.id)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === company.id
                    ? "bg-green-500"
                    : "bg-gray-500"
                }`}
              />
              {company.label}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-6 h-6 text-white mt-0.5 shrink-0" />
          <p>
            {selectedCompanyLabel} has authorized you to take an assessment for
            C#, SQL Server, Web2.0, and React.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label htmlFor="sched-country" className="block mb-2">
              Select Country
            </label>
            <div className="relative">
              <select
                id="sched-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              >
                <option value="India">India</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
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

          <div>
            <label htmlFor="sched-zip" className="block mb-2">
              Select Zip Code
            </label>
            <div className="relative">
              <select
                id="sched-zip"
                value={zipCode}
                onChange={(e) => {
                  setZipCode(e.target.value);
                  if (errors.zipCode)
                    setErrors((prev) => ({ ...prev, zipCode: undefined }));
                }}
                aria-invalid={Boolean(errors.zipCode)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              >
                <option value="">Select your area&apos;s Zip code</option>
                <option value="560041">560041 (Jayanagar, Bangalore)</option>
                <option value="110001">110001</option>
                <option value="110002">110002</option>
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
            {errors.zipCode && (
              <p role="alert" className="mt-1 text-xs text-yellow-300">
                {errors.zipCode}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="sched-centre" className="block mb-2">
              Select Testing Centre
            </label>
            <div className="relative">
              <select
                id="sched-centre"
                value={testingCentre}
                onChange={(e) => {
                  setTestingCentre(e.target.value);
                  if (errors.testingCentre)
                    setErrors((prev) => ({ ...prev, testingCentre: undefined }));
                }}
                aria-invalid={Boolean(errors.testingCentre)}
                className="w-full bg-[#333333] rounded px-4 py-3 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              >
                <option value="">Select a Testing Centre</option>
                <option value="Centre 1 - Bangalore South">
                  Centre 1 - Bangalore South
                </option>
                <option value="Centre 2 - Central Tech Hub">
                  Centre 2 - Central Tech Hub
                </option>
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
            {errors.testingCentre && (
              <p role="alert" className="mt-1 text-xs text-yellow-300">
                {errors.testingCentre}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="block mb-2">Select a Date</span>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  aria-label="Month (MM)"
                  placeholder="MM"
                  value={month}
                  onChange={(e) => {
                    setMonth(e.target.value);
                    if (errors.date)
                      setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  aria-label="Day (DD)"
                  placeholder="DD"
                  value={day}
                  onChange={(e) => {
                    setDay(e.target.value);
                    if (errors.date)
                      setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  aria-label="Year (YYYY)"
                  placeholder="YYYY"
                  value={year}
                  onChange={(e) => {
                    setYear(e.target.value);
                    if (errors.date)
                      setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5 shrink-0" />
              </div>
              {errors.date && (
                <p role="alert" className="mt-1 text-xs text-yellow-300">
                  {errors.date}
                </p>
              )}
            </div>

            <div>
              <span className="block mb-2">Select Time</span>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  aria-label="Hour (HH)"
                  placeholder="09"
                  value={hour}
                  onChange={(e) => {
                    setHour(e.target.value);
                    if (errors.time)
                      setErrors((prev) => ({ ...prev, time: undefined }));
                  }}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  aria-label="Minute (MM)"
                  placeholder="30"
                  value={minute}
                  onChange={(e) => {
                    setMinute(e.target.value);
                    if (errors.time)
                      setErrors((prev) => ({ ...prev, time: undefined }));
                  }}
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <select
                  aria-label="AM or PM"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="bg-transparent focus:outline-none text-center text-white"
                >
                  <option value="AM" className="text-black">
                    AM
                  </option>
                  <option value="PM" className="text-black">
                    PM
                  </option>
                </select>
                <Clock className="ml-auto w-5 h-5 shrink-0" />
              </div>
              {errors.time && (
                <p role="alert" className="mt-1 text-xs text-yellow-300">
                  {errors.time}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center mt-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-20 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium disabled:opacity-60"
          >
            Submit
          </button>
        </div>
      </form>

      <ThankYouDialog
        open={thankYouOpen}
        onOpenChange={setThankYouOpen}
        title="Thank You! Assessment Scheduled"
        message="Your assessment slot request passed frontend validation."
        details={[
          { label: "Authorizing Employer", value: selectedCompanyLabel },
          { label: "Country / Zip", value: `${country} (${zipCode})` },
          { label: "Testing Centre", value: testingCentre },
          {
            label: "Date & Time",
            value: `${month.padStart(2, "0")}/${day.padStart(2, "0")}/${year} at ${hour.padStart(2, "0")}:${minute.padStart(2, "0")} ${period}`,
          },
        ]}
        demoNote="Frontend demonstration only: no external booking server is connected and no slot was reserved."
      />
    </div>
  );
}
