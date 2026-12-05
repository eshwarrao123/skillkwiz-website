"use client";

import { useState, useMemo, type FormEvent } from "react";
import { Search, MapPin } from "lucide-react";

interface Candidate {
  id: number;
  name: string;
  initial: string;
  company: string;
  skills: string[];
  percentile: number;
  location: string;
  gender: "male" | "female";
  jobFamily: "software" | "data" | "design";
  color: string;
}

const candidates: Candidate[] = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Manoj",
    initial: "M",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    color: "bg-yellow-600",
  },
  {
    id: 3,
    name: "Kasiro",
    initial: "K",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi",
    initial: "R",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    gender: "male",
    jobFamily: "software",
    color: "bg-blue-800",
  },
];

const availableSkills = ["C#", "Java", "SQL", "Python"];

export default function EmployerCandidateList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [jobFamily, setJobFamily] = useState("");
  const [selectedGenders, setSelectedGenders] = useState<
    Array<"male" | "female">
  >(["male"]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);

  const toggleGender = (gender: "male" | "female") => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((g) => g !== gender)
        : [...prev, gender]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleClear = () => {
    setSearchQuery("");
    setLocationQuery("");
    setJobFamily("");
    setSelectedGenders([]);
    setSelectedSkills([]);
  };

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const filteredCandidates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const loc = locationQuery.trim().toLowerCase();

    return candidates.filter((candidate) => {
      if (q) {
        const matchesName = candidate.name.toLowerCase().includes(q);
        const matchesCompany = candidate.company.toLowerCase().includes(q);
        const matchesSkillText = candidate.skills.some((s) =>
          s.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesCompany && !matchesSkillText) {
          return false;
        }
      }

      if (loc && !candidate.location.toLowerCase().includes(loc)) {
        return false;
      }

      if (jobFamily && candidate.jobFamily !== jobFamily) {
        return false;
      }

      if (
        selectedGenders.length > 0 &&
        !selectedGenders.includes(candidate.gender)
      ) {
        return false;
      }

      if (
        selectedSkills.length > 0 &&
        !selectedSkills.every((skill) => candidate.skills.includes(skill))
      ) {
        return false;
      }

      return true;
    });
  }, [searchQuery, locationQuery, jobFamily, selectedGenders, selectedSkills]);

  return (
    <div className="text-white">
      {/* Search Bar */}
      <form
        onSubmit={handleSearchSubmit}
        className="bg-[#1a2b4a] rounded-2xl md:rounded-full overflow-hidden mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div className="col-span-1 flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <Search className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Candidate Name/Skill"
              aria-label="Search candidate by name or skill"
              className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
            />
          </div>
          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <MapPin className="w-5 h-5 mr-2 text-gray-400 shrink-0" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location"
              aria-label="Filter by location"
              className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
            />
          </div>
          <div className="flex items-center px-4 py-3 border-b md:border-b-0 md:border-r border-gray-600">
            <div className="relative w-full">
              <select
                aria-label="Job Family"
                value={jobFamily}
                onChange={(e) => setJobFamily(e.target.value)}
                className="w-full bg-transparent appearance-none focus:outline-none text-white"
              >
                <option value="" className="text-black">
                  Job Family
                </option>
                <option value="software" className="text-black">
                  Software Development
                </option>
                <option value="data" className="text-black">
                  Data Science
                </option>
                <option value="design" className="text-black">
                  Design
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
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <button
              type="button"
              onClick={handleClear}
              className="text-white hover:text-gray-300"
            >
              Clear
            </button>
            <button
              type="submit"
              className="bg-[#00bcd4] text-white px-6 py-1 rounded-full hover:bg-[#00a5bb]"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Section */}
        <div className="col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
            <div className="bg-[#4a63b3] p-4 text-xl font-medium">Filter</div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Gender</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="male"
                    checked={selectedGenders.includes("male")}
                    onChange={() => toggleGender("male")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="male">Male</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="female"
                    checked={selectedGenders.includes("female")}
                    onChange={() => toggleGender("female")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="female">Female</label>
                </div>
              </div>
            </div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Skills</h3>
              <div className="space-y-2">
                {availableSkills.map((skill) => {
                  const id = `skill-filter-${skill.toLowerCase().replace("#", "sharp")}`;
                  return (
                    <div key={skill} className="flex items-center">
                      <input
                        type="checkbox"
                        id={id}
                        checked={selectedSkills.includes(skill)}
                        onChange={() => toggleSkill(skill)}
                        className="w-4 h-4 mr-2"
                      />
                      <label htmlFor={id}>{skill}</label>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="lg:col-span-3 space-y-4">
          {filteredCandidates.length === 0 ? (
            <div className="bg-[#4a63b3]/80 rounded-lg p-6 text-center space-y-3">
              <p className="text-base">
                No candidates match your current search or filter criteria.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="bg-[#00bcd4] text-white px-5 py-2 rounded-lg hover:bg-[#00a5bb] transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-[#4a63b3]/80 rounded-lg p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center">
                    <div
                      className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-2xl font-bold mr-4 shrink-0`}
                    >
                      {candidate.initial}
                    </div>
                    <div>
                      <h3 className="text-xl font-medium">{candidate.name}</h3>
                      <p className="text-gray-300">{candidate.company}</p>
                      <div className="flex flex-wrap items-center gap-y-1 mt-1">
                        <p className="text-sm">
                          Skills: {candidate.skills.join(", ")}
                        </p>
                        <div className="hidden sm:block mx-3 h-4 border-l border-gray-400"></div>
                        <p className="text-sm sm:ml-0 ml-2">
                          Percentile Score: {candidate.percentile}
                        </p>
                        <div className="hidden sm:block mx-3 h-4 border-l border-gray-400"></div>
                        <div className="flex items-center sm:ml-0 ml-2">
                          <MapPin className="w-4 h-4 mr-1" />
                          <p className="text-sm">{candidate.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <a
                    href="/downloads/skillkwiz-sample-candidate-report.pdf"
                    download="skillkwiz-sample-candidate-report.pdf"
                    aria-label={`View and download sample report for ${candidate.name}`}
                    className="inline-flex items-center justify-center bg-[#00bcd4] text-white px-4 py-2 rounded-lg hover:bg-[#00a5bb] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    View Report
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
