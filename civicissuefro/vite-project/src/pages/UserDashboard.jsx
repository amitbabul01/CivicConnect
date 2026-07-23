import Navbar from "../components/shared/Navbar";
import UserDashboardHeader from "../components/user/UserDashboardHeader";
import ComplaintForm from "../components/user/ComplaintForm";
import MyComplaints from "../components/user/MyComplaints";

function UserDashboard() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      <Navbar />

      <UserDashboardHeader />

      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="grid lg:grid-cols-2 gap-8">

          <ComplaintForm />

          <MyComplaints />

        </div>

      </div>

    </div>
  );
}

export default UserDashboard;