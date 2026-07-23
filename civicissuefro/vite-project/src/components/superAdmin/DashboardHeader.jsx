import { ShieldCheck } from "lucide-react";

function DashboardHeader() {
  return (
    <div className="bg-base-100 rounded-[40px] shadow p-10 mb-8">

      <div className="flex items-center gap-5">

        <div className="bg-indigo-100 p-5 rounded-3xl">

          <ShieldCheck
            size={42}
            className="text-indigo-700"
          />

        </div>

        <div>

          <h1 className="text-4xl font-bold">

            SuperAdmin Dashboard

          </h1>

          <p className="text-gray-500 mt-2">

            Manage administrators, monitor complaints,
            and control the civic reporting system.

          </p>

        </div>

      </div>

    </div>
  );
}

export default DashboardHeader;