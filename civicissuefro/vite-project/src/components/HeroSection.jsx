import { Link } from "react-router";

function HeroSection() {
  return (
    <section className="bg-base-200 py-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-white rounded-[40px] shadow-xl p-10 md:p-16">

          <div className="max-w-4xl mx-auto text-center">

            {/* Tag */}
            <span className="badge badge-primary badge-lg mb-6">
              Public Civic Resolution Platform
            </span>

            {/* Heading */}
            <h1 className=" text-black text-3xl md:text-5xl font-bold leading-tight mb-6">

              Empowering Citizens

              <br />

              Elevating Local Governance

            </h1>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-500 mb-8">

              CivicIssue helps citizens report road damage,
              drainage blockage, water leakage, streetlight failures,
              electricity issues and garbage dumping.

              Complaints are automatically assigned to
              government officers based on location and
              category for faster resolution.

            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">

              <Link
                to="/signup"
                className="btn btn-primary"
              >
                Raise Complaint
              </Link>

              <Link
                to="/login"
                className="btn btn-primary"
              >
                Login Portal
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;