import DashboardHeader from "../components/superAdmin/DashboardHeader";
import StatsCards from "../components/superAdmin/StatsCards";
import AdminTable from "../components/superAdmin/AdminTable";

function SuperAdminDashboard() {
  return (
    <section className="min-h-screen bg-base-200 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Dashboard Header */}
        <DashboardHeader />

        {/* Statistics */}
        <div className="mt-8">
          <StatsCards />
        </div>

        {/* Admin Management */}
        <div className="mt-8">
          <AdminTable />
        </div>

      </div>
    </section>
  );
}

export default SuperAdminDashboard;