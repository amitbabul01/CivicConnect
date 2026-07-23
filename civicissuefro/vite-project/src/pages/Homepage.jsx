import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import StatsSection from "../components/StatsSection"; 
import PublicIncidentBoard from "../components/PublicIncidentBoard";
import UserRolesSection from "../components/UserRolesSection";
import Footer from "../components/Footer";
function Homepage() {

  return (

    <div>

      <Navbar />

      <HeroSection />

      <StatsSection />

      <PublicIncidentBoard />

      <UserRolesSection />
      
      <Footer />

    </div>
  );
}

export default Homepage;