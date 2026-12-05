import { Edit } from "lucide-react";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-lg p-6">
        <div
          aria-label="Profile initials RJ"
          className="w-40 h-40 rounded-full bg-gradient-to-b from-[#335f92] to-[#00418d] border-2 border-white/30 flex items-center justify-center flex-shrink-0 shadow-inner"
        >
          <span className="text-4xl font-bold tracking-wide text-white">
            RJ
          </span>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex justify-center md:justify-between items-start gap-4">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Robert Jane</h1>
            <button
              type="button"
              aria-label="Edit employer profile"
              className="text-white hover:text-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              <Edit className="w-6 h-6" />
            </button>
          </div>

          <h2 className="text-2xl mb-4">Amazon</h2>

          <div className="space-y-2">
            <p className="text-lg">
              <span className="font-medium">Department: </span>
              Human Resource
            </p>
            <p className="text-lg">
              <span className="font-medium">Contact No: </span>
              6380101407
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
