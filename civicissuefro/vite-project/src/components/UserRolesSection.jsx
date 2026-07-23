import {
  User,
  Shield,
  Building2
} from "lucide-react";

function UserRolesSection() {

  const roles = [

    {
      title: "Citizen",
      icon: <User size={40} />,
      description:
        "Report civic problems like road damage, drainage blockage, water leakage, garbage accumulation and streetlight failures in your locality.",

      features: [
        "Create Complaints",
        "Track Status",
        "View Public Issues"
      ]
    },

    {
      title: "Officer",
      icon: <Shield size={40} />,
      description:
        "Manage complaints assigned to your area and category. Update progress and communicate resolution updates.",

      features: [
        "View Assigned Complaints",
        "Update Status",
        "Add Remarks"
      ]
    },

    {
      title: "Command Center",
      icon: <Building2 size={40} />,
      description:
        "Super Admin manages officers, assigns jurisdictions and monitors the overall complaint resolution system.",

      features: [
        "Create Admin",
        "Assign Locations",
        "Monitor System"
      ]
    }

  ];

  return (

    <section className="py-20 bg-base-100">

      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold mb-4">

            Experience All User Roles

          </h2>

          <p className="text-gray-500">

            A complete civic complaint management ecosystem

          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {roles.map((role, index) => (

            <div
              key={index}
              className="card bg-base-100 border shadow-xl hover:shadow-2xl transition-all"
            >

              <div className="card-body">

                <div className="text-primary mb-4">

                  {role.icon}

                </div>

                <h2 className="card-title text-2xl">

                  {role.title}

                </h2>

                <p className="text-gray-500">

                  {role.description}

                </p>

                <div className="divider"></div>

                <ul className="space-y-2">

                  {role.features.map((feature, i) => (

                    <li
                      key={i}
                      className="flex items-center gap-2"
                    >

                      ✅ {feature}

                    </li>

                  ))}

                </ul>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default UserRolesSection;