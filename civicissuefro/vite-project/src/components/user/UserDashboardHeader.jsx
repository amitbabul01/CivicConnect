import { MapPin } from "lucide-react";

function UserDashboardHeader() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-8">
      <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">

        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Registered Citizen Lounge
            </h1>

            <p className="text-slate-500 mt-2">
              Lodge active incident logs, monitor field dispatches,
              and retract cases securely.
            </p>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 text-indigo-600 px-5 py-3 rounded-full flex items-center gap-2 font-medium">
            <MapPin size={18} />
            Territory Focus: Mumbai
          </div>

        </div>

      </div>
    </div>
  );
}

export default UserDashboardHeader;